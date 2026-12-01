import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/staff/")({
  head: () =>
    pageHead("Staff overview", "An overview of fictional patient enquiries and their progress."),
  component: Page,
});
function Page() {
  return <Dashboard staff />;
}
