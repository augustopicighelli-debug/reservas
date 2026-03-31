# Spec: Interfaz Publica de Reserva — Usuario Final

**Fecha:** 2026-03-31
**Estado:** Aprobado
**Contexto:** Interfaz frontend standalone con datos mock para la vista publica de reservas de RESERVA+ (Slotly). Se conectara al backend real cuando este disponible.

---

## 1. Alcance

Flujo completo del usuario final:
- Perfil publico del local (via link directo, Journey 6)
- Seleccion de recurso, fecha y horario
- Registro/login inline (simulado, solo visual)
- Confirmacion de reserva
- Historial de reservas ("Mis reservas")
- Cancelacion de reserva

Datos de prueba: peluqueria "Esencia Studio" (del Journey documentado).

**Fuera de alcance:** Backend, persistencia real, OAuth real, marketplace/buscador, pagos.

---

## 2. Stack Tecnico

| Componente | Tecnologia |
|------------|------------|
| Framework | Next.js 14 (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS |
| Componentes | shadcn/ui |
| Font | Inter (Google Fonts) |
| Datos | Archivos TS con mock data |
| Estado | React Context (UserContext, BookingsContext) |

---

## 3. Arquitectura de Rutas

```
/[slug]                        → Perfil publico del local
/[slug]/reservar/[recursoId]   → Flujo de reserva (fecha → horario → resumen → confirmar)
/[slug]/confirmacion            → Pantalla post-reserva
/cuenta/mis-reservas            → Historial de reservas del usuario
/cuenta/mis-reservas/[id]       → Detalle de reserva (con opcion cancelar)
```

**Layouts:**
- `app/[slug]/layout.tsx` — Header con logo del negocio + footer RESERVA+
- `app/cuenta/layout.tsx` — Header con nombre/avatar del usuario + nav simple

---

## 4. Pantallas

### 4.1 Perfil publico del local (`/[slug]`)

Estructura vertical:
1. **Hero image** — Foto principal del local a ancho completo, overlay sutil, nombre + categoria encima
2. **Barra de info** — Direccion (icono pin), horario de hoy, rating con estrellas
3. **Tabs:** Servicios | Resenas | Info
4. **Tab Servicios (default)** — Cards de cada recurso/profesional: foto circular, nombre, rol, duracion, boton "Reservar" violeta
5. **Tab Resenas** — Lista de reviews con nombre, estrellas, fecha, texto
6. **Tab Info** — Descripcion larga, mapa estatico, horarios completos, telefono

### 4.2 Flujo de reserva (`/[slug]/reservar/[recursoId]`)

Stepper en una misma pagina:

**Step 1 — Fecha:** Calendario mensual (proximos 14 dias habilitados). Dias sin disponibilidad en gris.

**Step 2 — Horario:** Al seleccionar fecha, aparecen chips pill con horarios disponibles. Slots ocupados no se muestran.

**Step 3 — Resumen:** Card con detalle completo. Si usuario no logueado → modal de auth. Si logueado → datos + telefono opcional + politica de cancelacion + boton "Confirmar reserva".

### 4.3 Modal de registro/login

Modal overlay (Dialog de shadcn) sobre el resumen:
- "Continuar con Google" (boton con icono G, simulado)
- "Registrate con email" (campos: nombre, email, contrasena)
- Toggle login/registro
- Al "completar" → cierra modal, vuelve al resumen con datos mock pre-llenados

Comportamiento: solo visual, no persiste. Al hacer click en cualquier opcion, simula el flujo y setea un usuario mock en UserContext.

### 4.4 Confirmacion (`/[slug]/confirmacion`)

- Icono check verde grande centrado
- Card con resumen de la reserva
- Botones: "Agregar a mi calendario" (genera .ics) + "Ver mis reservas"
- Boton secundario: "Compartir" (copia link del local)

### 4.5 Mis reservas (`/cuenta/mis-reservas`)

- Lista de reservas en cards, ordenadas por fecha
- Cada card: nombre del local, recurso, fecha/hora, estado (badge coloreado: Confirmada verde / Cancelada rojo / Completada gris)
- Click en card → navega al detalle

### 4.6 Detalle de reserva (`/cuenta/mis-reservas/[id]`)

- Card grande con toda la info (local, recurso, fecha, hora, direccion)
- Si confirmada y dentro de ventana de cancelacion → boton rojo "Cancelar reserva"
- Dialog de confirmacion: "Seguro que queres cancelar?"
- Politica de cancelacion visible

---

## 5. Datos Mock

### 5.1 Tenant (Esencia Studio)

```typescript
{
  slug: "esencia-studio",
  nombre: "Esencia Studio",
  categoria: "Peluqueria y estetica",
  descripcion: "Estilismo, corte, color y tratamientos capilares. Turnos sin espera.",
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
    domingo: null
  },
  fotos: ["hero.jpg", "interior.jpg", "lavado.jpg", "color-antes-despues.jpg", "equipo.jpg"],
  logo: "logo.png",
  rating: 4.8,
  totalReviews: 3,
  config: {
    autoConfirm: true,
    cancellationWindowHours: 24
  }
}
```

### 5.2 Recursos

```typescript
[
  { id: "cami", nombre: "Cami", rol: "Estilista Senior", duracionMin: 45, descripcion: "Corte y peinado", foto: "cami.jpg" },
  { id: "sofi", nombre: "Sofi", rol: "Colorista", duracionMin: 90, descripcion: "Color, mechas y tratamientos", foto: "sofi.jpg" },
  { id: "manu", nombre: "Manu", rol: "Barbero", duracionMin: 30, descripcion: "Corte masculino y barba", foto: "manu.jpg" }
]
```

### 5.3 Disponibilidad

Funcion generadora que a partir de hoy + 14 dias crea slots respetando:
- Horarios del local por dia de la semana
- Duracion del recurso
- Slots "ocupados" aleatorios con seed fijo (para consistencia entre renders)
- Domingos cerrado

Retorna: `{ recursoId: string, fecha: string, horarios: string[] }`

### 5.4 Reviews

5-6 reviews hardcodeadas con nombre, rating (4-5 estrellas), texto y fecha relativa.

### 5.5 Bookings iniciales

Array mutable con 3 reservas de ejemplo:
- 1 confirmada futura (Cami, proximo sabado 10:00)
- 1 completada pasada (Manu, semana pasada)
- 1 cancelada (Sofi, hace 3 dias)

---

## 6. Estado de la App

### UserContext

```typescript
interface User {
  nombre: string;
  email: string;
  foto?: string;
}

// null = no logueado
// Al "registrarse" en el modal → se setea usuario mock
// Persiste solo durante la sesion (refresh = deslogueado)
```

### BookingsContext

```typescript
interface Booking {
  id: string;
  tenantSlug: string;
  tenantNombre: string;
  recursoId: string;
  recursoNombre: string;
  recursoRol: string;
  fecha: string;        // YYYY-MM-DD
  horaInicio: string;   // HH:mm
  horaFin: string;      // HH:mm
  estado: "confirmada" | "cancelada" | "completada";
  direccion: string;
}

// Se inicializa con bookings mock
// Confirmar reserva → push nuevo booking
// Cancelar → actualiza estado a "cancelada"
```

---

## 7. Estilo Visual

### Paleta

| Rol | Color | Tailwind |
|-----|-------|----------|
| Primario | #7C3AED | violet-600 |
| Primario hover | #6D28D9 | violet-700 |
| Primario soft | #EDE9FE | violet-100 |
| Fondo | #FAFAFA | neutral-50 |
| Card | #FFFFFF | white |
| Texto principal | #111827 | gray-900 |
| Texto secundario | #6B7280 | gray-500 |
| Exito | #10B981 | emerald-500 |
| Cancelado | #EF4444 | red-500 |
| Borde | #E5E7EB | gray-200 |

### Tipografia

- Font: Inter (Google Fonts)
- Titulos: font-semibold tracking-tight
- Body: font-normal

### Principios

- **Fotos grandes** — Hero del perfil ocupa minimo 40vh
- **Espacio generoso** — Padding amplio, nunca apretado
- **Cards con sombra minima** — shadow-sm reposo, shadow-md hover
- **Bordes redondeados amplios** — rounded-xl cards, rounded-full avatares y chips
- **Mobile-first** — Disenado para celular, desktop es secundario
- **Transiciones suaves** — Hover states, aparicion de contenido con fade

### Componentes clave

- **Chip de horario** — Pill redondeado, borde violeta, fondo blanco. Seleccionado: fondo violet-100, borde violet-600
- **Card de recurso** — Avatar circular izquierda, info centro, boton "Reservar" derecha
- **Calendario** — shadcn Calendar con violet como color de seleccion
- **Boton CTA** — Fondo violeta solido, texto blanco, rounded-lg, full-width en mobile

---

## 8. Generacion de archivo .ics

En la pantalla de confirmacion, el boton "Agregar a mi calendario" genera un archivo .ics client-side con:
- Titulo: "Turno en [nombre local] — [recurso]"
- Fecha/hora de inicio y fin
- Ubicacion: direccion del local
- Descripcion: detalle del turno

Se genera en el navegador y se descarga sin server.

---

## 9. Estructura de archivos esperada

```
reservas/
  app/
    layout.tsx                          → Root layout (providers, font, metadata)
    page.tsx                            → Redirect a /esencia-studio (o landing minima)
    [slug]/
      layout.tsx                        → Layout perfil publico
      page.tsx                          → Perfil del local
      reservar/
        [recursoId]/
          page.tsx                      → Flujo de reserva
      confirmacion/
        page.tsx                        → Pantalla confirmacion
    cuenta/
      layout.tsx                        → Layout area usuario
      mis-reservas/
        page.tsx                        → Lista de reservas
        [id]/
          page.tsx                      → Detalle de reserva
  components/
    hero.tsx
    resource-card.tsx
    review-card.tsx
    booking-stepper.tsx
    date-picker.tsx
    time-slot-picker.tsx
    booking-summary.tsx
    auth-modal.tsx
    booking-card.tsx
    cancel-dialog.tsx
    tenant-header.tsx
    user-header.tsx
  contexts/
    user-context.tsx
    bookings-context.tsx
  data/
    tenant.ts
    resources.ts
    availability.ts
    reviews.ts
    bookings.ts
  lib/
    ics-generator.ts
    utils.ts
  public/
    images/                             → Fotos placeholder del local y recursos
```
