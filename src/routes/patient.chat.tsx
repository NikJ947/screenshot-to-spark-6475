import { createFileRoute } from "@tanstack/react-router";
import { ChatScreen } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient/chat")({
  head: () =>
    pageHead(
      "Care assistant",
      "Scripted information support with clear clinical and emergency guidance.",
    ),
  component: Page,
});
function Page() {
  return <ChatScreen />;
}
