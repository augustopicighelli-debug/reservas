import { getTenant } from "@/data/tenant";
import { getResource } from "@/data/resources";
import { notFound } from "next/navigation";
import { BookingStepper } from "@/components/booking-stepper";

export default function ReservarPage({
  params,
}: {
  params: { slug: string; recursoId: string };
}) {
  const tenant = getTenant(params.slug);
  const resource = getResource(params.recursoId);

  if (!tenant || !resource) notFound();

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <BookingStepper resource={resource} tenant={tenant} />
    </main>
  );
}
