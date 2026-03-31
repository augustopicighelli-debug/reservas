import { DayAvailability } from "./types";
import { tenant } from "./tenant";
import { resources } from "./resources";

const DAYS_AHEAD = 14;

const dayNames: Record<number, string> = {
  0: "domingo",
  1: "lunes",
  2: "martes",
  3: "miercoles",
  4: "jueves",
  5: "viernes",
  6: "sabado",
};

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

function generateSlotsForDay(
  openTime: string,
  closeTime: string,
  durationMin: number
): string[] {
  const [openH, openM] = openTime.split(":").map(Number);
  const [closeH, closeM] = closeTime.split(":").map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  const slots: string[] = [];
  let current = openMinutes;
  while (current + durationMin <= closeMinutes) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    slots.push(`${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`);
    current += durationMin;
  }
  return slots;
}

export function getAvailability(
  recursoId: string,
  fecha: string
): DayAvailability {
  const date = new Date(fecha + "T12:00:00");
  const dayName = dayNames[date.getDay()];
  const horario = tenant.horarios[dayName];

  if (!horario) {
    return { recursoId, fecha, horarios: [] };
  }

  const [openTime, closeTime] = horario.split("-");
  const resource = resources.find((r) => r.id === recursoId);
  if (!resource) {
    return { recursoId, fecha, horarios: [] };
  }

  const allSlots = generateSlotsForDay(openTime, closeTime, resource.duracionMin);

  const seedNum =
    fecha.split("-").reduce((acc, part) => acc + parseInt(part), 0) +
    recursoId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const random = seededRandom(seedNum);

  const available = allSlots.filter(() => random() > 0.3);

  return { recursoId, fecha, horarios: available };
}

export function getAvailableDates(recursoId: string): string[] {
  const dates: string[] = [];
  const today = new Date();

  for (let i = 1; i <= DAYS_AHEAD; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dateStr = date.toISOString().split("T")[0];
    const availability = getAvailability(recursoId, dateStr);
    if (availability.horarios.length > 0) {
      dates.push(dateStr);
    }
  }

  return dates;
}
