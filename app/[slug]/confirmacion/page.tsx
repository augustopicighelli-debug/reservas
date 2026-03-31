"use client";

import { useSearchParams, useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { generateICS, downloadICS } from "@/lib/ics-generator";
import { getTenant } from "@/data/tenant";

export default function ConfirmacionPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = params.slug as string;
  const tenant = getTenant(slug);

  const recurso = searchParams.get("recurso") ?? "";
  const fecha = searchParams.get("fecha") ?? "";
  const hora = searchParams.get("hora") ?? "";
  const horaFin = searchParams.get("horaFin") ?? "";

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + "T12:00:00");
    return date.toLocaleDateString("es-AR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleAddToCalendar = () => {
    if (!tenant) return;
    const ics = generateICS({
      title: `Turno en ${tenant.nombre} — ${recurso}`,
      startDate: fecha,
      startTime: hora,
      endTime: horaFin,
      location: tenant.direccion,
      description: `Turno con ${recurso} en ${tenant.nombre}. ${tenant.direccion}.`,
    });
    downloadICS(ics, `reserva-${slug}.ics`);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.origin + `/${slug}`);
  };

  if (!tenant) return null;

  return (
    <main className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="mx-auto w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
        <svg
          className="w-10 h-10 text-emerald-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      <h1 className="text-2xl font-semibold text-gray-900 mb-2">Reserva confirmada!</h1>
      <p className="text-gray-500 mb-8">Te enviamos un email de confirmacion.</p>

      <div className="bg-white rounded-xl border border-gray-200 p-6 text-left mb-8">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Local</span>
            <span className="text-gray-900 font-medium">{tenant.nombre}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Profesional</span>
            <span className="text-gray-900 font-medium">{recurso}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Fecha</span>
            <span className="text-gray-900 font-medium capitalize">
              {formatDate(fecha)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Horario</span>
            <span className="text-gray-900 font-medium">
              {hora} a {horaFin}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Direccion</span>
            <span className="text-gray-900 font-medium">{tenant.direccion}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          onClick={handleAddToCalendar}
          className="w-full bg-primary hover:bg-primary-hover text-white h-12 rounded-lg"
        >
          Agregar a mi calendario
        </Button>
        <Link href="/cuenta/mis-reservas" className="block">
          <Button variant="outline" className="w-full h-12 rounded-lg">
            Ver mis reservas
          </Button>
        </Link>
        <button
          onClick={handleShare}
          className="text-sm text-primary font-medium hover:underline"
        >
          Compartir link del local
        </button>
      </div>
    </main>
  );
}
