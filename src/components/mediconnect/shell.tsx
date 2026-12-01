import { Link, Outlet, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  LogOut,
  LayoutDashboard,
  MessageCircle,
  BookOpen,
  Mail,
  Inbox,
  Phone,
} from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { emergencyInstruction } from "@/lib/demo";
export function Brand(): ReactElement {
  return (
    <Link to="/" className="brand" aria-label="MediConnect AI home">
      <span className="brand-symbol">
        <HeartPulse size={26} strokeWidth={2} />
      </span>
      <span>
        MediConnect<span className="text-primary"> AI</span>
        <small>BETTER RECOVERY. CONNECTED CARE.</small>
      </span>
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
            <ShieldCheck size={17} /> Care beyond the hospital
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
const patientLinks = [
  { to: "/patient", label: "Overview", icon: LayoutDashboard },
  { to: "/patient/chat", label: "Care assistant", icon: MessageCircle },
  { to: "/patient/recovery", label: "Recovery information", icon: BookOpen },
  { to: "/patient/contact", label: "Contact care team", icon: Mail },
  { to: "/patient/enquiries", label: "My enquiries", icon: Inbox },
];
const staffLinks = [
  { to: "/staff", label: "Overview", icon: LayoutDashboard },
  { to: "/staff/enquiries", label: "Patient enquiries", icon: Inbox },
];
export function AreaShell({ staff = false }: { readonly staff?: boolean }): ReactElement {
  const { pathname } = useLocation();
  const links = staff ? staffLinks : patientLinks;
  return (
    <>
      <PublicHeader />
      <DemoNotice />
      <div className="area-wrap site-width">
        <aside className="area-sidebar">
          <p className="eyebrow">{staff ? "HEALTHCARE STAFF" : "YOUR RECOVERY SPACE"}</p>
          <nav aria-label={staff ? "Staff navigation" : "Patient navigation"}>
            {links.map(({ to, label, icon: Icon }) => (
              <Button
                asChild
                variant="ghost"
                className={pathname === to ? "nav-item nav-active" : "nav-item"}
                key={to}
              >
                <Link to={to}>
                  <Icon size={20} />
                  {label}
                </Link>
              </Button>
            ))}
          </nav>
          <div className="sidebar-person">
            <span className="avatar">{staff ? "AN" : "NM"}</span>
            <div>
              <strong>{staff ? "Aisha Naidoo" : "Nomsa Mokoena"}</strong>
              <small>{staff ? "Care coordinator · Demo" : "Patient · Demo"}</small>
            </div>
          </div>
          <Button asChild variant="ghost" className="nav-item">
            <Link to="/">
              <LogOut />
              Exit demonstration
            </Link>
          </Button>
        </aside>
        <main className="area-main">
          <Outlet />
          <div className="mt-10">
            <EmergencyNotice />
          </div>
        </main>
      </div>
      <footer className="app-footer site-width">
        MediConnect AI · Support and connection, not a substitute for professional healthcare.
      </footer>
    </>
  );
}
