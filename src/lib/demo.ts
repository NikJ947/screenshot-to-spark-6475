import { z } from "zod";
export type EnquiryStatus = "Pending" | "In Progress" | "Resolved";
export interface Enquiry {
  readonly id: string;
  readonly patient: string;
  readonly patientReference: string;
  readonly category: string;
  readonly assignedTo: string;
  readonly topic: string;
  readonly message: string;
  readonly status: EnquiryStatus;
  readonly replies: ReadonlyArray<string>;
}
export const emergencyInstruction =
  "If you may be experiencing a medical emergency, seek immediate help. Call 112 from a mobile phone or 10177 for an ambulance. Do not wait for a chatbot or staff reply.";
export const clinicalInstruction =
  "This question needs a healthcare professional. Please contact your healthcare team for advice. I cannot diagnose symptoms, prescribe medication or tell you that a symptom is harmless.";
export function needsEmergencyHelp(message: string): boolean {
  return /emergency|chest pain|breath|bleeding|unconscious|faint|stroke|seizure|overdose|suicid|kill myself|severe pain/iu.test(
    message,
  );
}
export function chatReply(message: string): string {
  if (needsEmergencyHelp(message)) {
    return emergencyInstruction;
  }
  if (/discharge|instructions|document|recovery information/iu.test(message)) {
    return `${recoveryDocuments[0]?.content ?? "Open Recovery information."} Source: DEMO-DOC-001. This demonstration does not contain facility-approved medical instructions.`;
  }
  if (/enquir|status|reply/iu.test(message)) {
    return "Open My enquiries to see your messages, their status and replies from the demonstration care team.";
  }
  if (/contact|care team|appointment|follow.up/iu.test(message)) {
    return `${recoveryDocuments[2]?.content ?? "Contact your care team."} Source: DEMO-DOC-003.`;
  }
  return `I cannot find an answer in the demonstration documents. ${clinicalInstruction}`;
}
export const recoveryDocuments = [
  { id: "DEMO-DOC-001", title: "Your discharge documents", content: "Open Recovery information to find your discharge information. If a document is missing or unclear, use Contact care team, select Discharge documents and ask for a copy or an explanation." },
  { id: "DEMO-DOC-002", title: "Understanding your recovery plan", content: "Keep the instructions provided by your healthcare facility together. Ask your care team to explain anything unclear. This demonstration does not recommend activities, treatments or medicines, or changes to your personal recovery plan." },
  { id: "DEMO-DOC-003", title: "Knowing who to contact", content: "For non-urgent questions, open Contact care team and submit an enquiry. Track it in My enquiries. For appointment questions, select Follow-up appointments. For an emergency, call 112 or 10177 immediately and do not wait for a reply." },
];
export const enquiryCategories = ["Discharge documents", "Recovery information", "Follow-up appointments", "Contact care team", "Other"];
export const enquirySchema = z.object({
  id: z.string(), patient: z.string(), patientReference: z.string(), category: z.string(), assignedTo: z.string(), topic: z.string(), message: z.string(), status: z.enum(["Pending", "In Progress", "Resolved"]), replies: z.array(z.string()),
});
export function nextEnquiryId(enquiries: ReadonlyArray<Enquiry>): string {
  const maximum = enquiries.reduce((current, enquiry) => {
    const value = Number(enquiry.id.replace("MC-", ""));
    return Number.isFinite(value) ? Math.max(current, value) : current;
  }, 1000);
  return `MC-${maximum + 1}`;
}
export function updateEnquiry(
  enquiries: ReadonlyArray<Enquiry>,
  id: string,
  status: EnquiryStatus,
  reply: string,
): Array<Enquiry> {
  return enquiries.map((enquiry) => {
    if (enquiry.id !== id) {
      return enquiry;
    }
    return {
      ...enquiry,
      status,
      replies: reply.trim().length > 0 ? [...enquiry.replies, reply.trim()] : enquiry.replies,
    };
  });
}
export const initialEnquiries: ReadonlyArray<Enquiry> = [
  {
    id: "MC-1001",
    patient: "Peter Williams",
    patientReference: "DEMO-PAT-001", category: "Discharge documents", assignedTo: "",
    topic: "My discharge documents",
    message: "Hello, could someone help me find my discharge documents?",
    status: "In Progress",
    replies: [
      "Hello Peter. We have received your enquiry. A member of the demonstration care team will help you locate the documents.",
    ],
  },
  {
    id: "MC-1002",
    patient: "Peter Williams",
    patientReference: "DEMO-PAT-001", category: "Contact care team", assignedTo: "",
    topic: "Contacting my care team",
    message: "Who should I contact with questions about my recovery?",
    status: "Resolved",
    replies: [
      "Please use Contact healthcare staff to reach your care team. If you have an emergency, call 112 from a mobile phone or 10177 for an ambulance.",
    ],
  },
  {
    id: "MC-1003",
    patient: "David Jacobs",
    patientReference: "DEMO-PAT-002", category: "Discharge documents", assignedTo: "",
    topic: "Discharge information",
    message: "I would like to speak to the team about my discharge information.",
    status: "Pending",
    replies: [],
  },
];
interface PageMetadata {
  readonly meta: Array<
    { title: string } | { name: string; content: string } | { property: string; content: string }
  >;
}
export function pageHead(title: string, description: string): PageMetadata {
  return {
    meta: [
      { title: `${title} | MediConnect AI` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | MediConnect AI` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
