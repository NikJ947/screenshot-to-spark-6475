import { useState } from "react";
import { z } from "zod";
import type { ReactElement, ReactNode, SyntheticEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo-context";
import { maskedDestination, patientCategories } from "@/lib/accounts";
import { Brand, PublicHeader, DemoNotice } from "./public-shell";
function AccountFrame({ children }: { readonly children: ReactNode }): ReactElement {
  return (
    <>
      <PublicHeader />
      <DemoNotice />
      <main className="login-main">
        <section className="login-panel">
          <Brand />
          <p className="mt-4 text-primary">Metro General Hospital</p>
          {children}
        </section>
      </main>
    </>
  );
}
export function LoginScreen({ staff = false }: { readonly staff?: boolean }): ReactElement {
  const { login, ready } = useDemo();
  const navigate = useNavigate();
  const [credential, setCredential] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit(event: SyntheticEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setBusy(true);
    const result = await login(credential, password, staff ? "staff" : "patient");
    setError(result);
    setBusy(false);
    if (result === null) {
      void navigate({ to: staff ? "/staff" : "/patient" });
    }
  }
  return (
    <AccountFrame>
      <h1>{staff ? "Healthcare staff login" : "Patient login"}</h1>
      <p>Use fictional demonstration details only.</p>
      {staff ? (
        <details className="demo-credentials" open>
          <summary>Pre-authorised demonstration staff</summary>
          <p>
            All passwords: <strong>DemoCare123!</strong>
          </p>
          <p>
            Sarah Johnson · Discharge Coordinator
            <br />
            Discharge Coordination · sarah@example.com
          </p>
          <p>
            Lily Adams · Patient Support / Reception
            <br />
            lily@example.com
          </p>
          <p>
            Daniel Mokoena · Nursing / Clinical Team
            <br />
            daniel@example.com
          </p>
          <p>
            Amina Patel · Pharmacy / Prescriber Team
            <br />
            amina@example.com
          </p>
        </details>
      ) : (
        <p className="form-note mt-4">
          Not registered yet? Create your own fictional account first.
        </p>
      )}
      <form
        onSubmit={(event) => {
          void submit(event);
        }}
      >
        <div className="form-field">
          <label htmlFor="credential">{staff ? "Work email" : "Phone number"}</label>
          <input
            id="credential"
            type={staff ? "email" : "tel"}
            autoComplete="username"
            value={credential}
            onChange={(event) => {
              setCredential(event.target.value);
            }}
            maxLength={255}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
            maxLength={128}
            required
          />
        </div>
        {error === null ? null : (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" className="w-full" disabled={!ready || busy}>
          {busy ? "Checking…" : "Log in"}
          <ArrowRight />
        </Button>
      </form>
      {staff ? null : (
        <>
          <Button asChild variant="outline" className="w-full mt-4">
            <Link to="/patient/register">Create Patient Account</Link>
          </Button>
          <Button asChild variant="link">
            <Link to="/patient/verify">Complete account verification</Link>
          </Button>
        </>
      )}
      <Button asChild variant="link" className="w-full mt-4">
        <Link to={staff ? "/patient/login" : "/staff/login"}>
          {staff ? "Patient login" : "Healthcare staff login"}
        </Link>
      </Button>
      <p className="form-note mt-4">
        Offline prototype: accounts exist only in this browser. This is not production
        authentication.
      </p>
    </AccountFrame>
  );
}
export function RegistrationScreen(): ReactElement {
  const { register, ready } = useDemo();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit(event: SyntheticEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    function field(name: string): string {
      const value = data.get(name);
      const result = z.string().safeParse(value);
      return result.success ? result.data : "";
    }
    setBusy(true);
    const result = await register({
      role: "patient",
      name: field("name"),
      reference: field("reference"),
      idNumber: field("idNumber"),
      phone: field("phone"),
      password: field("password"),
      confirmation: field("confirmation"),
      category: field("category"),
      email: "",
      department: "",
      jobTitle: "",
      invitation: "",
    });
    setError(result);
    setBusy(false);
    if (result === null) {
      void navigate({ to: "/patient/verify" });
    }
  }
  return (
    <AccountFrame>
      <h1>Create Patient Account</h1>
      <p>Enter invented details for Metro General Hospital’s demonstration.</p>
      <p className="feedback">
        Sample reference: MC-PAT-001 · Outpatient abdominal pain assessment. Sample fictional ID:
        0000000000000. Use another unique reference such as MC-PAT-002 for a second patient.
      </p>
      <form
        onSubmit={(event) => {
          void submit(event);
        }}
      >
        <div className="form-field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" autoComplete="off" maxLength={100} required />
        </div>
        <div className="form-field">
          <label htmlFor="reference">Patient reference number</label>
          <input id="reference" name="reference" placeholder="MC-PAT-001" maxLength={20} required />
        </div>
        <div className="form-field">
          <label htmlFor="idNumber">Fictional ID number</label>
          <input
            id="idNumber"
            name="idNumber"
            inputMode="numeric"
            minLength={13}
            maxLength={13}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="phone">Phone number</label>
          <input id="phone" name="phone" type="tel" maxLength={20} required />
        </div>
        <div className="form-field">
          <label htmlFor="category">Patient category</label>
          <select id="category" name="category" defaultValue="Outpatient consultation patient">
            {patientCategories.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="new-password">Password</label>
          <input
            id="new-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="confirmation">Confirm password</label>
          <input
            id="confirmation"
            name="confirmation"
            type="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            required
          />
        </div>
        {error === null ? null : (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" className="w-full" disabled={!ready || busy}>
          {busy ? "Creating…" : "Create account"}
          <ArrowRight />
        </Button>
      </form>
      <p className="form-note mt-4">
        A reference alone never opens a patient record. Verification and your password are required.
        No real ID numbers or patient details.
      </p>
      <Button asChild variant="link">
        <Link to="/patient/login">Already registered? Log in</Link>
      </Button>
    </AccountFrame>
  );
}
export function VerificationScreen(): ReactElement {
  const { pendingAccount, verify } = useDemo();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  function submit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = verify(code, "patient");
    setError(result);
    setSuccess(result === null);
  }
  return (
    <AccountFrame>
      <h1>Verify your account</h1>
      <p>Simulated verification only. No SMS or email is sent.</p>
      {pendingAccount === null ? (
        <p className="feedback">Create an account or attempt login to begin verification.</p>
      ) : (
        <p className="feedback">
          Demonstration code sent to {maskedDestination(pendingAccount.phone)}. Use 123456.
        </p>
      )}
      {success ? (
        <>
          <p role="status" className="feedback">
            Account verified successfully. Please log in with your phone number and password.
          </p>
          <Button asChild size="lg">
            <Link to="/patient/login">
              Continue to patient login
              <ArrowRight />
            </Link>
          </Button>
        </>
      ) : (
        <form onSubmit={submit}>
          <div className="form-field">
            <label htmlFor="otp">Verification code</label>
            <input
              id="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
              }}
              maxLength={6}
              required
            />
          </div>
          {error === null ? null : (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}
          <Button type="submit" disabled={pendingAccount === null}>
            Verify account
          </Button>
        </form>
      )}
    </AccountFrame>
  );
}
