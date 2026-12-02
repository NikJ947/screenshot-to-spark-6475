import { describe, expect, it } from "vitest";
import {
  canAccess,
  registrationError,
  demoOtp,
  maskedDestination,
  accountSchema,
} from "@/lib/accounts";
import type { Registration } from "@/lib/accounts";
import { canReadEnquiry, consultationInfo, enquirySchema, queueForCategory } from "@/lib/demo";
import { conversationSchema, newConversation } from "@/lib/conversations";
const registration: Registration = {
  role: "patient",
  name: "Peter Williams",
  email: "",
  phone: "0700000001",
  reference: "MC-PAT-001",
  idNumber: "0000000000000",
  password: "DemoCare123!",
  confirmation: "DemoCare123!",
  category: "Outpatient consultation patient",
  department: "",
  jobTitle: "",
  invitation: "",
};
const account = accountSchema.parse({
  ...registration,
  id: "patient-1",
  salt: "test",
  passwordHash: "hash",
  verified: true,
});
describe("Demonstration registration and access", () => {
  it("accepts fictional outpatient registration without hospital admission", () => {
    expect(registrationError(registration, [])).toBeNull();
  });
  it("requires at least 8 password characters", () => {
    expect(
      registrationError({ ...registration, password: "1234567", confirmation: "1234567" }, []),
    ).toBe("Use a password with at least 8 characters.");
  });
  it("rejects duplicate patient reference MC-PAT-001", () => {
    expect(registrationError({ ...registration, phone: "0700000002" }, [account])).toBe(
      "This patient reference is already registered.",
    );
  });
  it("uses exactly the simulated OTP 123456", () => {
    expect(demoOtp).toBe("123456");
    expect(demoOtp).not.toBe("000000");
  });
  it("masks the destination phone number", () => {
    expect(maskedDestination("0700000001")).toBe("••••••0001");
  });
  it("does not grant staff access to a patient or unverified account", () => {
    expect(canAccess(account, "staff")).toBe(false);
    expect(canAccess({ ...account, verified: false }, "patient")).toBe(false);
  });
});
describe("Administrative routing", () => {
  it("routes recovery to Discharge Coordination", () => {
    expect(queueForCategory("Recovery information")).toBe("Discharge Coordination");
  });
  it("routes general assistance to Patient Support / Reception", () => {
    expect(queueForCategory("General patient assistance")).toBe("Patient Support / Reception");
  });
  it("routes medication questions to Pharmacy / Prescriber Team", () => {
    expect(queueForCategory("Medication question")).toBe("Pharmacy / Prescriber Team");
  });
  it("routes clinical questions to Nursing / Clinical Team without diagnosing", () => {
    expect(queueForCategory("Clinical concern")).toBe("Nursing / Clinical Team");
  });
  it("requires patient ownership and the assigned staff department", () => {
    const enquiry = enquirySchema.parse({
      id: "MC-test",
      patientId: "patient-1",
      patient: "Peter Williams",
      patientReference: "MC-PAT-001",
      category: "Recovery information",
      queue: "Discharge Coordination",
      topic: "Documents",
      message: "Please send my documents",
      status: "Pending",
      replies: [],
      assignedTo: "",
    });
    expect(canReadEnquiry(account, enquiry)).toBe(true);
    expect(canReadEnquiry({ ...account, id: "patient-2" }, enquiry)).toBe(false);
    expect(
      canReadEnquiry(
        { ...account, role: "staff", department: "Patient Support / Reception" },
        enquiry,
      ),
    ).toBe(false);
    expect(
      canReadEnquiry({ ...account, role: "staff", department: "Discharge Coordination" }, enquiry),
    ).toBe(true);
  });
});
describe("Consultations and conversations", () => {
  it("links MC-PAT-001 to abdominal assessment with no procedure at that consultation", () => {
    expect(consultationInfo(account)).toContain("Abdominal pain assessment");
    expect(consultationInfo(account)).toContain("No procedure required at this consultation");
  });
  it("generates unique patient-owned conversation IDs and timestamped message parts", () => {
    const first = newConversation("patient-1", "Peter");
    const second = newConversation("patient-2", "Ada");
    expect(first.id).not.toBe(second.id);
    expect(first.patientId).toBe("patient-1");
    expect(second.patientId).toBe("patient-2");
    expect(conversationSchema.safeParse(structuredClone(first)).success).toBe(true);
    expect(first.messages[0]?.parts[0]?.type).toBe("text");
    expect(Number.isNaN(Date.parse(first.createdAt))).toBe(false);
  });
});
