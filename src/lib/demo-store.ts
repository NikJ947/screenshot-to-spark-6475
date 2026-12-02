import { z } from "zod";
import { accountSchema } from "./accounts";
import { enquirySchema, initialEnquiries } from "./demo";
import { conversationSchema } from "./conversations";
import type { Account } from "./accounts";
export const demoStorageKey = "mediconnect-demo-v2";
export const storeSchema = z.object({
  version: z.union([z.literal(2), z.literal(3)]),
  accounts: z.array(accountSchema),
  enquiries: z.array(enquirySchema),
  sessionId: z.string().nullable(),
  pendingId: z.string().nullable(),
  conversations: z.array(conversationSchema).default([]),
});
export type DemoStore = z.infer<typeof storeSchema>;
export function freshStore(accounts: ReadonlyArray<Account>): DemoStore {
  return {
    version: 3,
    accounts: [...accounts],
    enquiries: initialEnquiries.map((row) => enquirySchema.parse(row)),
    sessionId: null,
    pendingId: null,
    conversations: [],
  };
}
