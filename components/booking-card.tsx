import Link from "next/link";
import { Booking } from "@/data/types";
import { Badge } from "@/components/ui/badge";

const estadoConfig = {
  confirmada: { label: "Confirmada", className: "bg-emerald-100 text-emerald-700" },
  cancelada: { label: "Cancelada", className: "bg-red-100 text-red-700" },
  completada: { label: "Completada", className: "bg-gray-100 text-gray-700" },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("es-AR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function BookingCard({ booking }: { booking: Booking }) {
  const config = estadoConfig[booking.estado];

  return (
    <Link href={`/cuenta/mis-reservas/${booking.id}`}>
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-12 h-12 rounded-full bg-primary-soft flex items-center justify-center flex-shrink-0">
          <span className="text-primary font-semibold">
            {booking.recursoNombre.charAt(0)}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900">{booking.tenantNombre}</h3>
          <p className="text-sm text-gray-500">
            {booking.recursoNombre} — {booking.recursoRol}
          </p>
          <p className="text-sm text-gray-400">
            {formatDate(booking.fecha)} · {booking.horaInicio} - {booking.horaFin}
          </p>
        </div>
        <Badge className={config.className}>{config.label}</Badge>
      </div>
    </Link>
  );
}
