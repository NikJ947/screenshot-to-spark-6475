import { createFileRoute } from "@tanstack/react-router";
import { RecoveryScreen } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient/recovery")({
  head: () =>
    pageHead(
      "Recovery information",
      "Fictional recovery information and contact options for your care team.",
    ),
  component: Page,
});
function Page() {
  return <RecoveryScreen />;
}
