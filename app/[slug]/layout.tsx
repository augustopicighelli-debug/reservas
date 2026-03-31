import { ReactNode } from "react";
import { getTenant } from "@/data/tenant";
import { notFound } from "next/navigation";
import { TenantHeader } from "@/components/tenant-header";

export default async function SlugLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { slug: string };
}) {
  const { slug } = params;
  const tenant = getTenant(slug);
  if (!tenant) notFound();

  return (
    <div className="min-h-screen bg-neutral-50">
      <TenantHeader tenant={tenant} />
      {children}
      <footer className="py-8 text-center text-sm text-gray-400 border-t border-gray-200">
        Powered by <span className="font-semibold text-primary">RESERVA+</span>
      </footer>
    </div>
  );
}
