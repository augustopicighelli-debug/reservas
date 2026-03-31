export interface Tenant {
  slug: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  direccion: string;
  coordenadas: { lat: number; lng: number };
  telefono: string;
  horarios: Record<string, string | null>;
  fotos: string[];
  logo: string;
  rating: number;
  totalReviews: number;
  config: {
    autoConfirm: boolean;
    cancellationWindowHours: number;
  };
}

export interface Resource {
  id: string;
  nombre: string;
  rol: string;
  duracionMin: number;
  descripcion: string;
  foto: string;
}

export interface Review {
  id: string;
  nombre: string;
  rating: number;
  texto: string;
  fecha: string;
}

export interface Booking {
  id: string;
  tenantSlug: string;
  tenantNombre: string;
  recursoId: string;
  recursoNombre: string;
  recursoRol: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  estado: "confirmada" | "cancelada" | "completada";
  direccion: string;
}

export interface User {
  nombre: string;
  email: string;
  foto?: string;
}

export interface DayAvailability {
  recursoId: string;
  fecha: string;
  horarios: string[];
}
