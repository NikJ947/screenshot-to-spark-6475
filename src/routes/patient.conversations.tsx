import { createFileRoute } from "@tanstack/react-router";
import { ConversationsScreen } from "@/components/mediconnect/conversation-screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient/conversations")({
  head: () =>
    pageHead(
      "My Conversations",
      "Saved patient questions and linked Metro General Hospital staff replies.",
    ),
  component: Page,
});
function Page() {
  return <ConversationsScreen />;
}
