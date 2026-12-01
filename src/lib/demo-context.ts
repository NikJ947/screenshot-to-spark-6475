import { createContext, useContext } from "react";
import type { Enquiry, EnquiryStatus } from "./demo";
export interface DemoState {
  readonly enquiries: ReadonlyArray<Enquiry>;
  readonly addEnquiry: (topic: string, message: string) => string;
  readonly respond: (id: string, status: EnquiryStatus, reply: string) => void;
}
export const DemoContext = createContext<DemoState | null>(null);
export function useDemo(): DemoState {
  const context = useContext(DemoContext);
  if (context === null) {
    throw new Error("The demonstration provider is required.");
  }
  return context;
}
