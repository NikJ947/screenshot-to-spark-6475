import { createFileRoute } from "@tanstack/react-router";
import { LoginScreen } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient_/login")({
  head: () =>
    pageHead("Patient login", "Enter the fictional MediConnect AI patient demonstration."),
  component: Page,
});
function Page() {
  return <LoginScreen />;
}
