"use client";

import { Calendar } from "@/components/ui/calendar";

interface DatePickerProps {
  availableDates: string[];
  selected: Date | undefined;
  onSelect: (date: Date | undefined) => void;
}

export function DatePicker({ availableDates, selected, onSelect }: DatePickerProps) {
  const availableSet = new Set(availableDates);
  const today = new Date();
  const maxDate = new Date(today);
  maxDate.setDate(today.getDate() + 14);

  const isDateDisabled = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0];
    return !availableSet.has(dateStr);
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Selecciona una fecha</h2>
      <Calendar
        mode="single"
        selected={selected}
        onSelect={onSelect}
        disabled={isDateDisabled}
        fromDate={new Date(today.getTime() + 86400000)}
        toDate={maxDate}
        className="rounded-xl border border-gray-200 bg-white p-3"
      />
    </div>
  );
}
