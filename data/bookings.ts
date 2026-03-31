import { Booking } from "./types";

function getNextSaturday(): string {
  const today = new Date();
  const daysUntilSat = (6 - today.getDay() + 7) % 7 || 7;
  const saturday = new Date(today);
  saturday.setDate(today.getDate() + daysUntilSat);
  return saturday.toISOString().split("T")[0];
}

function getLastWeekDay(): string {
  const today = new Date();
  today.setDate(today.getDate() - 7);
  return today.toISOString().split("T")[0];
}

function getThreeDaysAgo(): string {
  const today = new Date();
  today.setDate(today.getDate() - 3);
  return today.toISOString().split("T")[0];
}

export const initialBookings: Booking[] = [
  {
    id: "b1",
    tenantSlug: "esencia-studio",
    tenantNombre: "Esencia Studio",
    recursoId: "cami",
    recursoNombre: "Cami",
    recursoRol: "Estilista Senior",
    fecha: getNextSaturday(),
    horaInicio: "10:00",
    horaFin: "10:45",
    estado: "confirmada",
    direccion: "Acevedo 550, Villa Crespo, CABA",
  },
  {
    id: "b2",
    tenantSlug: "esencia-studio",
    tenantNombre: "Esencia Studio",
    recursoId: "manu",
    recursoNombre: "Manu",
    recursoRol: "Barbero",
    fecha: getLastWeekDay(),
    horaInicio: "14:00",
    horaFin: "14:30",
    estado: "completada",
    direccion: "Acevedo 550, Villa Crespo, CABA",
  },
  {
    id: "b3",
    tenantSlug: "esencia-studio",
    tenantNombre: "Esencia Studio",
    recursoId: "sofi",
    recursoNombre: "Sofi",
    recursoRol: "Colorista",
    fecha: getThreeDaysAgo(),
    horaInicio: "11:00",
    horaFin: "12:30",
    estado: "cancelada",
    direccion: "Acevedo 550, Villa Crespo, CABA",
  },
];
