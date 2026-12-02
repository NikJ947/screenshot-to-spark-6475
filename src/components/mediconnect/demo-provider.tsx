import { useEffect, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { DemoContext } from "@/lib/demo-context";
import {
  canReadEnquiry,
  chatReply,
  queueForCategory,
  updateEnquiry,
  enquiryCategories,
  enquirySchema,
} from "@/lib/demo";
import type { EnquiryStatus } from "@/lib/demo";
import {
  canAccess,
  createAccount,
  demoOtp,
  normalisePhone,
  passwordDigest,
  registrationError,
  seedAccounts,
} from "@/lib/accounts";
import type { Registration, Role } from "@/lib/accounts";
import { demoStorageKey, freshStore, storeSchema } from "@/lib/demo-store";
import type { DemoStore } from "@/lib/demo-store";
import { newConversation } from "@/lib/conversations";
export function DemoProvider({ children }: { readonly children: ReactNode }): ReactElement {
  const [store, setStore] = useState<DemoStore | null>(null);
  const live = useRef<DemoStore | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  function save(next: DemoStore): void {
    live.current = next;
    setStore(next);
    try {
      localStorage.setItem(demoStorageKey, JSON.stringify(next));
    } catch {
      setStorageError(
        "This browser cannot save demonstration data. Changes may be lost after refreshing.",
      );
    }
  }
  useEffect(() => {
    let active = true;
    async function restore(): Promise<void> {
      let restored: DemoStore | null = null;
      try {
        const saved = localStorage.getItem(demoStorageKey);
        if (saved !== null) {
          const result = storeSchema.safeParse(JSON.parse(saved));
          if (result.success) {
            restored = result.data;
          }
        }
      } catch {
        setStorageError("Saved data could not be read. A fresh demonstration has been loaded.");
      }
      const next = restored ?? freshStore(await seedAccounts());
      if (active) {
        live.current = next;
        setStore(next);
      }
    }
    void restore();
    return () => {
      active = false;
    };
  }, []);
  const currentAccount = store?.accounts.find((row) => row.id === store.sessionId) ?? null;
  const pendingAccount = store?.accounts.find((row) => row.id === store.pendingId) ?? null;
  async function register(input: Registration): Promise<string | null> {
    const before = live.current;
    if (before === null) {
      return "The demonstration is still loading.";
    }
    if (input.role !== "patient") {
      return "Please use a pre-authorised fictional staff account.";
    }
    const error = registrationError(input, before.accounts);
    if (error !== null) {
      return error;
    }
    const account = await createAccount(input);
    const next = live.current;
    if (next === null) {
      return "Please try again.";
    }
    const duplicate = registrationError(input, next.accounts);
    if (duplicate !== null) {
      return duplicate;
    }
    save({
      ...next,
      accounts: [...next.accounts, account],
      pendingId: account.id,
      sessionId: null,
    });
    return null;
  }
  function verify(code: string, role: Role): string | null {
    const next = live.current;
    if (next === null || pendingAccount === null || pendingAccount.role !== role) {
      return "Please register or log in to start verification.";
    }
    if (code !== demoOtp) {
      return "Incorrect demonstration code. Enter 123456.";
    }
    save({
      ...next,
      accounts: next.accounts.map((account) =>
        account.id === pendingAccount.id ? Object.assign({}, account, { verified: true }) : account,
      ),
      sessionId: null,
    });
    return null;
  }
  async function login(credential: string, password: string, role: Role): Promise<string | null> {
    const account = live.current?.accounts.find(
      (row) =>
        row.role === role &&
        (role === "patient"
          ? normalisePhone(row.phone) === normalisePhone(credential)
          : row.email === credential.trim().toLowerCase()),
    );
    if (
      credential.length > 255 ||
      password.length > 128 ||
      account === undefined ||
      (await passwordDigest(password, account.salt)) !== account.passwordHash
    ) {
      return "Incorrect credentials for this area.";
    }
    const next = live.current;
    if (next === null) {
      return "Please try again.";
    }
    if (!account.verified) {
      save({ ...next, pendingId: account.id, sessionId: null });
      return "Verify your demonstration account before logging in.";
    }
    save({ ...next, sessionId: account.id, pendingId: null });
    return null;
  }
  function logout(): void {
    const next = live.current;
    if (next !== null) {
      save({ ...next, sessionId: null, pendingId: null });
    }
  }
  async function reset(): Promise<void> {
    save(freshStore(await seedAccounts()));
    setStorageError(null);
  }
  function addEnquiry(
    topic: string,
    message: string,
    category: string,
    conversationId = "",
  ): string {
    const next = live.current;
    if (next === null || currentAccount === null || !canAccess(currentAccount, "patient")) {
      throw new Error("A verified patient account is required.");
    }
    if (
      topic.trim().length === 0 ||
      topic.length > 120 ||
      message.trim().length === 0 ||
      message.length > 3000 ||
      !enquiryCategories.includes(category)
    ) {
      throw new Error("Enter a valid question and category.");
    }
    if (
      conversationId.length > 0 &&
      !next.conversations.some(
        (row) => row.id === conversationId && row.patientId === currentAccount.id,
      )
    ) {
      throw new Error("Conversation unavailable.");
    }
    const id = `MC-${crypto.randomUUID()}`;
    const now = new Date().toISOString();
    const enquiry = {
      id,
      patientId: currentAccount.id,
      patient: currentAccount.name,
      patientReference: currentAccount.reference,
      category,
      topic: topic.trim(),
      message: message.trim(),
      status: "Pending",
      replies: [],
      assignedTo: "",
      createdAt: now,
      queue: queueForCategory(category),
      conversationId,
      replyRecords: [],
    } satisfies DemoStore["enquiries"][number];
    save({
      ...next,
      enquiries: [enquiry, ...next.enquiries],
      conversations: next.conversations.map((row) =>
        row.id === conversationId
          ? Object.assign({}, row, { enquiryIds: [...row.enquiryIds, id], updatedAt: now })
          : row,
      ),
    });
    return id;
  }
  function respond(id: string, status: EnquiryStatus, reply: string): void {
    const next = live.current;
    const enquiry = next?.enquiries.find((row) => row.id === id);
    if (
      next === null ||
      enquiry === undefined ||
      currentAccount === null ||
      !canAccess(currentAccount, "staff") ||
      !canReadEnquiry(currentAccount, enquiry) ||
      reply.length > 3000 ||
      !["Pending", "In Progress", "Resolved"].includes(status)
    ) {
      return;
    }
    const now = new Date().toISOString();
    save({
      ...next,
      enquiries: updateEnquiry(next.enquiries, id, status, reply).map((row) =>
        enquirySchema.parse(
          row.id === id
            ? Object.assign({}, row, {
                assignedTo: currentAccount.name,
                replyRecords:
                  reply.trim().length > 0
                    ? [
                        ...row.replyRecords,
                        { text: reply.trim(), author: currentAccount.name, createdAt: now },
                      ]
                    : row.replyRecords,
              })
            : row,
        ),
      ),
    });
  }
  function startConversation(): string {
    const next = live.current;
    if (next === null || currentAccount === null || !canAccess(currentAccount, "patient")) {
      throw new Error("Patient login required.");
    }
    const row = newConversation(currentAccount.id, currentAccount.name);
    save({ ...next, conversations: [...next.conversations, row] });
    return row.id;
  }
  function sendMessage(id: string, text: string): void {
    const next = live.current;
    if (
      next === null ||
      currentAccount === null ||
      !canAccess(currentAccount, "patient") ||
      text.trim().length === 0 ||
      text.length > 2000
    ) {
      return;
    }
    const now = new Date().toISOString();
    save({
      ...next,
      conversations: next.conversations.map((row) =>
        row.id === id && row.patientId === currentAccount.id
          ? Object.assign({}, row, {
              title: row.messages.length === 1 ? text.trim().slice(0, 80) : row.title,
              updatedAt: now,
              messages: [
                ...row.messages,
                {
                  id: crypto.randomUUID(),
                  role: "user",
                  parts: [{ type: "text", text: text.trim() }],
                  createdAt: now,
                },
                {
                  id: crypto.randomUUID(),
                  role: "assistant",
                  parts: [{ type: "text", text: chatReply(text, currentAccount) }],
                  createdAt: now,
                },
              ],
            })
          : row,
      ),
    });
  }
  function finishTutorial(): void {
    const next = live.current;
    if (next !== null && currentAccount !== null) {
      save({
        ...next,
        accounts: next.accounts.map((row) =>
          row.id === currentAccount.id ? Object.assign({}, row, { tutorialSeen: true }) : row,
        ),
      });
    }
  }
  return (
    <DemoContext.Provider
      value={{
        ready: store !== null,
        currentAccount,
        pendingAccount,
        storageError,
        enquiries: store?.enquiries.filter((row) => canReadEnquiry(currentAccount, row)) ?? [],
        conversations:
          store?.conversations.filter(
            (row) => canAccess(currentAccount, "patient") && row.patientId === currentAccount?.id,
          ) ?? [],
        register,
        verify,
        login,
        logout,
        reset,
        addEnquiry,
        respond,
        startConversation,
        sendMessage,
        finishTutorial,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}
