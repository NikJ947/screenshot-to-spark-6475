import { createFileRoute } from "@tanstack/react-router";
import { EnquiryDetail } from "@/components/mediconnect/screens";
import { pageHead } from "@/lib/demo";
export const Route = createFileRoute("/staff/enquiries/$id")({
  head: () =>
    pageHead(
      "Staff enquiry details",
      "Read and manage a fictional care conversation in MediConnect AI.",
    ),
  component: Page,
});
function Page() {
  const { id } = Route.useParams();
  return <EnquiryDetail id={id} staff />;
}
