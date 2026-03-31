# Interfaz Publica de Reserva — Plan de Implementacion

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir la interfaz frontend publica donde usuarios finales pueden ver el perfil de un local, reservar un turno, y gestionar sus reservas — todo con datos mock.

**Architecture:** Next.js 14 App Router con TypeScript. Datos mock en archivos TS, estado en React Context (UserContext + BookingsContext). Rutas dinamicas para slug del tenant y recurso. Sin backend.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, Inter font

**Spec:** `docs/superpowers/specs/2026-03-31-interfaz-reserva-usuario-design.md`

---

## Task 1: Scaffold del proyecto Next.js

**Files:**
- Create: `package.json`, `tsconfig.json`, `tailwind.config.ts`, `next.config.mjs`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`

- [ ] **Step 1: Crear proyecto Next.js**

```bash
cd C:/Users/APICIGHELLI/personal/reservas
npx create-next-app@14 . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm
```

Si el directorio ya tiene archivos (los docs), responder "yes" para continuar.

Expected: Proyecto creado con estructura base de Next.js 14.

- [ ] **Step 2: Instalar shadcn/ui**

```bash
npx shadcn@latest init
```

Seleccionar:
- Style: Default
- Base color: Slate
- CSS variables: yes

Expected: `components.json` creado, `lib/utils.ts` creado.

- [ ] **Step 3: Instalar componentes shadcn necesarios**

```bash
npx shadcn@latest add button card tabs dialog input avatar badge calendar
```

Expected: Componentes instalados en `components/ui/`.

- [ ] **Step 4: Configurar font Inter y paleta violeta**

Editar `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RESERVA+",
  description: "Reserva tu turno online",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-neutral-50 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
```

Editar `tailwind.config.ts` para extender el tema con la paleta violeta como primary:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#7C3AED",
          hover: "#6D28D9",
          soft: "#EDE9FE",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
```

- [ ] **Step 5: Crear pagina root con redirect**

Editar `app/page.tsx`:

```tsx
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/esencia-studio");
}
```

- [ ] **Step 6: Verificar que compila**

```bash
npm run dev
```

Abrir `http://localhost:3000` — debe redirigir a `/esencia-studio` (va a dar 404 por ahora, eso esta bien).

- [ ] **Step 7: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold Next.js 14 con Tailwind, shadcn/ui y font Inter"
```

---

## Task 2: Datos mock y tipos

**Files:**
- Create: `data/types.ts`
- Create: `data/tenant.ts`
- Create: `data/resources.ts`
- Create: `data/reviews.ts`
- Create: `data/availability.ts`
- Create: `data/bookings.ts`

- [ ] **Step 1: Definir tipos**

Crear `data/types.ts`:

```typescript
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
```

- [ ] **Step 2: Datos del tenant**

Crear `data/tenant.ts`:

```typescript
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
```

- [ ] **Step 3: Datos de recursos**

Crear `data/resources.ts`:

```typescript
import { Resource } from "./types";

export const resources: Resource[] = [
  {
    id: "cami",
    nombre: "Cami",
    rol: "Estilista Senior",
    duracionMin: 45,
    descripcion: "Corte y peinado",
    foto: "/images/cami.jpg",
  },
  {
    id: "sofi",
    nombre: "Sofi",
    rol: "Colorista",
    duracionMin: 90,
    descripcion: "Color, mechas y tratamientos",
    foto: "/images/sofi.jpg",
  },
  {
    id: "manu",
    nombre: "Manu",
    rol: "Barbero",
    duracionMin: 30,
    descripcion: "Corte masculino y barba",
    foto: "/images/manu.jpg",
  },
];

export function getResource(id: string): Resource | null {
  return resources.find((r) => r.id === id) ?? null;
}
```

- [ ] **Step 4: Datos de reviews**

Crear `data/reviews.ts`:

```typescript
import { Review } from "./types";

export const reviews: Review[] = [
  {
    id: "r1",
    nombre: "Ana",
    rating: 5,
    texto: "Cami es una genia. Me encanto el corte.",
    fecha: "Hace 5 dias",
  },
  {
    id: "r2",
    nombre: "Sofia",
    rating: 4,
    texto: "Muy buen lugar, limpio y moderno.",
    fecha: "Hace 8 dias",
  },
  {
    id: "r3",
    nombre: "Martina",
    rating: 5,
    texto: "Sofi me salvo el color. Recomiendo.",
    fecha: "Hace 12 dias",
  },
  {
    id: "r4",
    nombre: "Camila",
    rating: 5,
    texto: "El mejor lugar para cortarse el pelo en Villa Crespo.",
    fecha: "Hace 3 semanas",
  },
  {
    id: "r5",
    nombre: "Lucia",
    rating: 4,
    texto: "Manu me dejo el corte perfecto. Vuelvo seguro.",
    fecha: "Hace 1 mes",
  },
  {
    id: "r6",
    nombre: "Tomas",
    rating: 5,
    texto: "Rapidisimo y muy buen resultado. La reserva online es genial.",
    fecha: "Hace 1 mes",
  },
];
```

- [ ] **Step 5: Generador de disponibilidad**

Crear `data/availability.ts`:

```typescript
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

  // Seed basado en recursoId + fecha para consistencia
  const seedNum =
    fecha.split("-").reduce((acc, part) => acc + parseInt(part), 0) +
    recursoId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const random = seededRandom(seedNum);

  // Remover ~30% de los slots como "ocupados"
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
```

- [ ] **Step 6: Datos mock de bookings**

Crear `data/bookings.ts`:

```typescript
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
```

- [ ] **Step 7: Agregar imagenes placeholder**

Crear directorio `public/images/` y agregar imagenes placeholder. Usar archivos SVG simples generados inline:

```bash
mkdir -p public/images
```

Crear `public/images/placeholder.svg` (se usara para todas las imagenes por ahora):

```svg
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="#E5E7EB"/>
  <text x="400" y="300" font-family="Inter, sans-serif" font-size="24" fill="#6B7280" text-anchor="middle" dominant-baseline="middle">Imagen</text>
</svg>
```

Nota: En cada componente, si la imagen no existe, fallback a este placeholder.

- [ ] **Step 8: Verificar que compila**

```bash
npm run build
```

Expected: Build exitoso sin errores de tipos.

- [ ] **Step 9: Commit**

```bash
git add data/ public/images/
git commit -m "feat: agregar datos mock (tenant, recursos, reviews, disponibilidad, bookings)"
```

---

## Task 3: Contexts (UserContext y BookingsContext)

**Files:**
- Create: `contexts/user-context.tsx`
- Create: `contexts/bookings-context.tsx`
- Create: `components/providers.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Crear UserContext**

Crear `contexts/user-context.tsx`:

```tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { User } from "@/data/types";

interface UserContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (u: User) => setUser(u);
  const logout = () => setUser(null);

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
}
```

- [ ] **Step 2: Crear BookingsContext**

Crear `contexts/bookings-context.tsx`:

```tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Booking } from "@/data/types";
import { initialBookings } from "@/data/bookings";

interface BookingsContextType {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
}

const BookingsContext = createContext<BookingsContextType | undefined>(undefined);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, estado: "cancelada" as const } : b))
    );
  };

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, cancelBooking }}>
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingsContext);
  if (!context)
    throw new Error("useBookings must be used within BookingsProvider");
  return context;
}
```

- [ ] **Step 3: Crear Providers wrapper**

Crear `components/providers.tsx`:

```tsx
"use client";

import { ReactNode } from "react";
import { UserProvider } from "@/contexts/user-context";
import { BookingsProvider } from "@/contexts/bookings-context";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <UserProvider>
      <BookingsProvider>{children}</BookingsProvider>
    </UserProvider>
  );
}
```

- [ ] **Step 4: Integrar Providers en root layout**

Editar `app/layout.tsx` — wrappear `{children}` con `<Providers>`:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RESERVA+",
  description: "Reserva tu turno online",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-neutral-50 min-h-screen`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Verificar que compila**

```bash
npm run build
```

Expected: Build exitoso.

- [ ] **Step 6: Commit**

```bash
git add contexts/ components/providers.tsx app/layout.tsx
git commit -m "feat: agregar UserContext y BookingsContext con providers"
```

---

## Task 4: Perfil publico del local — Layout y Hero

**Files:**
- Create: `app/[slug]/layout.tsx`
- Create: `app/[slug]/page.tsx`
- Create: `components/hero.tsx`
- Create: `components/tenant-header.tsx`

- [ ] **Step 1: Crear layout del slug**

Crear `app/[slug]/layout.tsx`:

```tsx
import { ReactNode } from "react";
import { getTenant } from "@/data/tenant";
import { notFound } from "next/navigation";
import { TenantHeader } from "@/components/tenant-header";

export default async function SlugLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tenant = getTenant(slug);
  if (!tenant) notFound();

  return (
    <div className="min-h-screen bg-neutral-50">
      <TenantHeader tenant={tenant} />
      {children}
      <footer className="py-8 text-center text-sm text-gray-400 border-t border-gray-200">
        Powered by <span className="font-semibold text-primary">RESERVA+</span>
      </footer>
    </div>
  );
}
```

- [ ] **Step 2: Crear TenantHeader**

Crear `components/tenant-header.tsx`:

```tsx
import { Tenant } from "@/data/types";
import Link from "next/link";

export function TenantHeader({ tenant }: { tenant: Tenant }) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <Link href={`/${tenant.slug}`} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {tenant.nombre.charAt(0)}
            </span>
          </div>
          <span className="font-semibold text-gray-900">{tenant.nombre}</span>
        </Link>
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Crear Hero component**

Crear `components/hero.tsx`:

```tsx
import { Tenant } from "@/data/types";

export function Hero({ tenant }: { tenant: Tenant }) {
  return (
    <div className="relative w-full h-[40vh] min-h-[280px] bg-gray-200 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${tenant.fotos[0]})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 max-w-4xl mx-auto">
        <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm mb-2">
          {tenant.categoria}
        </span>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
          {tenant.nombre}
        </h1>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Crear pagina del perfil (estructura basica)**

Crear `app/[slug]/page.tsx`:

```tsx
import { getTenant } from "@/data/tenant";
import { notFound } from "next/navigation";
import { Hero } from "@/components/hero";

export default async function TenantPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tenant = getTenant(slug);
  if (!tenant) notFound();

  return (
    <main>
      <Hero tenant={tenant} />
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Info bar y tabs se agregan en Task 5 */}
        <p className="text-gray-500">Perfil del local — contenido en construccion</p>
      </div>
    </main>
  );
}
```

- [ ] **Step 5: Verificar en el navegador**

```bash
npm run dev
```

Abrir `http://localhost:3000` — debe redirigir a `/esencia-studio` y mostrar el hero con gradient + nombre del local. La imagen de fondo va a ser un placeholder gris (la URL no existe aun), pero el overlay y el texto deben verse.

- [ ] **Step 6: Commit**

```bash
git add app/[slug]/ components/hero.tsx components/tenant-header.tsx
git commit -m "feat: layout y hero del perfil publico del local"
```

---

## Task 5: Perfil publico — Info bar, Tabs y contenido

**Files:**
- Modify: `app/[slug]/page.tsx`
- Create: `components/info-bar.tsx`
- Create: `components/resource-card.tsx`
- Create: `components/review-card.tsx`
- Create: `components/tenant-tabs.tsx`

- [ ] **Step 1: Crear InfoBar**

Crear `components/info-bar.tsx`:

```tsx
import { Tenant } from "@/data/types";

const dayNames: Record<number, string> = {
  0: "domingo",
  1: "lunes",
  2: "martes",
  3: "miercoles",
  4: "jueves",
  5: "viernes",
  6: "sabado",
};

function getTodaySchedule(tenant: Tenant): string {
  const today = dayNames[new Date().getDay()];
  const schedule = tenant.horarios[today];
  return schedule ?? "Cerrado";
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${
            star <= Math.round(rating) ? "text-yellow-400" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm text-gray-500 ml-1">{rating}</span>
    </div>
  );
}

export function InfoBar({ tenant }: { tenant: Tenant }) {
  return (
    <div className="flex flex-wrap items-center gap-4 py-4 text-sm text-gray-600">
      <div className="flex items-center gap-1">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>{tenant.direccion}</span>
      </div>
      <div className="flex items-center gap-1">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Hoy: {getTodaySchedule(tenant)}</span>
      </div>
      <StarRating rating={tenant.rating} />
      <span className="text-gray-400">({tenant.totalReviews} resenas)</span>
    </div>
  );
}
```

- [ ] **Step 2: Crear ResourceCard**

Crear `components/resource-card.tsx`:

```tsx
import Link from "next/link";
import { Resource } from "@/data/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function ResourceCard({
  resource,
  tenantSlug,
}: {
  resource: Resource;
  tenantSlug: string;
}) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      <Avatar className="w-14 h-14">
        <AvatarImage src={resource.foto} alt={resource.nombre} />
        <AvatarFallback className="bg-primary-soft text-primary font-semibold">
          {resource.nombre.charAt(0)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900">{resource.nombre}</h3>
        <p className="text-sm text-gray-500">{resource.rol}</p>
        <p className="text-sm text-gray-400">
          {resource.duracionMin} min — {resource.descripcion}
        </p>
      </div>
      <Link href={`/${tenantSlug}/reservar/${resource.id}`}>
        <Button className="bg-primary hover:bg-primary-hover text-white rounded-lg">
          Reservar
        </Button>
      </Link>
    </div>
  );
}
```

- [ ] **Step 3: Crear ReviewCard**

Crear `components/review-card.tsx`:

```tsx
import { Review } from "@/data/types";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="p-4 bg-white rounded-xl border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-gray-900">{review.nombre}</span>
        <span className="text-xs text-gray-400">{review.fecha}</span>
      </div>
      <div className="flex gap-0.5 mb-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${
              star <= review.rating ? "text-yellow-400" : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-sm text-gray-600">{review.texto}</p>
    </div>
  );
}
```

- [ ] **Step 4: Crear TenantTabs (componente client)**

Crear `components/tenant-tabs.tsx`:

```tsx
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResourceCard } from "@/components/resource-card";
import { ReviewCard } from "@/components/review-card";
import { Resource, Review, Tenant } from "@/data/types";

export function TenantTabs({
  tenant,
  resources,
  reviews,
}: {
  tenant: Tenant;
  resources: Resource[];
  reviews: Review[];
}) {
  const daysOrder = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];

  return (
    <Tabs defaultValue="servicios" className="w-full">
      <TabsList className="w-full justify-start bg-transparent border-b border-gray-200 rounded-none p-0 h-auto">
        <TabsTrigger
          value="servicios"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-4 py-3"
        >
          Servicios
        </TabsTrigger>
        <TabsTrigger
          value="resenas"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-4 py-3"
        >
          Resenas
        </TabsTrigger>
        <TabsTrigger
          value="info"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-4 py-3"
        >
          Info
        </TabsTrigger>
      </TabsList>

      <TabsContent value="servicios" className="mt-6">
        <div className="flex flex-col gap-3">
          {resources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              tenantSlug={tenant.slug}
            />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="resenas" className="mt-6">
        <div className="flex flex-col gap-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="info" className="mt-6">
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Sobre nosotros</h3>
            <p className="text-gray-600">{tenant.descripcion}</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Horarios</h3>
            <div className="space-y-1">
              {daysOrder.map((day) => (
                <div key={day} className="flex justify-between text-sm">
                  <span className="text-gray-600 capitalize">{day}</span>
                  <span className="text-gray-900">
                    {tenant.horarios[day] ?? "Cerrado"}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Contacto</h3>
            <p className="text-sm text-gray-600">{tenant.telefono}</p>
            <p className="text-sm text-gray-600">{tenant.direccion}</p>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
```

- [ ] **Step 5: Actualizar pagina del perfil**

Editar `app/[slug]/page.tsx`:

```tsx
import { getTenant } from "@/data/tenant";
import { resources } from "@/data/resources";
import { reviews } from "@/data/reviews";
import { notFound } from "next/navigation";
import { Hero } from "@/components/hero";
import { InfoBar } from "@/components/info-bar";
import { TenantTabs } from "@/components/tenant-tabs";

export default async function TenantPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tenant = getTenant(slug);
  if (!tenant) notFound();

  return (
    <main>
      <Hero tenant={tenant} />
      <div className="max-w-4xl mx-auto px-4 py-6">
        <InfoBar tenant={tenant} />
        <TenantTabs tenant={tenant} resources={resources} reviews={reviews} />
      </div>
    </main>
  );
}
```

- [ ] **Step 6: Verificar en el navegador**

```bash
npm run dev
```

Abrir `http://localhost:3000/esencia-studio`. Verificar:
- Hero con gradient y nombre
- Info bar con direccion, horario de hoy, rating
- Tab "Servicios" con 3 cards (Cami, Sofi, Manu) con boton "Reservar"
- Tab "Resenas" con 6 reviews
- Tab "Info" con descripcion, horarios, contacto

- [ ] **Step 7: Commit**

```bash
git add app/[slug]/page.tsx components/info-bar.tsx components/resource-card.tsx components/review-card.tsx components/tenant-tabs.tsx
git commit -m "feat: perfil publico completo con info bar, tabs de servicios, resenas e info"
```

---

## Task 6: Flujo de reserva — Stepper con fecha y horario

**Files:**
- Create: `app/[slug]/reservar/[recursoId]/page.tsx`
- Create: `components/booking-stepper.tsx`
- Create: `components/date-picker.tsx`
- Create: `components/time-slot-picker.tsx`

- [ ] **Step 1: Crear DatePicker**

Crear `components/date-picker.tsx`:

```tsx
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
        classNames={{
          day_selected: "bg-primary text-white hover:bg-primary-hover",
          day_today: "bg-primary-soft text-primary",
        }}
      />
    </div>
  );
}
```

- [ ] **Step 2: Crear TimeSlotPicker**

Crear `components/time-slot-picker.tsx`:

```tsx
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
```

- [ ] **Step 3: Crear BookingStepper**

Crear `components/booking-stepper.tsx`:

```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Resource, Tenant } from "@/data/types";
import { getAvailability, getAvailableDates } from "@/data/availability";
import { useUser } from "@/contexts/user-context";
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
  const { user } = useUser();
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

    router.push(`/${tenant.slug}/confirmacion?recurso=${resource.nombre}&fecha=${selectedDateStr}&hora=${selectedTime}&horaFin=${horaFin}`);
  };

  // Stepper indicator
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
```

- [ ] **Step 4: Crear pagina de reserva**

Crear `app/[slug]/reservar/[recursoId]/page.tsx`:

```tsx
import { getTenant } from "@/data/tenant";
import { getResource } from "@/data/resources";
import { notFound } from "next/navigation";
import { BookingStepper } from "@/components/booking-stepper";

export default async function ReservarPage({
  params,
}: {
  params: Promise<{ slug: string; recursoId: string }>;
}) {
  const { slug, recursoId } = await params;
  const tenant = getTenant(slug);
  const resource = getResource(recursoId);

  if (!tenant || !resource) notFound();

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <BookingStepper resource={resource} tenant={tenant} />
    </main>
  );
}
```

Nota: BookingSummary se crea en Task 7. Por ahora este paso va a tener un error de import — se resuelve en el siguiente task.

- [ ] **Step 5: Commit**

```bash
git add app/[slug]/reservar/ components/booking-stepper.tsx components/date-picker.tsx components/time-slot-picker.tsx
git commit -m "feat: flujo de reserva con stepper, calendario y selector de horarios"
```

---

## Task 7: Resumen de reserva y modal de auth

**Files:**
- Create: `components/booking-summary.tsx`
- Create: `components/auth-modal.tsx`

- [ ] **Step 1: Crear AuthModal**

Crear `components/auth-modal.tsx`:

```tsx
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@/contexts/user-context";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const { login } = useUser();
  const [mode, setMode] = useState<"options" | "register" | "login">("options");

  const handleGoogleLogin = () => {
    login({
      nombre: "Lucia Gomez",
      email: "lucia.design@gmail.com",
    });
    onClose();
  };

  const handleEmailSubmit = () => {
    login({
      nombre: "Lucia Gomez",
      email: "lucia.design@gmail.com",
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {mode === "options" && "Crea tu cuenta para reservar"}
            {mode === "register" && "Registrate con email"}
            {mode === "login" && "Inicia sesion"}
          </DialogTitle>
        </DialogHeader>

        {mode === "options" && (
          <div className="space-y-3 pt-2">
            <Button
              onClick={handleGoogleLogin}
              variant="outline"
              className="w-full justify-center gap-2 h-12"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continuar con Google
            </Button>
            <Button
              onClick={() => setMode("register")}
              variant="outline"
              className="w-full justify-center h-12"
            >
              Registrate con email
            </Button>
            <p className="text-center text-sm text-gray-500">
              Ya tenes cuenta?{" "}
              <button onClick={() => setMode("login")} className="text-primary font-medium">
                Inicia sesion
              </button>
            </p>
          </div>
        )}

        {mode === "register" && (
          <div className="space-y-3 pt-2">
            <Input placeholder="Nombre completo" />
            <Input placeholder="Email" type="email" />
            <Input placeholder="Contrasena" type="password" />
            <Button
              onClick={handleEmailSubmit}
              className="w-full bg-primary hover:bg-primary-hover text-white h-12"
            >
              Crear cuenta
            </Button>
            <p className="text-center text-sm text-gray-500">
              Ya tenes cuenta?{" "}
              <button onClick={() => setMode("login")} className="text-primary font-medium">
                Inicia sesion
              </button>
            </p>
          </div>
        )}

        {mode === "login" && (
          <div className="space-y-3 pt-2">
            <Input placeholder="Email" type="email" />
            <Input placeholder="Contrasena" type="password" />
            <Button
              onClick={handleEmailSubmit}
              className="w-full bg-primary hover:bg-primary-hover text-white h-12"
            >
              Iniciar sesion
            </Button>
            <p className="text-center text-sm text-gray-500">
              No tenes cuenta?{" "}
              <button onClick={() => setMode("register")} className="text-primary font-medium">
                Registrate
              </button>
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
```

- [ ] **Step 2: Crear BookingSummary**

Crear `components/booking-summary.tsx`:

```tsx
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
```

- [ ] **Step 3: Verificar flujo completo en el navegador**

```bash
npm run dev
```

Navegar a `/esencia-studio` → click "Reservar" en Cami → seleccionar fecha → seleccionar horario → ver resumen → click "Crear cuenta para reservar" → modal de auth → click "Continuar con Google" → modal se cierra, resumen muestra datos del usuario → click "Confirmar reserva" → navega a pagina de confirmacion (404 por ahora — ok).

- [ ] **Step 4: Commit**

```bash
git add components/booking-summary.tsx components/auth-modal.tsx
git commit -m "feat: resumen de reserva con modal de auth simulado"
```

---

## Task 8: Pagina de confirmacion con generador .ics

**Files:**
- Create: `app/[slug]/confirmacion/page.tsx`
- Create: `lib/ics-generator.ts`

- [ ] **Step 1: Crear generador .ics**

Crear `lib/ics-generator.ts`:

```typescript
export function generateICS({
  title,
  startDate,
  startTime,
  endTime,
  location,
  description,
}: {
  title: string;
  startDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  location: string;
  description: string;
}): string {
  const formatDateTime = (date: string, time: string) => {
    const [y, m, d] = date.split("-");
    const [h, min] = time.split(":");
    return `${y}${m}${d}T${h}${min}00`;
  };

  const dtStart = formatDateTime(startDate, startTime);
  const dtEnd = formatDateTime(startDate, endTime);
  const now = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RESERVA+//Booking//ES",
    "BEGIN:VEVENT",
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `DTSTAMP:${now}`,
    `UID:${Date.now()}@reservaplus`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadICS(icsContent: string, filename: string) {
  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
```

- [ ] **Step 2: Crear pagina de confirmacion**

Crear `app/[slug]/confirmacion/page.tsx`:

```tsx
"use client";

import { useSearchParams } from "next/navigation";
import { useParams } from "next/navigation";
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
      {/* Check icon */}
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

      {/* Booking details card */}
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

      {/* Actions */}
      <div className="space-y-3">
        <Button
          onClick={handleAddToCalendar}
          className="w-full bg-primary hover:bg-primary-hover text-white h-12 rounded-lg"
        >
          Agregar a mi calendario
        </Button>
        <Link href="/cuenta/mis-reservas" className="block">
          <Button
            variant="outline"
            className="w-full h-12 rounded-lg"
          >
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
```

- [ ] **Step 3: Verificar flujo completo hasta confirmacion**

Navegar al flujo completo: perfil → reservar → seleccionar todo → confirmar → ver pantalla de confirmacion con check verde, detalle y botones.

- [ ] **Step 4: Commit**

```bash
git add lib/ics-generator.ts app/[slug]/confirmacion/
git commit -m "feat: pagina de confirmacion con generador de archivo .ics"
```

---

## Task 9: Mis reservas y detalle con cancelacion

**Files:**
- Create: `app/cuenta/layout.tsx`
- Create: `app/cuenta/mis-reservas/page.tsx`
- Create: `app/cuenta/mis-reservas/[id]/page.tsx`
- Create: `components/booking-card.tsx`
- Create: `components/cancel-dialog.tsx`
- Create: `components/user-header.tsx`

- [ ] **Step 1: Crear UserHeader**

Crear `components/user-header.tsx`:

```tsx
"use client";

import Link from "next/link";
import { useUser } from "@/contexts/user-context";

export function UserHeader() {
  const { user } = useUser();

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">R</span>
          </div>
          <span className="font-semibold text-gray-900">RESERVA+</span>
        </Link>
        {user && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-soft flex items-center justify-center">
              <span className="text-primary text-sm font-semibold">
                {user.nombre.charAt(0)}
              </span>
            </div>
            <span className="text-sm text-gray-700">{user.nombre}</span>
          </div>
        )}
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Crear layout de cuenta**

Crear `app/cuenta/layout.tsx`:

```tsx
import { ReactNode } from "react";
import { UserHeader } from "@/components/user-header";

export default function CuentaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <UserHeader />
      {children}
    </div>
  );
}
```

- [ ] **Step 3: Crear BookingCard**

Crear `components/booking-card.tsx`:

```tsx
import Link from "next/link";
import { Booking } from "@/data/types";
import { Badge } from "@/components/ui/badge";

const estadoConfig = {
  confirmada: { label: "Confirmada", className: "bg-emerald-100 text-emerald-700" },
  cancelada: { label: "Cancelada", className: "bg-red-100 text-red-700" },
  completada: { label: "Completada", className: "bg-gray-100 text-gray-700" },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("es-AR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function BookingCard({ booking }: { booking: Booking }) {
  const config = estadoConfig[booking.estado];

  return (
    <Link href={`/cuenta/mis-reservas/${booking.id}`}>
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-12 h-12 rounded-full bg-primary-soft flex items-center justify-center flex-shrink-0">
          <span className="text-primary font-semibold">
            {booking.recursoNombre.charAt(0)}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900">{booking.tenantNombre}</h3>
          <p className="text-sm text-gray-500">
            {booking.recursoNombre} — {booking.recursoRol}
          </p>
          <p className="text-sm text-gray-400">
            {formatDate(booking.fecha)} · {booking.horaInicio} - {booking.horaFin}
          </p>
        </div>
        <Badge className={config.className}>{config.label}</Badge>
      </div>
    </Link>
  );
}
```

- [ ] **Step 4: Crear pagina de mis reservas**

Crear `app/cuenta/mis-reservas/page.tsx`:

```tsx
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
```

- [ ] **Step 5: Crear CancelDialog**

Crear `components/cancel-dialog.tsx`:

```tsx
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface CancelDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function CancelDialog({ open, onClose, onConfirm }: CancelDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Cancelar reserva</DialogTitle>
          <DialogDescription>
            Seguro que queres cancelar esta reserva? Esta accion no se puede deshacer.
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-3 pt-4">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Volver
          </Button>
          <Button
            onClick={onConfirm}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white"
          >
            Cancelar reserva
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

- [ ] **Step 6: Crear pagina de detalle de reserva**

Crear `app/cuenta/mis-reservas/[id]/page.tsx`:

```tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useBookings } from "@/contexts/bookings-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CancelDialog } from "@/components/cancel-dialog";
import Link from "next/link";

const estadoConfig = {
  confirmada: { label: "Confirmada", className: "bg-emerald-100 text-emerald-700" },
  cancelada: { label: "Cancelada", className: "bg-red-100 text-red-700" },
  completada: { label: "Completada", className: "bg-gray-100 text-gray-700" },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("es-AR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function canCancel(fecha: string, horaInicio: string, windowHours: number): boolean {
  const [h, m] = horaInicio.split(":").map(Number);
  const bookingDate = new Date(fecha + "T12:00:00");
  bookingDate.setHours(h, m, 0, 0);
  const now = new Date();
  const diffHours = (bookingDate.getTime() - now.getTime()) / (1000 * 60 * 60);
  return diffHours > windowHours;
}

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { bookings, cancelBooking } = useBookings();
  const [showCancel, setShowCancel] = useState(false);

  const booking = bookings.find((b) => b.id === params.id);

  if (!booking) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500">Reserva no encontrada.</p>
        <Link href="/cuenta/mis-reservas" className="text-primary font-medium mt-4 inline-block">
          Volver a mis reservas
        </Link>
      </main>
    );
  }

  const config = estadoConfig[booking.estado];
  const cancellable =
    booking.estado === "confirmada" && canCancel(booking.fecha, booking.horaInicio, 24);

  const handleCancel = () => {
    cancelBooking(booking.id);
    setShowCancel(false);
    router.push("/cuenta/mis-reservas");
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <Link
        href="/cuenta/mis-reservas"
        className="text-sm text-gray-500 hover:text-gray-700 mb-6 inline-flex items-center gap-1"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Mis reservas
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mt-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold text-gray-900">Detalle de reserva</h1>
          <Badge className={config.className}>{config.label}</Badge>
        </div>

        <div className="space-y-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Local</span>
            <span className="text-gray-900 font-medium">{booking.tenantNombre}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Profesional</span>
            <span className="text-gray-900 font-medium">
              {booking.recursoNombre} — {booking.recursoRol}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Fecha</span>
            <span className="text-gray-900 font-medium capitalize">
              {formatDate(booking.fecha)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Horario</span>
            <span className="text-gray-900 font-medium">
              {booking.horaInicio} a {booking.horaFin}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Direccion</span>
            <span className="text-gray-900 font-medium">{booking.direccion}</span>
          </div>
        </div>

        {cancellable && (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400 mb-4">
              Politica de cancelacion: cancelacion gratuita hasta 24 horas antes.
            </p>
            <Button
              onClick={() => setShowCancel(true)}
              variant="outline"
              className="w-full border-red-300 text-red-500 hover:bg-red-50 h-12 rounded-lg"
            >
              Cancelar reserva
            </Button>
          </div>
        )}
      </div>

      <CancelDialog
        open={showCancel}
        onClose={() => setShowCancel(false)}
        onConfirm={handleCancel}
      />
    </main>
  );
}
```

- [ ] **Step 7: Verificar en el navegador**

Navegar a `/cuenta/mis-reservas` — debe mostrar 3 reservas mock (confirmada, completada, cancelada). Click en la confirmada → ver detalle con boton "Cancelar reserva". Click cancelar → dialog de confirmacion → confirmar → vuelve a la lista con la reserva cancelada.

- [ ] **Step 8: Commit**

```bash
git add app/cuenta/ components/booking-card.tsx components/cancel-dialog.tsx components/user-header.tsx
git commit -m "feat: mis reservas con lista, detalle y cancelacion"
```

---

## Task 10: Polish final y verificacion

**Files:**
- Modify: `app/globals.css` (si necesita ajustes para shadcn)
- Review de todos los archivos

- [ ] **Step 1: Verificar flujo completo end-to-end**

Ejecutar la app y recorrer todos los flujos:

```bash
npm run dev
```

1. `/` → redirige a `/esencia-studio`
2. `/esencia-studio` → hero, info bar, tabs (servicios/resenas/info)
3. Click "Reservar" en Cami → `/esencia-studio/reservar/cami`
4. Seleccionar fecha → aparecen horarios
5. Seleccionar horario → aparece resumen
6. Click "Crear cuenta para reservar" → modal auth
7. Click "Continuar con Google" → modal se cierra, datos en resumen
8. Click "Confirmar reserva" → `/esencia-studio/confirmacion`
9. Click "Agregar a mi calendario" → descarga .ics
10. Click "Ver mis reservas" → `/cuenta/mis-reservas` (4 reservas: 3 mock + 1 recien creada)
11. Click en reserva confirmada → detalle con boton cancelar
12. Cancelar → dialog → confirmar → vuelve a lista con estado "Cancelada"

- [ ] **Step 2: Verificar build de produccion**

```bash
npm run build
```

Expected: Build exitoso sin errores.

- [ ] **Step 3: Commit final**

```bash
git add -A
git commit -m "feat: interfaz publica de reservas completa con flujo end-to-end"
```
