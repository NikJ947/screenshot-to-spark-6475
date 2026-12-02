import { z } from "zod";
export const patientCategories = [
  "Surgical patient",
  "Patient discharged after hospital admission",
  "Outpatient consultation patient",
  "Day hospital patient",
  "Patient receiving ongoing treatment",
];
export const accountSchema = z.object({
  id: z.string(),
  role: z.enum(["patient", "staff"]),
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  reference: z.string(),
  department: z.string(),
  jobTitle: z.string(),
  salt: z.string(),
  passwordHash: z.string(),
  verified: z.boolean(),
  idNumber: z.string().default(""),
  category: z.string().default("Outpatient consultation patient"),
  tutorialSeen: z.boolean().default(false),
});
export type Account = z.infer<typeof accountSchema>;
export type Role = Account["role"];
export interface Registration {
  readonly role: Role;
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly reference: string;
  readonly department: string;
  readonly jobTitle: string;
  readonly password: string;
  readonly confirmation: string;
  readonly invitation: string;
  readonly idNumber: string;
  readonly category: string;
}
export const demoOtp = "123456";
export const staffInvitation = "MEDI-STAFF-DEMO";
export function normalisePhone(phone: string): string {
  return phone.replaceAll(/[ ()-]/gu, "");
}
export function registrationError(
  input: Registration,
  accounts: ReadonlyArray<Account>,
): string | null {
  if (
    input.name.trim().length === 0 ||
    input.password.length === 0 ||
    input.confirmation.length === 0
  ) {
    return "Please complete all required fields.";
  }
  if (input.name.length > 100 || input.password.length > 128) {
    return "Name or password is too long.";
  }
  if (input.password.length < 8) {
    return "Use a password with at least 8 characters.";
  }
  if (input.password !== input.confirmation) {
    return "The passwords do not match.";
  }
  if (input.role === "patient") {
    if (!/^[+\d ()-]{7,20}$/u.test(input.phone.trim())) {
      return "Enter a valid-format fictional phone number.";
    }
    if (!/^MC-PAT-\d{3,10}$/u.test(input.reference.trim().toUpperCase())) {
      return "Use a fictional patient reference such as MC-PAT-001.";
    }
    if (!/^\d{13}$/u.test(input.idNumber)) {
      return "Use a fictional 13-digit ID number, not a real ID.";
    }
    if (!patientCategories.includes(input.category)) {
      return "Choose a patient category.";
    }
    if (
      accounts.some(
        (account) =>
          account.role === "patient" &&
          normalisePhone(account.phone) === normalisePhone(input.phone),
      )
    ) {
      return "This phone number is already registered. Please log in.";
    }
    if (
      accounts.some(
        (account) =>
          account.role === "patient" && account.reference === input.reference.trim().toUpperCase(),
      )
    ) {
      return "This patient reference is already registered.";
    }
  } else {
    if (!z.email().max(255).safeParse(input.email.trim()).success) {
      return "Enter a correctly formatted work email.";
    }
    if (input.invitation !== staffInvitation) {
      return "Staff accounts must be pre-authorised in this demonstration.";
    }
    if (accounts.some((account) => account.email === input.email.trim().toLowerCase())) {
      return "This work email is already registered.";
    }
  }
  return null;
}
export async function passwordDigest(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: encoder.encode(salt), iterations: 210_000, hash: "SHA-256" },
    key,
    256,
  );
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
export async function createAccount(input: Registration): Promise<Account> {
  const salt = crypto.randomUUID();
  const passwordHash = await passwordDigest(input.password, salt);
  return {
    id: crypto.randomUUID(),
    role: input.role,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: normalisePhone(input.phone),
    reference: input.reference.trim().toUpperCase(),
    department: input.department,
    jobTitle: input.jobTitle,
    salt,
    passwordHash,
    verified: false,
    idNumber: input.idNumber,
    category: input.category,
    tutorialSeen: false,
  };
}
export function canAccess(account: Account | null, role: Role): boolean {
  return account !== null && account.verified && account.role === role;
}
export function maskedDestination(destination: string): string {
  return destination.includes("@")
    ? `${destination.slice(0, 2)}•••@${destination.split("@")[1] ?? "example.com"}`
    : `••••••${destination.slice(-4)}`;
}
export async function seedAccounts(): Promise<Array<Account>> {
  const common = {
    role: "staff",
    phone: "",
    reference: "",
    password: "DemoCare123!",
    confirmation: "DemoCare123!",
    invitation: staffInvitation,
    idNumber: "",
    category: "",
    jobTitle: "Care coordinator",
  } satisfies Partial<Registration>;
  const rows = [
    {
      name: "Sarah Johnson",
      email: "sarah@example.com",
      department: "Discharge Coordination",
      jobTitle: "Discharge Coordinator",
    },
    {
      name: "Lily Adams",
      email: "lily@example.com",
      department: "Patient Support / Reception",
      jobTitle: "Patient Support Officer",
    },
    {
      name: "Daniel Mokoena",
      email: "daniel@example.com",
      department: "Nursing / Clinical Team",
      jobTitle: "Nursing Coordinator",
    },
    {
      name: "Amina Patel",
      email: "amina@example.com",
      department: "Pharmacy / Prescriber Team",
      jobTitle: "Pharmacy Coordinator",
    },
  ];
  const accounts = await Promise.all(rows.map((row) => createAccount({ ...common, ...row })));
  return accounts.map((account) => Object.assign({}, account, { verified: true }));
}
