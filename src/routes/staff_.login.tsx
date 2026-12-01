import { createFileRoute } from "@tanstack/react-router";
import { LoginScreen } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/staff_/login")({
  head: () =>
    pageHead("Healthcare staff login", "Enter the fictional MediConnect AI staff demonstration."),
  component: Page,
});
function Page() {
  return <LoginScreen staff />;
}
