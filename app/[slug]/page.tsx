import { getTenant } from "@/data/tenant";
import { resources } from "@/data/resources";
import { reviews } from "@/data/reviews";
import { notFound } from "next/navigation";
import { Hero } from "@/components/hero";
import { InfoBar } from "@/components/info-bar";
import { TenantTabs } from "@/components/tenant-tabs";

export default async function TenantPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const tenant = getTenant(slug);
  if (!tenant) notFound();

  return (
    <main>
      <Hero tenant={tenant} />
      <div className="max-w-4xl mx-auto px-4 py-6">
        <InfoBar tenant={tenant} />
        <TenantTabs tenant={tenant} resources={resources} reviews={reviews} />
      </div>
    </main>
  );
}
