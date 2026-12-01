import { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { DemoContext } from "@/lib/demo-context";
import { initialEnquiries, updateEnquiry } from "@/lib/demo";
import type { EnquiryStatus } from "@/lib/demo";
export function DemoProvider({ children }: { readonly children: ReactNode }): ReactElement {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  function addEnquiry(topic: string, message: string): string {
    const id = `MC-${1001 + enquiries.length}`;
    setEnquiries((previous) => [
      ...previous,
      { id, patient: "Nomsa Mokoena", topic, message, status: "Pending", replies: [] },
    ]);
    return id;
  }
  function respond(id: string, status: EnquiryStatus, reply: string): void {
    setEnquiries((previous) => updateEnquiry(previous, id, status, reply));
  }
  return (
    <DemoContext.Provider value={{ enquiries, addEnquiry, respond }}>
      {children}
    </DemoContext.Provider>
  );
}
