import { createContext, useContext } from "react";
import type { Enquiry, EnquiryStatus } from "./demo";
import type { Account, Registration, Role } from "./accounts";
import type { Conversation } from "./conversations";
export interface DemoState {
  readonly ready: boolean;
  readonly currentAccount: Account | null;
  readonly pendingAccount: Account | null;
  readonly storageError: string | null;
  readonly enquiries: ReadonlyArray<Enquiry>;
  readonly conversations: ReadonlyArray<Conversation>;
  readonly register: (input: Registration) => Promise<string | null>;
  readonly verify: (code: string, role: Role) => string | null;
  readonly login: (credential: string, password: string, role: Role) => Promise<string | null>;
  readonly logout: () => void;
  readonly reset: () => Promise<void>;
  readonly addEnquiry: (
    topic: string,
    message: string,
    category: string,
    conversationId?: string,
  ) => string;
  readonly respond: (id: string, status: EnquiryStatus, reply: string) => void;
  readonly startConversation: () => string;
  readonly sendMessage: (id: string, text: string) => void;
  readonly finishTutorial: () => void;
}
export const DemoContext = createContext<DemoState | null>(null);
export function useDemo(): DemoState {
  const context = useContext(DemoContext);
  if (context === null) {
    throw new Error("The demonstration provider is required.");
  }
  return context;
}
