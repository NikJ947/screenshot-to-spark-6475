export type EnquiryStatus = "Pending" | "In progress" | "Resolved";
export interface Enquiry {
  readonly id: string;
  readonly patient: string;
  readonly topic: string;
  readonly message: string;
  readonly status: EnquiryStatus;
  readonly replies: ReadonlyArray<string>;
}
export const emergencyInstruction =
  "If you may be experiencing a medical emergency, seek immediate help. Call 112 from a mobile phone or 10177 for an ambulance. Do not wait for a staff reply.";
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
    return "You can find your sample discharge documents in Recovery information. This demonstration does not contain facility-approved medical instructions. For personal recovery advice, contact your healthcare team.";
  }
  if (/enquir|status|reply/iu.test(message)) {
    return "Open My enquiries to see your messages, their status and replies from the demonstration care team.";
  }
  return clinicalInstruction;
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
    patient: "Nomsa Mokoena",
    topic: "My discharge documents",
    message: "Hello, could someone help me find my discharge documents?",
    status: "In progress",
    replies: [
      "Hello Nomsa. We have received your enquiry. A member of the demonstration care team will help you locate the documents.",
    ],
  },
  {
    id: "MC-1002",
    patient: "Nomsa Mokoena",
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
