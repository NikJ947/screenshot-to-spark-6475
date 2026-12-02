import { z } from "zod";
export const conversationSchema = z.object({
  id: z.string(),
  patientId: z.string(),
  title: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  messages: z.array(
    z.object({
      id: z.string(),
      role: z.enum(["user", "assistant"]),
      parts: z.array(z.object({ type: z.literal("text"), text: z.string() })),
      createdAt: z.string(),
    }),
  ),
  enquiryIds: z.array(z.string()),
});
export type Conversation = z.infer<typeof conversationSchema>;
export function newConversation(patientId: string, name: string): Conversation {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    patientId,
    title: "New conversation",
    createdAt: now,
    updatedAt: now,
    enquiryIds: [],
    messages: [
      {
        id: crypto.randomUUID(),
        role: "assistant",
        parts: [
          {
            type: "text",
            text: `Hello, ${name}. I’m the scripted MediConnect AI demonstration assistant for Metro General Hospital. I can help you find fictional consultation information or contact the care team. I cannot provide medical advice.`,
          },
        ],
        createdAt: now,
      },
    ],
  };
}
export function timestamp(value: string): string {
  return new Date(value).toLocaleString("en-ZA", { dateStyle: "medium", timeStyle: "short" });
}
