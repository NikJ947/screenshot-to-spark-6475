import { createFileRoute } from "@tanstack/react-router";
import { AreaShell } from "@/components/mediconnect/shell";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/staff")({
  head: () =>
    pageHead("Care team workspace", "Manage fictional post-discharge patient conversations."),
  component: Page,
});
function Page() {
  return <AreaShell staff />;
}
