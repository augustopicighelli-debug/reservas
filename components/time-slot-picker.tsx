"use client";

interface TimeSlotPickerProps {
  slots: string[];
  selected: string | null;
  onSelect: (slot: string) => void;
}

export function TimeSlotPicker({ slots, selected, onSelect }: TimeSlotPickerProps) {
  if (slots.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay horarios disponibles para esta fecha.
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Selecciona un horario</h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {slots.map((slot) => (
          <button
            key={slot}
            onClick={() => onSelect(slot)}
            className={`py-3 px-4 rounded-full border text-sm font-medium transition-all ${
              selected === slot
                ? "bg-primary-soft border-primary text-primary"
                : "bg-white border-gray-200 text-gray-700 hover:border-primary hover:text-primary"
            }`}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}
