import { createFileRoute } from "@tanstack/react-router";
import { ConversationScreen } from "@/components/mediconnect/conversation-screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient/conversations_/$id")({
  head: () =>
    pageHead(
      "Patient conversation",
      "Reopen your fictional patient conversation and staff responses.",
    ),
  component: Page,
});
function Page() {
  const { id } = Route.useParams();
  return <ConversationScreen key={id} id={id} />;
}
