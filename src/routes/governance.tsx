import { createFileRoute } from "@tanstack/react-router";
import { GovernanceScreen } from "@/components/mediconnect/information-screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/governance")({
  head: () =>
    pageHead(
      "Safety & governance",
      "Clinical governance and fictional-data boundaries for MediConnect AI.",
    ),
  component: Page,
});
function Page() {
  return <GovernanceScreen />;
}
