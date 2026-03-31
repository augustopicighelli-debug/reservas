import { Tenant } from "./types";

export const tenant: Tenant = {
  slug: "esencia-studio",
  nombre: "Esencia Studio",
  categoria: "Peluqueria y estetica",
  descripcion:
    "Estilismo, corte, color y tratamientos capilares en Villa Crespo. Nuestro equipo de profesionales te espera en un espacio moderno y relajado. Turnos sin espera, reserva online las 24hs.",
  direccion: "Acevedo 550, Villa Crespo, CABA",
  coordenadas: { lat: -34.5985, lng: -58.4365 },
  telefono: "+54 11 5555-1234",
  horarios: {
    lunes: "09:00-19:00",
    martes: "09:00-19:00",
    miercoles: "09:00-19:00",
    jueves: "09:00-21:00",
    viernes: "09:00-21:00",
    sabado: "09:00-16:00",
    domingo: null,
  },
  fotos: [
    "/images/hero.jpg",
    "/images/interior.jpg",
    "/images/lavado.jpg",
    "/images/color-antes-despues.jpg",
    "/images/equipo.jpg",
  ],
  logo: "/images/logo.png",
  rating: 4.8,
  totalReviews: 6,
  config: {
    autoConfirm: true,
    cancellationWindowHours: 24,
  },
};

export function getTenant(slug: string): Tenant | null {
  if (slug === tenant.slug) return tenant;
  return null;
}
