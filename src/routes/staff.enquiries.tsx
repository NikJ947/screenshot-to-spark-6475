import { createFileRoute, Outlet } from "@tanstack/react-router";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/staff/enquiries")({
  head: () => pageHead("Staff enquiries", "Fictional patient conversations for the care team."),
  component: Page,
});
function Page() {
  return <Outlet />;
}
