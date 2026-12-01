import { z } from "zod";
import { accountSchema } from "./accounts";
import { enquirySchema, initialEnquiries } from "./demo";
import type { Account } from "./accounts";
export const demoStorageKey = "mediconnect-demo-v2";
export const storeSchema = z.object({
  version: z.literal(2), accounts: z.array(accountSchema), enquiries: z.array(enquirySchema), sessionId: z.string().nullable(), pendingId: z.string().nullable(),
});
export type DemoStore = z.infer<typeof storeSchema>;
export function freshStore(accounts: ReadonlyArray<Account>): DemoStore {
  return { version: 2, accounts: [...accounts], enquiries: [...initialEnquiries], sessionId: null, pendingId: null };
}