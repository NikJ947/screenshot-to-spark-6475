import { createFileRoute } from "@tanstack/react-router";
import { EnquiriesScreen } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient/enquiries/")({
  head: () => pageHead("My enquiries", "Track fictional enquiries and read care team replies."),
  component: Page,
});
function Page() {
  return <EnquiriesScreen />;
}
