import { createFileRoute } from "@tanstack/react-router";
import { RegistrationScreen } from "@/components/mediconnect/account-screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient_/register")({
  head: () =>
    pageHead(
      "Create Patient Account",
      "Register fictional patient details for Metro General Hospital.",
    ),
  component: Page,
});
function Page() {
  return <RegistrationScreen />;
}
