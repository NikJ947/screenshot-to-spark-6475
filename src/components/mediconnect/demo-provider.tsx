import { useEffect, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { DemoContext } from "@/lib/demo-context";
import { nextEnquiryId, updateEnquiry } from "@/lib/demo";
import type { EnquiryStatus } from "@/lib/demo";
import { canAccess, createAccount, demoOtp, passwordDigest, registrationError, seedAccounts } from "@/lib/accounts";
import type { Registration, Role } from "@/lib/accounts";
import { demoStorageKey, freshStore, storeSchema } from "@/lib/demo-store";
import type { DemoStore } from "@/lib/demo-store";
export function DemoProvider({ children }: { readonly children: ReactNode }): ReactElement {
  const [store, setStore] = useState<DemoStore | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    async function restore(): Promise<void> {
      let restored: DemoStore | null = null;
      try {
        const saved = localStorage.getItem(demoStorageKey);
        if (saved !== null) {
          const result = storeSchema.safeParse(JSON.parse(saved));
          if (result.success) { restored = result.data; }
        }
      } catch { setStorageError("Saved demonstration data could not be read. A fresh demonstration has been loaded."); }
      const next = restored ?? freshStore(await seedAccounts());
      if (active) { setStore(next); }
    }
    void restore();
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (store === null) { return; }
    try { localStorage.setItem(demoStorageKey, JSON.stringify(store)); }
    catch { setStorageError("This browser cannot save demonstration data. Changes may be lost when you refresh."); }
  }, [store]);
  const currentAccount = store?.accounts.find((account) => account.id === store.sessionId) ?? null;
  const pendingAccount = store?.accounts.find((account) => account.id === store.pendingId) ?? null;
  async function register(input: Registration): Promise<string | null> {
    if (store === null) { return "The demonstration is still loading."; }
    const error = registrationError(input, store.accounts);
    if (error !== null) { return error; }
    const account = await createAccount(input);
    setStore((previous) => previous === null ? previous : { ...previous, accounts: [...previous.accounts, account], pendingId: account.id, sessionId: null });
    return null;
  }
  function verify(code: string, role: Role): string | null {
    if (pendingAccount === null || pendingAccount.role !== role) { return "Please register or log in to start verification."; }
    if (code !== demoOtp) { return "Incorrect demonstration code. Enter 123456."; }
    setStore((previous) => previous === null ? previous : { ...previous, accounts: previous.accounts.map((account) => account.id === pendingAccount.id ? { ...account, verified: true } : account) });
    return null;
  }
  async function login(email: string, password: string, role: Role): Promise<string | null> {
    const account = store?.accounts.find((item) => item.email === email.trim().toLowerCase() && item.role === role);
    if (account === undefined || await passwordDigest(password, account.salt) !== account.passwordHash) { return "Incorrect email or password for this area."; }
    if (!account.verified) {
      setStore((previous) => previous === null ? previous : { ...previous, pendingId: account.id, sessionId: null });
      return "Verify your demonstration account before logging in.";
    }
    setStore((previous) => previous === null ? previous : { ...previous, sessionId: account.id, pendingId: null });
    return null;
  }
  function logout(): void { setStore((previous) => previous === null ? previous : { ...previous, sessionId: null }); }
  async function reset(): Promise<void> { setStore(freshStore(await seedAccounts())); setStorageError(null); }
  function addEnquiry(topic: string, message: string, category: string): string {
    if (store === null || currentAccount === null || !canAccess(currentAccount, "patient")) { throw new Error("A verified patient account is required."); }
    const id = nextEnquiryId(store.enquiries);
    const enquiry = { id, patient: currentAccount.name, patientReference: currentAccount.reference, category, topic, message, status: "Pending", replies: [], assignedTo: "" } satisfies typeof store.enquiries[number];
    setStore((previous) => previous === null ? previous : { ...previous, enquiries: [enquiry, ...previous.enquiries] });
    return id;
  }
  function respond(id: string, status: EnquiryStatus, reply: string, assignedTo: string): void {
    if (!canAccess(currentAccount, "staff")) { return; }
    setStore((previous) => previous === null ? previous : { ...previous, enquiries: updateEnquiry(previous.enquiries, id, status, reply).map((enquiry) => enquiry.id === id ? { ...enquiry, assignedTo } : enquiry) });
  }
  return (
    <DemoContext.Provider value={{ ready: store !== null, enquiries: store?.enquiries ?? [], accounts: store?.accounts ?? [], currentAccount, pendingAccount, storageError, register, verify, login, logout, reset, addEnquiry, respond }}>
      {children}
    </DemoContext.Provider>
  );
}
