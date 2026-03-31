import { Tenant } from "@/data/types";

export function Hero({ tenant }: { tenant: Tenant }) {
  return (
    <div className="relative w-full h-[40vh] min-h-[280px] bg-gray-200 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${tenant.fotos[0]})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 max-w-4xl mx-auto">
        <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm mb-2">
          {tenant.categoria}
        </span>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
          {tenant.nombre}
        </h1>
      </div>
    </div>
  );
}
