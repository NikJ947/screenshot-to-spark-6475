import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { LogOut, LayoutDashboard, MessageCircle, BookOpen, Mail, Inbox } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo-context";
import { canAccess } from "@/lib/accounts";
import { LoginScreen } from "./account-screens";
import { Brand, PublicHeader, DemoNotice, EmergencyNotice } from "./public-shell";
export { Brand, PublicHeader, DemoNotice, EmergencyNotice } from "./public-shell";
const patientLinks = [
  { to: "/patient", label: "Overview", icon: LayoutDashboard },
  { to: "/patient/chat", label: "Care assistant", icon: MessageCircle },
  { to: "/patient/conversations", label: "My Conversations", icon: Inbox },
  { to: "/patient/recovery", label: "Consultation & recovery", icon: BookOpen },
  { to: "/patient/contact", label: "Contact care team", icon: Mail },
  { to: "/patient/enquiries", label: "My enquiries", icon: Inbox },
];
const staffLinks = [
  { to: "/staff", label: "Overview", icon: LayoutDashboard },
  { to: "/staff/enquiries", label: "Patient enquiries", icon: Inbox },
];
export function AreaShell({ staff = false }: { readonly staff?: boolean }): ReactElement {
  const { pathname } = useLocation();
  const { ready, currentAccount, storageError, logout } = useDemo();
  if (!ready) {
    return (
      <p className="site-width mt-10" role="status">
        Loading the demonstration…
      </p>
    );
  }
  if (!canAccess(currentAccount, staff ? "staff" : "patient")) {
    return <LoginScreen staff={staff} />;
  }
  const links = staff ? staffLinks : patientLinks;
  return (
    <>
      <PublicHeader />
      <DemoNotice />
      <div className="area-wrap site-width">
        <aside className="area-sidebar">
          <Brand />
          <p className="eyebrow mt-4">{staff ? "HEALTHCARE STAFF" : "YOUR RECOVERY SPACE"}</p>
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
            <span className="avatar">{currentAccount?.name.slice(0, 2).toUpperCase()}</span>
            <div>
              <strong>{currentAccount?.name}</strong>
              <small>{staff ? currentAccount?.department : currentAccount?.reference}</small>
            </div>
          </div>
          <Button asChild variant="ghost" className="nav-item">
            <Link to="/" onClick={logout}>
              <LogOut />
              Log out
            </Link>
          </Button>
        </aside>
        <main className="area-main">
          {storageError === null ? null : (
            <p role="alert" className="form-error">
              {storageError}
            </p>
          )}
          <Outlet />
          <div className="mt-10">
            <EmergencyNotice />
          </div>
        </main>
      </div>
      <footer className="app-footer site-width">
        Metro General Hospital · Fictional demonstration · Connecting Patients. Empowering
        Healthcare.
      </footer>
    </>
  );
}
