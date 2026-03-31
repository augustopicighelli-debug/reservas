import Link from "next/link";
import { Resource } from "@/data/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function ResourceCard({
  resource,
  tenantSlug,
}: {
  resource: Resource;
  tenantSlug: string;
}) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      <Avatar className="w-14 h-14">
        <AvatarImage src={resource.foto} alt={resource.nombre} />
        <AvatarFallback className="bg-primary-soft text-primary font-semibold">
          {resource.nombre.charAt(0)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900">{resource.nombre}</h3>
        <p className="text-sm text-gray-500">{resource.rol}</p>
        <p className="text-sm text-gray-400">
          {resource.duracionMin} min — {resource.descripcion}
        </p>
      </div>
      <Link href={`/${tenantSlug}/reservar/${resource.id}`}>
        <Button className="bg-primary hover:bg-primary-hover text-white rounded-lg">
          Reservar
        </Button>
      </Link>
    </div>
  );
}
