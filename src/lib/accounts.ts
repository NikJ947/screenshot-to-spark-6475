import { z } from "zod";

export const accountSchema = z.object({
  id: z.string(), role: z.enum(["patient", "staff"]), name: z.string(),
  email: z.string(), phone: z.string(), reference: z.string(), department: z.string(),
  jobTitle: z.string(), salt: z.string(), passwordHash: z.string(), verified: z.boolean(),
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
}
export const demoOtp = "123456";
export const staffInvitation = "MEDI-STAFF-DEMO";
export function registrationError(input: Registration, accounts: ReadonlyArray<Account>): string | null {
  if (input.name.trim().length === 0 || input.email.trim().length === 0 || input.password.length === 0 || input.confirmation.length === 0) {
    return "Please complete all required fields.";
  }
  if (!z.email().safeParse(input.email.trim()).success) {
    return "Enter a correctly formatted email address.";
  }
  if (input.password.length < 8) {
    return "Use a password with at least 8 characters.";
  }
  if (input.password !== input.confirmation) {
    return "The passwords do not match.";
  }
  if (accounts.some((account) => account.email === input.email.trim().toLowerCase())) {
    return "This email is already registered. Please log in instead.";
  }
  if (input.role === "patient") {
    if (input.reference.trim().length === 0 || input.phone.trim().length === 0) {
      return "Enter a fictional patient reference and phone number.";
    }
    if (!/^[+\d ()-]{7,20}$/u.test(input.phone.trim())) {
      return "Enter a valid-format fictional phone number.";
    }
    if (accounts.some((account) => account.role === "patient" && account.reference === input.reference.trim().toUpperCase())) {
      return "This patient reference is already registered.";
    }
  } else {
    if (input.department.trim().length === 0 || input.jobTitle.trim().length === 0) {
      return "Enter your demonstration department and job title.";
    }
    if (input.invitation !== staffInvitation) {
      return "Incorrect demonstration invitation code. Use MEDI-STAFF-DEMO.";
    }
  }
  return null;
}
export async function passwordDigest(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: encoder.encode(salt), iterations: 210_000, hash: "SHA-256" }, key, 256);
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
export async function createAccount(input: Registration): Promise<Account> {
  const salt = crypto.randomUUID();
  const passwordHash = await passwordDigest(input.password, salt);
  return { id: crypto.randomUUID(), role: input.role, name: input.name.trim(), email: input.email.trim().toLowerCase(), phone: input.phone.trim(), reference: input.reference.trim().toUpperCase(), department: input.department.trim(), jobTitle: input.jobTitle.trim(), salt, passwordHash, verified: false };
}
export function canAccess(account: Account | null, role: Role): boolean {
  return account !== null && account.verified && account.role === role;
}
export function maskedDestination(email: string): string {
  const [name, domain] = email.split("@");
  return `${name?.slice(0, 2) ?? ""}•••@${domain ?? "example.com"}`;
}
export async function seedAccounts(): Promise<Array<Account>> {
  const common = { phone: "", reference: "", department: "", jobTitle: "", password: "DemoCare123!", confirmation: "DemoCare123!", invitation: staffInvitation };
  const accounts = await Promise.all([
    createAccount({ ...common, role: "patient", name: "Peter Williams", email: "peter@example.com", reference: "DEMO-PAT-001" }),
    createAccount({ ...common, role: "staff", name: "Sarah Johnson", email: "sarah@example.com", department: "Discharge Coordination", jobTitle: "Discharge Coordinator" }),
  ]);
  return accounts.map((account) => ({ ...account, verified: true }));
}