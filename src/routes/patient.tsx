import { createFileRoute } from "@tanstack/react-router";
import { AreaShell } from "@/components/mediconnect/shell";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/patient")({
  head: () => pageHead("Your recovery space", "Patient support and connection after discharge."),
  component: Page,
});
function Page() {
  return <AreaShell />;
}
