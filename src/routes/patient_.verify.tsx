import { createFileRoute } from "@tanstack/react-router";
import { VerificationScreen } from "@/components/mediconnect/account-screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient_/verify")({
  head: () =>
    pageHead(
      "Simulated verification",
      "Verify your fictional Metro General Hospital account with demonstration OTP.",
    ),
  component: Page,
});
function Page() {
  return <VerificationScreen />;
}
