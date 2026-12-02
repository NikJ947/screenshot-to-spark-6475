import { createFileRoute } from "@tanstack/react-router";
import { OnboardingScreen } from "@/components/mediconnect/information-screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/onboarding")({
  head: () =>
    pageHead(
      "Patient onboarding & QR card",
      "Metro General Hospital printable patient card and first-login instructions.",
    ),
  component: Page,
});
function Page() {
  return <OnboardingScreen />;
}
