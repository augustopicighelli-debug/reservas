"use client";

import { useBookings } from "@/contexts/bookings-context";
import { BookingCard } from "@/components/booking-card";

export default function MisReservasPage() {
  const { bookings } = useBookings();

  const sorted = [...bookings].sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Mis reservas</h1>
      {sorted.length === 0 ? (
        <p className="text-gray-500 text-center py-12">No tenes reservas todavia.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {sorted.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      )}
    </main>
  );
}
