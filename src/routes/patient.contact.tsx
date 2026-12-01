import { createFileRoute } from "@tanstack/react-router";
import { ContactScreen } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient/contact")({
  head: () =>
    pageHead(
      "Contact your care team",
      "Send a fictional demonstration enquiry to the healthcare team.",
    ),
  component: Page,
});
function Page() {
  return <ContactScreen />;
}
