import { createFileRoute, Outlet } from "@tanstack/react-router";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient/enquiries")({
  head: () => pageHead("Enquiries", "Your fictional care team conversations."),
  component: Page,
});
function Page() {
  return <Outlet />;
}
