import { createFileRoute } from "@tanstack/react-router";
import { EnquiriesScreen } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/staff/enquiries/")({
  head: () =>
    pageHead(
      "Incoming patient enquiries",
      "Filter fictional patient enquiries and open conversations.",
    ),
  component: Page,
});
function Page() {
  return <EnquiriesScreen staff />;
}
