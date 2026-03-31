"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useBookings } from "@/contexts/bookings-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CancelDialog } from "@/components/cancel-dialog";
import Link from "next/link";

const estadoConfig = {
  confirmada: { label: "Confirmada", className: "bg-emerald-100 text-emerald-700" },
  cancelada: { label: "Cancelada", className: "bg-red-100 text-red-700" },
  completada: { label: "Completada", className: "bg-gray-100 text-gray-700" },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("es-AR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function canCancel(fecha: string, horaInicio: string, windowHours: number): boolean {
  const [h, m] = horaInicio.split(":").map(Number);
  const bookingDate = new Date(fecha + "T12:00:00");
  bookingDate.setHours(h, m, 0, 0);
  const now = new Date();
  const diffHours = (bookingDate.getTime() - now.getTime()) / (1000 * 60 * 60);
  return diffHours > windowHours;
}

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { bookings, cancelBooking } = useBookings();
  const [showCancel, setShowCancel] = useState(false);

  const booking = bookings.find((b) => b.id === params.id);

  if (!booking) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500">Reserva no encontrada.</p>
        <Link href="/cuenta/mis-reservas" className="text-primary font-medium mt-4 inline-block">
          Volver a mis reservas
        </Link>
      </main>
    );
  }

  const config = estadoConfig[booking.estado];
  const cancellable =
    booking.estado === "confirmada" && canCancel(booking.fecha, booking.horaInicio, 24);

  const handleCancel = () => {
    cancelBooking(booking.id);
    setShowCancel(false);
    router.push("/cuenta/mis-reservas");
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <Link
        href="/cuenta/mis-reservas"
        className="text-sm text-gray-500 hover:text-gray-700 mb-6 inline-flex items-center gap-1"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Mis reservas
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mt-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold text-gray-900">Detalle de reserva</h1>
          <Badge className={config.className}>{config.label}</Badge>
        </div>

        <div className="space-y-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Local</span>
            <span className="text-gray-900 font-medium">{booking.tenantNombre}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Profesional</span>
            <span className="text-gray-900 font-medium">
              {booking.recursoNombre} — {booking.recursoRol}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Fecha</span>
            <span className="text-gray-900 font-medium capitalize">
              {formatDate(booking.fecha)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Horario</span>
            <span className="text-gray-900 font-medium">
              {booking.horaInicio} a {booking.horaFin}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Direccion</span>
            <span className="text-gray-900 font-medium">{booking.direccion}</span>
          </div>
        </div>

        {cancellable && (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400 mb-4">
              Politica de cancelacion: cancelacion gratuita hasta 24 horas antes.
            </p>
            <Button
              onClick={() => setShowCancel(true)}
              variant="outline"
              className="w-full border-red-300 text-red-500 hover:bg-red-50 h-12 rounded-lg"
            >
              Cancelar reserva
            </Button>
          </div>
        )}
      </div>

      <CancelDialog
        open={showCancel}
        onClose={() => setShowCancel(false)}
        onConfirm={handleCancel}
      />
    </main>
  );
}
