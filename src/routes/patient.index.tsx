import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient/")({
  head: () =>
    pageHead("Patient overview", "Your fictional recovery dashboard and care team conversations."),
  component: Page,
});
function Page() {
  return <Dashboard />;
}
