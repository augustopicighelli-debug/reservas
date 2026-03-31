import { Tenant } from "@/data/types";
import Link from "next/link";

export function TenantHeader({ tenant }: { tenant: Tenant }) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <Link href={`/${tenant.slug}`} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {tenant.nombre.charAt(0)}
            </span>
          </div>
          <span className="font-semibold text-gray-900">{tenant.nombre}</span>
        </Link>
      </div>
    </header>
  );
}
