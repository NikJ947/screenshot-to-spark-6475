import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { QRCodeSVG } from "qrcode.react";
import { Printer, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo-context";
import { patientOnboardingUrl } from "@/lib/public-link";
import { PublicHeader, Brand, DemoNotice, EmergencyNotice } from "./shell";
export function OnboardingScreen(): ReactElement {
  const { reset } = useDemo();
  return (
    <>
      <PublicHeader />
      <DemoNotice />
      <main className="site-width information-page">
        <div className="page-heading">
          <p className="eyebrow">METRO GENERAL HOSPITAL · FICTIONAL FACILITY</p>
          <h1>Welcome to connected care</h1>
          <p>
            MediConnect AI is a web application. Open it in your phone’s browser — no app download.
          </p>
        </div>
        <ol className="tutorial-list">
          <li>
            At admission, consultation, treatment or discharge, ask staff for your MediConnect AI
            information card.
          </li>
          <li>Scan the QR code to open this public page.</li>
          <li>
            Select Create Patient Account and enter invented details and your sample patient
            reference.
          </li>
          <li>Enter demonstration OTP 123456. No real SMS or email is sent.</li>
          <li>Log in with your fictional phone number and password.</li>
          <li>
            Ask the care assistant a question, revisit My Conversations and contact the care team
            when needed.
          </li>
          <li>View staff replies in My enquiries or your linked conversation.</li>
        </ol>
        <div className="flex flex-wrap gap-3 my-6">
          <Button asChild size="lg">
            <Link to="/patient/register">
              Create Patient Account
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/patient/login">Patient login</Link>
          </Button>
          <Button
            onClick={() => {
              window.print();
            }}
            variant="outline"
          >
            <Printer />
            Print patient card
          </Button>
        </div>
        <section className="patient-information-card">
          <Brand />
          <h2>Metro General Hospital</h2>
          <p>Connecting Patients. Empowering Healthcare.</p>
          <QRCodeSVG
            value={patientOnboardingUrl}
            size={208}
            marginSize={4}
            title="Open MediConnect AI patient onboarding"
          />
          <p className="qr-address">{patientOnboardingUrl}</p>
          <p>Scan to find consultation information, ask questions and contact your care team.</p>
          <ol>
            <li>Scan with your phone camera — no download.</li>
            <li>Create an account using fictional details.</li>
            <li>Verify with 123456, then log in.</li>
          </ol>
          <p className="form-note">
            Fictional hospital demonstration only. This printed QR targets the assigned public
            address; it will open after the application is published. It does not contain patient
            data.
          </p>
        </section>
        <div className="my-8">
          <EmergencyNotice />
        </div>
        <details className="demo-credentials">
          <summary>Demonstration reset</summary>
          <p>
            Reset deletes every fictional patient account, conversation, enquiry and reply in this
            browser and recreates the authorised staff accounts.
          </p>
          <Button
            variant="destructive"
            onClick={() => {
              if (
                window.confirm("Delete all saved fictional demonstration data in this browser?")
              ) {
                void reset();
              }
            }}
          >
            Reset demonstration
          </Button>
        </details>
      </main>
    </>
  );
}
export function GovernanceScreen(): ReactElement {
  const roles = [
    [
      "Metro General Hospital",
      "Owns and approves clinical information, determines permitted assistant use and establishes escalation procedures.",
    ],
    [
      "Designated clinical supervisor",
      "Reviews and approves assistant knowledge and clinical safety instructions; reviews unsafe or inaccurate answers.",
    ],
    [
      "Healthcare staff",
      "Monitor their departmental inboxes, respond to questions and refer concerns to appropriate professionals. The inbox is not an emergency response service.",
    ],
    [
      "MediConnect AI technical team",
      "Maintains the application and assistant configuration, monitors technical performance and maintains security and access controls. Developers do not independently approve medical advice.",
    ],
    [
      "Privacy and compliance personnel",
      "Oversee appropriate handling of patient information and support South African POPIA compliance. This prototype is not certified for real patient data.",
    ],
  ];
  return (
    <>
      <PublicHeader />
      <DemoNotice />
      <main className="site-width information-page">
        <div className="page-heading">
          <p className="eyebrow">METRO GENERAL HOSPITAL</p>
          <h1>Safety & governance</h1>
          <p>Connecting Patients. Empowering Healthcare.</p>
        </div>
        <p className="feedback">
          All hospital, patient and clinical scenario content is fictional and requires clinical
          review before real-world use.
        </p>
        {roles.map(([title, text]) => (
          <section className="recovery-topic" key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <section className="recovery-topic">
          <h2>Prototype boundaries</h2>
          <p>
            The assistant is scripted, not live AI. It does not diagnose, prescribe, change
            medication doses, assess severity or decide whether treatment is needed. When approved
            information is unavailable, it refers you to healthcare staff.
          </p>
          <p>
            Fictional accounts and histories are saved in this browser only. Passwords use salted
            PBKDF2 hashes. Local role and ownership checks illustrate access boundaries but cannot
            prevent deliberate browser tampering. Production requires server-enforced permissions,
            secure identity verification, audit and retention controls, and clinical approval.
          </p>
        </section>
        <div className="my-8">
          <EmergencyNotice />
        </div>
      </main>
    </>
  );
}
