import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Phone } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { emergencyInstruction } from "@/lib/demo";
import logoUrl from "@/assets/mediconnect-bubble-logo.png";
export function Brand(): ReactElement {
  return (
    <Link to="/" className="brand" aria-label="MediConnect AI home">
      <img
        className="official-logo"
        src={logoUrl}
        width={750}
        height={450}
        alt="MediConnect AI — Connecting Patients. Empowering Healthcare."
      />
    </Link>
  );
}
export function PublicHeader(): ReactElement {
  return (
    <header className="public-header">
      <div className="site-width header-inner">
        <Brand />
        <div className="header-right">
          <span className="header-note">
            <ShieldCheck size={17} /> Metro General Hospital
          </span>
          <Button asChild variant="outline" size="lg">
            <Link to="/staff/login">
              Staff portal <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
export function EmergencyNotice(): ReactElement {
  return (
    <aside className="emergency-notice">
      <Phone size={19} />
      <div>
        <strong>Need urgent medical help?</strong>
        <p>{emergencyInstruction}</p>
      </div>
    </aside>
  );
}
export function DemoNotice(): ReactElement {
  return (
    <div className="demo-notice">
      <ShieldCheck size={16} />
      <span>Demonstration only · Fictional information · Not for medical advice</span>
    </div>
  );
}
