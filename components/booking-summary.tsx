"use client";

import { useState } from "react";
import { Resource, Tenant } from "@/data/types";
import { Button } from "@/components/ui/button";
import { useUser } from "@/contexts/user-context";
import { AuthModal } from "@/components/auth-modal";

interface BookingSummaryProps {
  tenant: Tenant;
  resource: Resource;
  fecha: string;
  horaInicio: string;
  onConfirm: () => void;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("es-AR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function calculateEndTime(horaInicio: string, duracionMin: number): string {
  const [h, m] = horaInicio.split(":").map(Number);
  const endMinutes = h * 60 + m + duracionMin;
  const endH = Math.floor(endMinutes / 60);
  const endM = endMinutes % 60;
  return `${endH.toString().padStart(2, "0")}:${endM.toString().padStart(2, "0")}`;
}

export function BookingSummary({
  tenant,
  resource,
  fecha,
  horaInicio,
  onConfirm,
}: BookingSummaryProps) {
  const { user } = useUser();
  const [showAuth, setShowAuth] = useState(false);

  const horaFin = calculateEndTime(horaInicio, resource.duracionMin);

  const handleConfirmClick = () => {
    if (!user) {
      setShowAuth(true);
      return;
    }
    onConfirm();
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Confirmar reserva</h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Local</span>
            <span className="text-gray-900 font-medium">{tenant.nombre}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Profesional</span>
            <span className="text-gray-900 font-medium">
              {resource.nombre} — {resource.rol}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Fecha</span>
            <span className="text-gray-900 font-medium capitalize">{formatDate(fecha)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Horario</span>
            <span className="text-gray-900 font-medium">
              {horaInicio} a {horaFin}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Direccion</span>
            <span className="text-gray-900 font-medium">{tenant.direccion}</span>
          </div>
        </div>

        {user && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Nombre</span>
              <span className="text-gray-900">{user.nombre}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Email</span>
              <span className="text-gray-900">{user.email}</span>
            </div>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Politica de cancelacion: cancelacion gratuita hasta{" "}
            {tenant.config.cancellationWindowHours} horas antes.
          </p>
        </div>

        <Button
          onClick={handleConfirmClick}
          className="w-full mt-6 bg-primary hover:bg-primary-hover text-white h-12 rounded-lg text-base"
        >
          {user ? "Confirmar reserva" : "Crear cuenta para reservar"}
        </Button>
      </div>

      <AuthModal open={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );
}
