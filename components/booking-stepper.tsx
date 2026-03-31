"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Resource, Tenant } from "@/data/types";
import { getAvailability, getAvailableDates } from "@/data/availability";
import { useBookings } from "@/contexts/bookings-context";
import { DatePicker } from "@/components/date-picker";
import { TimeSlotPicker } from "@/components/time-slot-picker";
import { BookingSummary } from "@/components/booking-summary";

export function BookingStepper({
  resource,
  tenant,
}: {
  resource: Resource;
  tenant: Tenant;
}) {
  const router = useRouter();
  const { addBooking } = useBookings();

  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const availableDates = getAvailableDates(resource.id);

  const selectedDateStr = selectedDate?.toISOString().split("T")[0] ?? "";
  const availability = selectedDateStr
    ? getAvailability(resource.id, selectedDateStr)
    : null;

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime(null);
    setShowSummary(false);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setShowSummary(true);
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;

    const [h, m] = selectedTime.split(":").map(Number);
    const endMinutes = h * 60 + m + resource.duracionMin;
    const endH = Math.floor(endMinutes / 60);
    const endM = endMinutes % 60;
    const horaFin = `${endH.toString().padStart(2, "0")}:${endM.toString().padStart(2, "0")}`;

    addBooking({
      id: `b-${Date.now()}`,
      tenantSlug: tenant.slug,
      tenantNombre: tenant.nombre,
      recursoId: resource.id,
      recursoNombre: resource.nombre,
      recursoRol: resource.rol,
      fecha: selectedDateStr,
      horaInicio: selectedTime,
      horaFin,
      estado: "confirmada",
      direccion: tenant.direccion,
    });

    router.push(
      `/${tenant.slug}/confirmacion?recurso=${resource.nombre}&fecha=${selectedDateStr}&hora=${selectedTime}&horaFin=${horaFin}`
    );
  };

  const currentStep = showSummary ? 3 : selectedDate ? 2 : 1;

  return (
    <div className="max-w-lg mx-auto">
      {/* Stepper indicator */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center gap-2 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step <= currentStep
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {step}
            </div>
            <span className="text-sm text-gray-500 hidden sm:inline">
              {step === 1 ? "Fecha" : step === 2 ? "Horario" : "Confirmar"}
            </span>
            {step < 3 && <div className="flex-1 h-px bg-gray-200" />}
          </div>
        ))}
      </div>

      {/* Resource info */}
      <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 mb-6">
        <div className="w-12 h-12 rounded-full bg-primary-soft flex items-center justify-center">
          <span className="text-primary font-semibold">{resource.nombre.charAt(0)}</span>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{resource.nombre}</h3>
          <p className="text-sm text-gray-500">
            {resource.rol} — {resource.duracionMin} min
          </p>
        </div>
      </div>

      {/* Step 1: Date */}
      <DatePicker
        availableDates={availableDates}
        selected={selectedDate}
        onSelect={handleDateSelect}
      />

      {/* Step 2: Time (visible after date selected) */}
      {selectedDate && availability && (
        <div className="mt-6">
          <TimeSlotPicker
            slots={availability.horarios}
            selected={selectedTime}
            onSelect={handleTimeSelect}
          />
        </div>
      )}

      {/* Step 3: Summary (visible after time selected) */}
      {showSummary && selectedTime && (
        <div className="mt-6">
          <BookingSummary
            tenant={tenant}
            resource={resource}
            fecha={selectedDateStr}
            horaInicio={selectedTime}
            onConfirm={handleConfirm}
          />
        </div>
      )}
    </div>
  );
}
