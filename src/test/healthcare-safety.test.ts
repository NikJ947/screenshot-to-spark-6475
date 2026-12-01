import { describe, expect, it } from "vitest";
import {
  chatReply,
  clinicalInstruction,
  emergencyInstruction,
  initialEnquiries,
  needsEmergencyHelp,
  updateEnquiry,
} from "@/lib/demo";
describe("Healthcare support boundaries", () => {
  it("routes emergency concerns to immediate South African emergency help", () => {
    expect(needsEmergencyHelp("I have chest pain and cannot breathe")).toBe(true);
    expect(chatReply("I have chest pain and cannot breathe")).toBe(emergencyInstruction);
    expect(emergencyInstruction).toContain("112");
    expect(emergencyInstruction).toContain("10177");
  });
  it("does not diagnose symptoms or declare them harmless", () => {
    expect(chatReply("Is my swollen ankle harmless?")).toBe(clinicalInstruction);
  });
  it("does not prescribe medication", () => {
    expect(chatReply("What medication should I take?")).toBe(clinicalInstruction);
  });
  it("does not present fictional recovery material as facility-approved", () => {
    expect(chatReply("Where are my discharge instructions?")).toContain(
      "does not contain facility-approved medical instructions",
    );
  });
});
describe("Demonstration enquiry rules", () => {
  it("allows pending, in progress and resolved status changes", () => {
    expect(updateEnquiry(initialEnquiries, "MC-1001", "Pending", "")[0]?.status).toBe("Pending");
    expect(updateEnquiry(initialEnquiries, "MC-1001", "In progress", "")[0]?.status).toBe(
      "In progress",
    );
    expect(updateEnquiry(initialEnquiries, "MC-1001", "Resolved", "")[0]?.status).toBe("Resolved");
  });
  it("keeps a staff reply on the same enquiry for patient read-back", () => {
    const updated = updateEnquiry(
      initialEnquiries,
      "MC-1001",
      "Resolved",
      "Please contact the demonstration care coordinator.",
    );
    expect(updated[0]?.replies.at(-1)).toBe("Please contact the demonstration care coordinator.");
    expect(updated[1]).toEqual(initialEnquiries[1]);
  });
});
