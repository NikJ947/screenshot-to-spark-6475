import { createContext, useContext } from "react";
import type { Enquiry, EnquiryStatus } from "./demo";
import type { Account, Registration, Role } from "./accounts";
export interface DemoState {
  readonly ready: boolean;
  readonly currentAccount: Account | null;
  readonly pendingAccount: Account | null;
  readonly accounts: ReadonlyArray<Account>;
  readonly storageError: string | null;
  readonly enquiries: ReadonlyArray<Enquiry>;
  readonly register: (input: Registration) => Promise<string | null>;
  readonly verify: (code: string, role: Role) => string | null;
  readonly login: (email: string, password: string, role: Role) => Promise<string | null>;
  readonly logout: () => void;
  readonly reset: () => Promise<void>;
  readonly addEnquiry: (topic: string, message: string, category: string) => string;
  readonly respond: (id: string, status: EnquiryStatus, reply: string, assignedTo: string) => void;
}
export const DemoContext = createContext<DemoState | null>(null);
export function useDemo(): DemoState {
  const context = useContext(DemoContext);
  if (context === null) {
    throw new Error("The demonstration provider is required.");
  }
  return context;
}
