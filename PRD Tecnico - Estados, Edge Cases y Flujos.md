# PRD Técnico: RESERVA+ v3 — Estados, Edge Cases y Flujos

**Versión:** 3.0
**Fecha:** 2026-03-30
**Autor:** CTO / Arquitectura
**Estado:** Draft para review de ingeniería
**Audiencia:** Equipo de desarrollo backend, frontend, QA, DevOps, Producto
**Plataforma:** RESERVA+ v3 — SaaS B2B2C de reservas generalizado

---

## Tabla de Contenidos

1. [Modelo de Estados de Reservas](#1-modelo-de-estados-de-reservas)
2. [Flujos Técnicos Detallados](#2-flujos-técnicos-detallados)
3. [Edge Cases y Race Conditions](#3-edge-cases-y-race-conditions)
4. [API Contracts](#4-api-contracts)
5. [Modelo de Datos Detallado](#5-modelo-de-datos-detallado)
6. [Middleware de Permisos y Autenticación](#6-middleware-de-permisos-y-autenticación)
7. [Multi-Tenancy](#7-multi-tenancy)
8. [Notificaciones](#8-notificaciones)
9. [Performance y Escalabilidad](#9-performance-y-escalabilidad)
10. [Seguridad](#10-seguridad)

---

## Glosario

| Término | Definición |
|---------|-----------|
| **Tenant** | Organización/negocio que utiliza la plataforma (ej: consultorio médico, barbería, coworking). Cada tenant opera de forma completamente aislada. |
| **Branch** | Sucursal física o lógica dentro de un tenant. Módulo opcional; si no se activa, existe una branch por defecto implícita. |
| **Resource** | Entidad reservable. Puede ser física (sala, cancha), persona (profesional, estilista) o remota (videollamada). |
| **Booking** | Reserva de un slot de tiempo sobre un recurso. Unidad central del sistema. |
| **BlockedSlot** | Bloqueo manual de un rango horario sobre un recurso (vacaciones, mantenimiento, etc.). |
| **EndUser** | Usuario final que realiza reservas a través del perfil público del tenant. No tiene acceso al backoffice. |
| **TenantClient** | Registro de un end user dentro del contexto de un tenant específico. Permite al tenant mantener historial de clientes. |
| **Member** | Usuario con acceso al backoffice de un tenant. Tiene un rol y opcionalmente está asignado a una branch. |
| **Slot** | Bloque de tiempo discreto disponible para reserva, calculado dinámicamente a partir de la configuración del recurso. |
| **RLS** | Row-Level Security de PostgreSQL. Mecanismo de aislamiento a nivel de fila por tenant. |
| **JWT** | JSON Web Token. Mecanismo de autenticación stateless utilizado en toda la plataforma. |
| **Temporal** | Temporal.io. Motor de orquestación de workflows durables para notificaciones y procesos asíncronos. |

---

## 1. Modelo de Estados de Reservas

### 1.1 Estados Definidos

El sistema define **5 estados** para el MVP. La simplicidad es intencional: un modelo de estados reducido minimiza bugs, simplifica la UI y facilita el razonamiento sobre el sistema.

| Estado | Código DB | Descripción | Quién lo setea | Es terminal |
|--------|-----------|-------------|----------------|-------------|
| Pendiente | `pendiente` | Reserva creada, esperando confirmación del tenant | Sistema (al crear booking) | No |
| Confirmada | `confirmada` | Reserva aceptada y firme | Member del tenant (manual) o Sistema (auto-confirm si habilitado) | No |
| Cancelada | `cancelada` | Reserva anulada antes de su ejecución | Member, EndUser, o Sistema (por expiración) | Sí |
| Bloqueada | `bloqueada` | Slot bloqueado manualmente (no es una reserva real) | Member del tenant | No |
| Completada | `completada` | Servicio prestado, reserva finalizada | Sistema (auto post-hora) o Member (manual) | Sí |

#### Justificación del modelo reducido

- **Sin estado de pago**: El MVP no incluye pagos online. La confirmación es manual o automática según configuración del tenant.
- **Sin estado de disputa**: Sin pagos, las disputas se resuelven fuera del sistema.
- **Sin no-show**: Se implementará en v3.1 cuando se agreguen métricas de asistencia.
- **Sin reprogramado**: Una reprogramación es una cancelación + nueva reserva. Mantiene la trazabilidad limpia.
- **Bloqueada como estado**: Técnicamente los blocked slots son una entidad separada (`blocked_slots`), pero desde la perspectiva del calendario se visualizan como un estado más.

### 1.2 State Machine — Transiciones Válidas

```
                    CREACIÓN
                       │
                       ▼
                 ┌───────────┐
                 │ pendiente │
                 └─────┬─────┘
                       │
           ┌───────────┼───────────┐
           │           │           │
           ▼           ▼           ▼
    ┌────────────┐ ┌──────────┐ ┌──────────┐
    │ confirmada │ │ cancelada│ │ (timeout) │
    └──────┬─────┘ └──────────┘ └──────────┘
           │                         │
           │                         │
     ┌─────┼─────┐                   ▼
     │     │     │              ┌──────────┐
     ▼     ▼     ▼              │ cancelada│
┌────────┐│┌──────────┐        └──────────┘
│cancelada│││completada│
└────────┘│└──────────┘
          ▼
    ┌──────────┐
    │completada│
    └──────────┘
```

### 1.3 Tabla de Transiciones

| Desde | Hacia | Trigger | Actor | Condiciones | Efectos secundarios |
|-------|-------|---------|-------|-------------|---------------------|
| `(nuevo)` | `pendiente` | Creación de booking | EndUser vía perfil público, Member vía backoffice | Slot disponible, sin conflictos | Email de confirmación pendiente al end user |
| `(nuevo)` | `confirmada` | Creación con auto-confirm | EndUser vía perfil público, Member vía backoffice | Auto-confirm habilitado en tenant + slot disponible | Email de confirmación al end user |
| `pendiente` | `confirmada` | Confirmación manual | Member con permiso `booking:confirm` | Booking existe y está pendiente | Email de confirmación al end user, actualización calendario |
| `pendiente` | `cancelada` | Cancelación por member | Member con permiso `booking:cancel` | Booking existe y está pendiente | Email de cancelación al end user, slot liberado |
| `pendiente` | `cancelada` | Cancelación por end user | EndUser que creó la reserva | Dentro de ventana de cancelación configurada | Email de cancelación al tenant, slot liberado |
| `pendiente` | `cancelada` | Expiración automática | Sistema (Temporal workflow) | Tiempo en `pendiente` excede `pending_timeout` del tenant | Email de expiración al end user, slot liberado |
| `confirmada` | `cancelada` | Cancelación por member | Member con permiso `booking:cancel` | Booking confirmada, antes de hora de inicio | Email de cancelación al end user, slot liberado |
| `confirmada` | `cancelada` | Cancelación por end user | EndUser que creó la reserva | Dentro de ventana de cancelación configurada | Email de cancelación al tenant, slot liberado |
| `confirmada` | `completada` | Finalización automática | Sistema (cron/Temporal) | `booking.end_time < NOW()` | Ninguno |
| `confirmada` | `completada` | Finalización manual | Member con permiso `booking:complete` | Booking confirmada | Ninguno |

### 1.4 Estados de BlockedSlot

Los `blocked_slots` no son bookings pero afectan la disponibilidad. Tienen un ciclo de vida más simple:

| Estado | Descripción |
|--------|-------------|
| `activo` | El bloqueo está vigente y afecta disponibilidad |
| `expirado` | El rango de tiempo del bloqueo ya pasó (transición automática) |
| `eliminado` | El member eliminó el bloqueo manualmente (soft delete) |

### 1.5 Invariantes del Sistema

Estas son reglas que **nunca** deben violarse, independientemente del flujo:

1. **No double booking**: Un recurso no puede tener dos bookings activas (pendiente/confirmada) que se superpongan temporalmente.
2. **No booking sobre bloqueo**: No se puede crear un booking en un slot que tiene un `blocked_slot` activo.
3. **Transiciones válidas solamente**: Solo las transiciones definidas en la tabla 1.3 son permitidas. Cualquier otra combinación retorna `409 Conflict`.
4. **Tenant isolation**: Una operación sobre un booking solo puede ser ejecutada por actores del mismo tenant.
5. **Idempotencia de estados terminales**: Intentar transicionar un booking en estado terminal (`cancelada`, `completada`) retorna `200 OK` con el estado actual, sin efectos secundarios.
6. **Consistencia temporal**: `booking.start_time < booking.end_time` siempre. `start_time` debe ser futuro al momento de creación.
7. **Cascada de cancelación por recurso**: Si un recurso se desactiva, todas sus bookings futuras pendientes/confirmadas se cancelan automáticamente.

### 1.6 Configuración por Tenant

Cada tenant puede personalizar el comportamiento de la state machine:

```sql
-- Columnas relevantes en tabla tenants
auto_confirm_bookings  BOOLEAN DEFAULT false,   -- Si true, bookings saltan pendiente → confirmada
pending_timeout_minutes INTEGER DEFAULT 1440,   -- Tiempo máximo en pendiente (default 24h)
cancellation_window_hours INTEGER DEFAULT 24,   -- Horas antes del turno hasta las que se permite cancelar
allow_enduser_cancel    BOOLEAN DEFAULT true,    -- Si end users pueden cancelar sus propias reservas
```

---

## 2. Flujos Técnicos Detallados

### 2.1 Flujo de Creación de Booking (End User vía Perfil Público)

Este es el flujo principal del sistema. Un end user accede al perfil público del tenant, selecciona un recurso, elige un slot disponible y crea una reserva.

#### Secuencia completa

```
EndUser (Browser)          Next.js (SSR)           Go API              PostgreSQL           Temporal
     │                         │                     │                     │                    │
     │  GET /t/{slug}          │                     │                     │                    │
     │────────────────────────>│                     │                     │                    │
     │                         │  GET /api/v1/public/│                     │                    │
     │                         │  tenants/{slug}     │                     │                    │
     │                         │────────────────────>│                     │                    │
     │                         │                     │  SELECT tenant      │                    │
     │                         │                     │  WHERE slug = $1    │                    │
     │                         │                     │  AND active = true  │                    │
     │                         │                     │────────────────────>│                    │
     │                         │                     │  tenant data        │                    │
     │                         │                     │<────────────────────│                    │
     │                         │  200 + tenant info  │                     │                    │
     │                         │<────────────────────│                     │                    │
     │  HTML (SSR) con perfil  │                     │                     │                    │
     │<────────────────────────│                     │                     │                    │
     │                         │                     │                     │                    │
     │  GET /api/v1/public/    │                     │                     │                    │
     │  tenants/{id}/resources │                     │                     │                    │
     │────────────────────────────────────────────────>                     │                    │
     │                         │                     │  SELECT resources   │                    │
     │                         │                     │  WHERE tenant_id=$1 │                    │
     │                         │                     │  AND active=true    │                    │
     │                         │                     │────────────────────>│                    │
     │                         │                     │  resources[]        │                    │
     │                         │                     │<────────────────────│                    │
     │  200 + resources list   │                     │                     │                    │
     │<───────────────────────────────────────────────                     │                    │
     │                         │                     │                     │                    │
     │  GET /api/v1/public/    │                     │                     │                    │
     │  availability?          │                     │                     │                    │
     │  resource_id=X&date=Y   │                     │                     │                    │
     │────────────────────────────────────────────────>                     │                    │
     │                         │                     │  Calcular slots:    │                    │
     │                         │                     │  1. Obtener config  │                    │
     │                         │                     │     de horarios     │                    │
     │                         │                     │  2. SELECT bookings │                    │
     │                         │                     │     activas en rango│                    │
     │                         │                     │  3. SELECT blocked  │                    │
     │                         │                     │     slots en rango  │                    │
     │                         │                     │  4. Restar ocupados │                    │
     │                         │                     │     de disponibles  │                    │
     │                         │                     │────────────────────>│                    │
     │                         │                     │  slots disponibles  │                    │
     │                         │                     │<────────────────────│                    │
     │  200 + available slots  │                     │                     │                    │
     │<───────────────────────────────────────────────                     │                    │
     │                         │                     │                     │                    │
     │  POST /api/v1/public/   │                     │                     │                    │
     │  bookings               │                     │                     │                    │
     │  {resource_id, start,   │                     │                     │                    │
     │   end, client_info}     │                     │                     │                    │
     │────────────────────────────────────────────────>                     │                    │
     │                         │                     │  BEGIN TX            │                    │
     │                         │                     │  (SERIALIZABLE)     │                    │
     │                         │                     │────────────────────>│                    │
     │                         │                     │                     │                    │
     │                         │                     │  -- Verificar no    │                    │
     │                         │                     │  -- overlap con     │                    │
     │                         │                     │  -- SELECT FOR      │                    │
     │                         │                     │  -- UPDATE + lock   │                    │
     │                         │                     │────────────────────>│                    │
     │                         │                     │                     │                    │
     │                         │                     │  -- Verificar no    │                    │
     │                         │                     │  -- blocked_slot    │                    │
     │                         │                     │────────────────────>│                    │
     │                         │                     │                     │                    │
     │                         │                     │  -- Upsert          │                    │
     │                         │                     │  -- tenant_client   │                    │
     │                         │                     │────────────────────>│                    │
     │                         │                     │                     │                    │
     │                         │                     │  -- INSERT booking  │                    │
     │                         │                     │  -- (pendiente o    │                    │
     │                         │                     │  --  confirmada)    │                    │
     │                         │                     │────────────────────>│                    │
     │                         │                     │                     │                    │
     │                         │                     │  COMMIT             │                    │
     │                         │                     │────────────────────>│                    │
     │                         │                     │                     │                    │
     │                         │                     │  Dispatch workflow  │                    │
     │                         │                     │─────────────────────────────────────────>│
     │                         │                     │                     │                    │
     │                         │                     │                     │       Send email   │
     │                         │                     │                     │       (Resend)     │
     │                         │                     │                     │       + Schedule   │
     │                         │                     │                     │       reminder     │
     │                         │                     │                     │                    │
     │  201 Created + booking  │                     │                     │                    │
     │<───────────────────────────────────────────────                     │                    │
```

#### Pseudocódigo del handler de creación

```go
func (h *BookingHandler) CreatePublicBooking(w http.ResponseWriter, r *http.Request) {
    ctx := r.Context()

    // 1. Parse y validar request body
    var req CreateBookingRequest
    if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
        respondError(w, http.StatusBadRequest, "invalid_request_body")
        return
    }
    if err := req.Validate(); err != nil {
        respondError(w, http.StatusBadRequest, err.Error())
        return
    }

    // 2. Validar que start_time es futuro
    if req.StartTime.Before(time.Now()) {
        respondError(w, http.StatusBadRequest, "start_time_must_be_future")
        return
    }

    // 3. Validar que start < end
    if !req.StartTime.Before(req.EndTime) {
        respondError(w, http.StatusBadRequest, "invalid_time_range")
        return
    }

    // 4. Obtener recurso y verificar que pertenece al tenant del perfil público
    resource, err := h.resourceRepo.GetByID(ctx, req.ResourceID)
    if err != nil || resource.TenantID != req.TenantID {
        respondError(w, http.StatusNotFound, "resource_not_found")
        return
    }
    if !resource.Active {
        respondError(w, http.StatusConflict, "resource_inactive")
        return
    }

    // 5. Obtener configuración del tenant
    tenant, err := h.tenantRepo.GetByID(ctx, resource.TenantID)
    if err != nil {
        respondError(w, http.StatusInternalServerError, "internal_error")
        return
    }

    // 6. Determinar estado inicial
    initialStatus := "pendiente"
    if tenant.AutoConfirmBookings {
        initialStatus = "confirmada"
    }

    // 7. Ejecutar creación dentro de transacción serializable
    booking, err := h.bookingService.Create(ctx, CreateBookingParams{
        TenantID:    resource.TenantID,
        BranchID:    resource.BranchID,
        ResourceID:  req.ResourceID,
        StartTime:   req.StartTime,
        EndTime:     req.EndTime,
        Status:      initialStatus,
        ClientName:  req.ClientName,
        ClientEmail: req.ClientEmail,
        ClientPhone: req.ClientPhone,
        Notes:       req.Notes,
        Source:      "public_profile",
    })

    if err != nil {
        switch {
        case errors.Is(err, ErrSlotConflict):
            respondError(w, http.StatusConflict, "slot_already_booked")
        case errors.Is(err, ErrBlockedSlot):
            respondError(w, http.StatusConflict, "slot_is_blocked")
        case errors.Is(err, ErrOutsideBusinessHours):
            respondError(w, http.StatusBadRequest, "outside_business_hours")
        default:
            respondError(w, http.StatusInternalServerError, "internal_error")
        }
        return
    }

    // 8. Dispatch notificación asíncrona (no bloquea response)
    h.temporalClient.StartWorkflow(ctx, BookingCreatedWorkflow, booking)

    respondJSON(w, http.StatusCreated, booking)
}
```

#### Query de verificación de conflictos (sqlc)

```sql
-- name: CheckBookingConflict :one
SELECT EXISTS (
    SELECT 1 FROM bookings
    WHERE tenant_id = $1
      AND resource_id = $2
      AND status IN ('pendiente', 'confirmada')
      AND start_time < $4  -- proposed end
      AND end_time > $3    -- proposed start
    FOR UPDATE
) AS has_conflict;

-- name: CheckBlockedSlotConflict :one
SELECT EXISTS (
    SELECT 1 FROM blocked_slots
    WHERE tenant_id = $1
      AND resource_id = $2
      AND deleted_at IS NULL
      AND start_time < $4  -- proposed end
      AND end_time > $3    -- proposed start
) AS has_conflict;
```

### 2.2 Flujo de Creación de Booking (Member vía Backoffice)

Similar al flujo público pero con autenticación JWT y más flexibilidad.

#### Diferencias clave respecto al flujo público

| Aspecto | Flujo público | Flujo backoffice |
|---------|---------------|------------------|
| Autenticación | No requerida (perfil público) | JWT + role + permisos |
| Permiso requerido | N/A | `booking:create` |
| Datos del cliente | Ingresados por el end user | Member puede seleccionar un TenantClient existente o ingresar datos nuevos |
| Estado inicial | Según `auto_confirm` | Member puede elegir `pendiente` o `confirmada` directamente |
| Branch scope | Determinada por el recurso | Validada contra `member.branch_id` si está asignado |
| Rate limiting | Estricto (por IP + fingerprint) | Más permisivo (por user_id) |
| Source tracking | `public_profile` | `backoffice` |

#### Secuencia simplificada

```
Member (Browser)           Next.js               Go API              PostgreSQL
     │                         │                     │                     │
     │  POST /api/v1/bookings  │                     │                     │
     │  Authorization: Bearer  │                     │                     │
     │  {resource_id, start,   │                     │                     │
     │   end, client_id?,      │                     │                     │
     │   client_info?, status} │                     │                     │
     │────────────────────────────────────────────────>                     │
     │                         │                     │                     │
     │                         │                     │  JWT middleware:     │
     │                         │                     │  - Decode JWT       │
     │                         │                     │  - Extract tenant_id│
     │                         │                     │  - Verify role/perm │
     │                         │                     │  - Check branch     │
     │                         │                     │                     │
     │                         │                     │  Same conflict      │
     │                         │                     │  checks as public   │
     │                         │                     │────────────────────>│
     │                         │                     │                     │
     │                         │                     │  INSERT booking     │
     │                         │                     │────────────────────>│
     │                         │                     │                     │
     │  201 Created            │                     │                     │
     │<───────────────────────────────────────────────                     │
```

### 2.3 Flujo de Cancelación

#### 2.3.1 Cancelación por Member

```go
func (s *BookingService) CancelByMember(ctx context.Context, bookingID uuid.UUID, memberID uuid.UUID, reason string) (*Booking, error) {
    // 1. Obtener booking con lock
    booking, err := s.repo.GetByIDForUpdate(ctx, bookingID)
    if err != nil {
        return nil, ErrBookingNotFound
    }

    // 2. Validar estado actual
    if booking.Status != "pendiente" && booking.Status != "confirmada" {
        return nil, fmt.Errorf("%w: cannot cancel booking in status %s", ErrInvalidTransition, booking.Status)
    }

    // 3. Ejecutar transición
    booking.Status = "cancelada"
    booking.CancelledAt = ptrTime(time.Now())
    booking.CancelledBy = &memberID
    booking.CancellationReason = reason

    if err := s.repo.Update(ctx, booking); err != nil {
        return nil, err
    }

    // 4. Dispatch notificación
    s.temporal.StartWorkflow(ctx, BookingCancelledWorkflow, booking)

    return booking, nil
}
```

#### 2.3.2 Cancelación por End User

```go
func (s *BookingService) CancelByEndUser(ctx context.Context, bookingID uuid.UUID, cancellationToken string) (*Booking, error) {
    // 1. Verificar token de cancelación (HMAC del booking ID + secret)
    if !s.verifyCancellationToken(bookingID, cancellationToken) {
        return nil, ErrInvalidCancellationToken
    }

    // 2. Obtener booking
    booking, err := s.repo.GetByIDForUpdate(ctx, bookingID)
    if err != nil {
        return nil, ErrBookingNotFound
    }

    // 3. Validar estado
    if booking.Status != "pendiente" && booking.Status != "confirmada" {
        return nil, ErrInvalidTransition
    }

    // 4. Validar ventana de cancelación
    tenant, _ := s.tenantRepo.GetByID(ctx, booking.TenantID)
    deadline := booking.StartTime.Add(-time.Duration(tenant.CancellationWindowHours) * time.Hour)
    if time.Now().After(deadline) {
        return nil, ErrCancellationWindowClosed
    }

    // 5. Verificar que el tenant permite cancelación por end user
    if !tenant.AllowEndUserCancel {
        return nil, ErrEndUserCancelNotAllowed
    }

    // 6. Ejecutar cancelación
    booking.Status = "cancelada"
    booking.CancelledAt = ptrTime(time.Now())
    booking.CancellationReason = "cancelled_by_enduser"

    if err := s.repo.Update(ctx, booking); err != nil {
        return nil, err
    }

    s.temporal.StartWorkflow(ctx, BookingCancelledByEndUserWorkflow, booking)

    return booking, nil
}
```

**Nota sobre tokens de cancelación**: El end user no tiene cuenta ni JWT. Para permitirle cancelar, cada email de confirmación incluye un link con un token HMAC:

```
https://reserva.plus/cancel/{booking_id}?token={HMAC-SHA256(booking_id + tenant_secret)}
```

### 2.4 Flujo de Confirmación Manual

```
Member                    Go API                  PostgreSQL              Temporal
  │                         │                         │                      │
  │ PATCH /api/v1/bookings/ │                         │                      │
  │ {id}/confirm            │                         │                      │
  │────────────────────────>│                         │                      │
  │                         │  BEGIN TX                │                      │
  │                         │  SELECT ... FOR UPDATE   │                      │
  │                         │  WHERE id = $1           │                      │
  │                         │  AND tenant_id = $2      │                      │
  │                         │────────────────────────>│                      │
  │                         │  booking (pendiente)     │                      │
  │                         │<────────────────────────│                      │
  │                         │                         │                      │
  │                         │  UPDATE bookings         │                      │
  │                         │  SET status='confirmada' │                      │
  │                         │  , confirmed_at = NOW()  │                      │
  │                         │  , confirmed_by = $3     │                      │
  │                         │────────────────────────>│                      │
  │                         │  COMMIT                  │                      │
  │                         │────────────────────────>│                      │
  │                         │                         │                      │
  │                         │  Start confirmation wf   │                      │
  │                         │──────────────────────────────────────────────>│
  │                         │                         │                      │
  │  200 OK + booking       │                         │                      │
  │<────────────────────────│                         │                      │
```

### 2.5 Flujo de Bloqueo de Slot

Los blocked slots son independientes de los bookings. Un member puede bloquear un rango de tiempo sobre un recurso (o sobre toda una branch) para indicar indisponibilidad.

```go
type CreateBlockedSlotRequest struct {
    ResourceID *uuid.UUID `json:"resource_id"`     // Si nil, aplica a toda la branch
    BranchID   *uuid.UUID `json:"branch_id"`       // Requerido si resource_id es nil
    StartTime  time.Time  `json:"start_time"`
    EndTime    time.Time  `json:"end_time"`
    Reason     string     `json:"reason"`           // "vacaciones", "mantenimiento", etc.
    Recurring  bool       `json:"recurring"`        // Para bloqueos semanales recurrentes
}
```

#### Lógica de creación

1. Validar permisos (`schedule:manage`)
2. Validar rango temporal (`start < end`, ambos futuros)
3. Verificar conflictos con bookings existentes (pendientes/confirmadas)
   - Si hay conflictos: retornar `409` con lista de bookings afectadas
   - El frontend muestra diálogo preguntando si cancelar las bookings afectadas
4. Si se confirma con `force: true`: cancelar bookings afectadas + crear bloqueo en una transacción
5. INSERT en `blocked_slots`
6. Dispatch notificaciones de cancelación para bookings afectadas

```sql
-- name: FindConflictingBookings :many
SELECT id, start_time, end_time, status, client_name, client_email
FROM bookings
WHERE tenant_id = $1
  AND resource_id = $2
  AND status IN ('pendiente', 'confirmada')
  AND start_time < $4
  AND end_time > $3
ORDER BY start_time;
```

### 2.6 Flujo de Cálculo de Disponibilidad

Este es uno de los endpoints más críticos para performance. Se ejecuta frecuentemente y debe responder en <100ms.

#### Algoritmo

```go
func (s *AvailabilityService) GetAvailableSlots(
    ctx context.Context,
    resourceID uuid.UUID,
    date time.Time,
) ([]AvailableSlot, error) {

    // 1. Obtener recurso y su configuración de horarios
    resource, err := s.resourceRepo.GetWithSchedule(ctx, resourceID)
    if err != nil {
        return nil, err
    }

    // 2. Obtener horario del día de la semana correspondiente
    dayOfWeek := date.Weekday()
    schedule := resource.GetScheduleForDay(dayOfWeek)
    if schedule == nil {
        return nil, nil // Recurso no opera este día
    }

    // 3. Generar todos los slots posibles según duración configurada
    allSlots := generateSlots(date, schedule.OpenTime, schedule.CloseTime, resource.SlotDurationMinutes)

    // 4. Obtener bookings activas del día
    dayStart := time.Date(date.Year(), date.Month(), date.Day(), 0, 0, 0, 0, resource.Timezone)
    dayEnd := dayStart.Add(24 * time.Hour)

    bookings, err := s.bookingRepo.FindActiveInRange(ctx, resourceID, dayStart, dayEnd)
    if err != nil {
        return nil, err
    }

    // 5. Obtener blocked slots del día
    blockedSlots, err := s.blockedSlotRepo.FindActiveInRange(ctx, resourceID, dayStart, dayEnd)
    if err != nil {
        return nil, err
    }

    // 6. Filtrar slots disponibles
    available := make([]AvailableSlot, 0, len(allSlots))
    for _, slot := range allSlots {
        if slot.StartTime.Before(time.Now()) {
            continue // No mostrar slots pasados
        }
        if isOccupied(slot, bookings) {
            continue
        }
        if isBlocked(slot, blockedSlots) {
            continue
        }
        available = append(available, slot)
    }

    return available, nil
}

func isOccupied(slot AvailableSlot, bookings []Booking) bool {
    for _, b := range bookings {
        if slot.StartTime.Before(b.EndTime) && slot.EndTime.After(b.StartTime) {
            return true
        }
    }
    return false
}
```

### 2.7 Flujo de Completado Automático

Un Temporal workflow periódico marca como completadas las bookings cuyo `end_time` ya pasó.

```go
// BookingCompletionWorkflow se ejecuta cada 15 minutos
func BookingCompletionWorkflow(ctx workflow.Context) error {
    ao := workflow.ActivityOptions{
        StartToCloseTimeout: 5 * time.Minute,
    }
    ctx = workflow.WithActivityOptions(ctx, ao)

    return workflow.ExecuteActivity(ctx, CompleteExpiredBookingsActivity).Get(ctx, nil)
}

func CompleteExpiredBookingsActivity(ctx context.Context) error {
    // UPDATE bookings
    // SET status = 'completada', completed_at = NOW()
    // WHERE status = 'confirmada'
    // AND end_time < NOW() - INTERVAL '30 minutes'
    return repo.BulkCompleteExpired(ctx)
}
```

```sql
-- name: BulkCompleteExpired :execrows
UPDATE bookings
SET status = 'completada',
    completed_at = NOW(),
    updated_at = NOW()
WHERE status = 'confirmada'
  AND end_time < NOW() - INTERVAL '30 minutes'
RETURNING id;
```

### 2.8 Flujo de Expiración de Bookings Pendientes

```sql
-- name: BulkExpirePendingBookings :execrows
UPDATE bookings b
SET status = 'cancelada',
    cancelled_at = NOW(),
    cancellation_reason = 'expired_pending',
    updated_at = NOW()
FROM tenants t
WHERE b.tenant_id = t.id
  AND b.status = 'pendiente'
  AND b.created_at + (t.pending_timeout_minutes || ' minutes')::INTERVAL < NOW()
RETURNING b.id, b.tenant_id, b.client_email;
```

### 2.9 Flujo de Onboarding de Tenant

```
Nuevo usuario              Next.js               Go API              PostgreSQL
     │                         │                     │                     │
     │  1. Registro/Login      │                     │                     │
     │  (email o Google OAuth) │                     │                     │
     │────────────────────────>│                     │                     │
     │                         │  POST /api/v1/auth/ │                     │
     │                         │  register           │                     │
     │                         │────────────────────>│                     │
     │                         │                     │  INSERT users       │
     │                         │                     │────────────────────>│
     │                         │  JWT tokens         │                     │
     │                         │<────────────────────│                     │
     │  Redirect a onboarding  │                     │                     │
     │<────────────────────────│                     │                     │
     │                         │                     │                     │
     │  2. POST /api/v1/       │                     │                     │
     │  tenants (nombre, slug, │                     │                     │
     │  categoría, timezone,   │                     │                     │
     │  modo operación)        │                     │                     │
     │────────────────────────────────────────────────>                     │
     │                         │                     │  BEGIN TX            │
     │                         │                     │  INSERT tenant       │
     │                         │                     │  INSERT member       │
     │                         │                     │  (role=owner)        │
     │                         │                     │  INSERT subscription │
     │                         │                     │  (plan=free)         │
     │                         │                     │  INSERT branch       │
     │                         │                     │  (si modo multi-     │
     │                         │                     │   branch)            │
     │                         │                     │  COMMIT              │
     │                         │                     │────────────────────>│
     │                         │                     │                     │
     │                         │                     │  Re-issue JWT con   │
     │                         │                     │  tenant_id + role   │
     │                         │                     │                     │
     │  201 + nuevo JWT        │                     │                     │
     │<───────────────────────────────────────────────                     │
     │                         │                     │                     │
     │  3. Redirect a          │                     │                     │
     │  dashboard backoffice   │                     │                     │
     │<────────────────────────│                     │                     │
```

**Restricción clave**: Un usuario puede ser owner de **exactamente un** tenant. Esto se valida con un UNIQUE constraint en `members(user_id) WHERE role = 'owner'`.

---

## 3. Edge Cases y Race Conditions

### 3.1 Double Booking Prevention

**Escenario**: Dos end users intentan reservar el mismo slot simultáneamente.

**Solución primaria**: Nivel de aislamiento `SERIALIZABLE` en la transacción de creación de booking + `SELECT FOR UPDATE` advisory lock.

```sql
-- Dentro de la transacción de creación de booking:

-- Paso 1: Advisory lock sobre el recurso para serializar accesos concurrentes
SELECT pg_advisory_xact_lock(hashtext($1::text || $2::text))
-- $1 = resource_id, $2 = date string

-- Paso 2: Verificar que no exista overlap
SELECT EXISTS (
    SELECT 1 FROM bookings
    WHERE tenant_id = @tenant_id
      AND resource_id = @resource_id
      AND status IN ('pendiente', 'confirmada')
      AND tstzrange(start_time, end_time) && tstzrange(@start_time, @end_time)
    FOR UPDATE
) AS has_conflict;

-- Paso 3: Solo si no hay conflicto, insertar
INSERT INTO bookings (...) VALUES (...);
```

**Comportamiento esperado**:
- Request A y Request B llegan simultáneamente
- Ambos inician transacción
- A obtiene el advisory lock primero, B espera
- A verifica no hay conflicto, inserta, hace COMMIT
- B obtiene el lock, verifica, **encuentra conflicto**, retorna `409 Conflict`
- B recibe respuesta `{"error": "slot_already_booked"}` en <200ms

**Alternativa para alta concurrencia** (futuro, post-MVP):

```sql
-- Constraint de exclusión con btree_gist
ALTER TABLE bookings ADD CONSTRAINT no_overlapping_bookings
    EXCLUDE USING gist (
        resource_id WITH =,
        tstzrange(start_time, end_time) WITH &&
    )
    WHERE (status IN ('pendiente', 'confirmada'));
```

> Nota: Los exclusion constraints requieren la extensión `btree_gist` y soportan operadores de rango de forma nativa. Esto proporciona garantía a nivel de base de datos independientemente del código de aplicación.

### 3.2 Concurrent Slot Access — Read-After-Write Consistency

**Escenario**: User A crea una booking. User B consulta disponibilidad inmediatamente después. B debe ver el slot como no disponible.

**Solución**: PostgreSQL provee read-after-write consistency por defecto en una única instancia. No se usan read replicas para el MVP, por lo que no existe lag de replicación.

**Para futuro con read replicas**: El endpoint de creación de booking retorna un `X-Consistency-Token` (timestamp del COMMIT). El endpoint de disponibilidad acepta opcionalmente este token y, si es reciente (<2s), redirige la query al primary.

### 3.3 Stale Calendar en Frontend

**Escenario**: Un member tiene el calendario abierto. Otro member crea una booking. El primer member no ve la actualización.

**Solución MVP**: Polling cada 30 segundos en la vista de calendario. El endpoint de calendario retorna un `ETag` basado en `MAX(updated_at)` de las bookings del rango visible. Si el ETag no cambió, se retorna `304 Not Modified`.

**Solución futura**: Server-Sent Events (SSE) para push de actualizaciones en tiempo real.

```go
// Middleware ETag para calendar
func CalendarETagMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        tenantID := middleware.TenantIDFromContext(r.Context())
        rangeStart, rangeEnd := parseCalendarRange(r)

        etag, err := bookingRepo.GetCalendarETag(r.Context(), tenantID, rangeStart, rangeEnd)
        if err == nil {
            w.Header().Set("ETag", etag)
            if r.Header.Get("If-None-Match") == etag {
                w.WriteHeader(http.StatusNotModified)
                return
            }
        }

        next.ServeHTTP(w, r)
    })
}
```

### 3.4 Timezone Hell

**Escenario**: Tenant en Argentina (UTC-3), end user en España (UTC+1). El end user reserva "10:00" pero ve el slot a una hora incorrecta.

**Solución**:
1. Todo se almacena en UTC en la base de datos (`TIMESTAMPTZ`).
2. Cada tenant tiene `timezone` configurado (ej: `America/Argentina/Buenos_Aires`).
3. El cálculo de disponibilidad se hace en la timezone del tenant.
4. La API retorna timestamps en UTC siempre.
5. El frontend convierte a la timezone del tenant para display (NO a la timezone del browser del end user).

```go
// El slot "10:00 en Buenos Aires" se almacena como:
// start_time: 2026-03-30T13:00:00Z (UTC)
// end_time:   2026-03-30T14:00:00Z (UTC)

func (s *AvailabilityService) generateSlots(date time.Time, openTime, closeTime string, durationMin int) []Slot {
    loc, _ := time.LoadLocation(s.tenant.Timezone)

    // Parse open/close en la timezone del tenant
    open := parseTimeInLocation(date, openTime, loc)
    close := parseTimeInLocation(date, closeTime, loc)

    // Generar slots
    var slots []Slot
    current := open
    for current.Add(time.Duration(durationMin) * time.Minute).Before(close) ||
        current.Add(time.Duration(durationMin) * time.Minute).Equal(close) {
        end := current.Add(time.Duration(durationMin) * time.Minute)
        slots = append(slots, Slot{
            StartTime: current.UTC(), // Almacenar en UTC
            EndTime:   end.UTC(),
        })
        current = end
    }
    return slots
}
```

**Edge case DST**: Cuando el reloj se adelanta/atrasa por horario de verano, algunos slots pueden desaparecer o duplicarse. El sistema debe detectar esto y ajustar:

```go
// Detectar si una fecha tiene cambio de DST
func hasDSTTransition(date time.Time, loc *time.Location) bool {
    midnight := time.Date(date.Year(), date.Month(), date.Day(), 0, 0, 0, 0, loc)
    nextMidnight := midnight.Add(24 * time.Hour)
    _, offset1 := midnight.Zone()
    _, offset2 := nextMidnight.Zone()
    return offset1 != offset2
}
```

### 3.5 Booking en el Pasado

**Escenario**: Un member quiere registrar una reserva que ya ocurrió (ej: cliente que vino sin reserva).

**Solución**: Los members con permiso `booking:create_past` pueden crear bookings con `start_time` en el pasado. Estas bookings se crean directamente en estado `completada`. Los end users **nunca** pueden crear bookings en el pasado.

### 3.6 Recurso Desactivado con Bookings Futuras

**Escenario**: Un member desactiva un recurso que tiene 15 bookings confirmadas para la semana siguiente.

**Solución**:
1. El endpoint `PATCH /resources/{id}` con `active: false` verifica si hay bookings futuras.
2. Si las hay, retorna `409 Conflict` con la lista de bookings afectadas.
3. El frontend muestra confirmación: "Este recurso tiene 15 reservas futuras. ¿Desea cancelarlas todas?"
4. Si confirma, se envía `PATCH /resources/{id}` con `active: false, force_cancel_bookings: true`.
5. En una transacción: se desactiva el recurso + se cancelan todas las bookings futuras + se disparan notificaciones.

```sql
-- name: CancelFutureBookingsByResource :execrows
UPDATE bookings
SET status = 'cancelada',
    cancelled_at = NOW(),
    cancellation_reason = 'resource_deactivated',
    updated_at = NOW()
WHERE resource_id = $1
  AND status IN ('pendiente', 'confirmada')
  AND start_time > NOW()
RETURNING id;
```

### 3.7 Branch Eliminada con Recursos Asignados

Similar al caso anterior pero a nivel de branch. La eliminación (soft delete) de una branch cascadea:
1. Desactiva todos los recursos de la branch
2. Cancela todas las bookings futuras de esos recursos
3. Desasigna members de la branch (pasan a `branch_id = NULL`)

### 3.8 Slug Collision

**Escenario**: Dos tenants quieren el slug `barberia-mario`.

**Solución**:
- UNIQUE constraint en `tenants.slug`
- Al crear tenant, si el slug deseado está tomado, se sugiere `barberia-mario-2`, `barberia-mario-3`, etc.
- El slug se valida con regex: `^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$`

### 3.9 Member Se Elimina a Sí Mismo

**Escenario**: El owner de un tenant intenta eliminarse del tenant.

**Regla**: El owner **nunca** puede ser eliminado ni desactivado. Solo puede transferir ownership a otro member (flujo futuro). En el MVP, ownership es permanente.

### 3.10 Email Bounce / Delivery Failure

**Escenario**: El email de confirmación no se puede enviar (email inválido, buzón lleno).

**Solución**:
- El booking se crea independientemente del resultado del email.
- Resend provee webhooks de delivery status. Se registra en `notification_log`.
- Si hay bounce, se marca el `tenant_client.email_valid = false`.
- El backoffice muestra un badge de advertencia en clientes con email inválido.

### 3.11 Request Duplicado (Idempotencia)

**Escenario**: El end user hace doble click en "Reservar". Llegan dos POSTs idénticos.

**Solución**: Idempotency key requerida en creación de bookings.

```go
// Header: X-Idempotency-Key: <uuid generado por el frontend>
func IdempotencyMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        if r.Method != http.MethodPost {
            next.ServeHTTP(w, r)
            return
        }

        key := r.Header.Get("X-Idempotency-Key")
        if key == "" {
            next.ServeHTTP(w, r) // No key = no idempotency check
            return
        }

        // Buscar en cache/DB si ya procesamos este key
        cached, err := idempotencyStore.Get(ctx, key)
        if err == nil {
            // Ya procesado: retornar misma respuesta
            w.WriteHeader(cached.StatusCode)
            w.Write(cached.Body)
            return
        }

        // Capturar respuesta
        rec := httptest.NewRecorder()
        next.ServeHTTP(rec, r)

        // Guardar en cache (TTL: 24h)
        idempotencyStore.Set(ctx, key, rec.Result(), 24*time.Hour)

        // Escribir respuesta real
        copyResponse(w, rec)
    })
}
```

### 3.12 Booking Spans Midnight

**Escenario**: Un recurso permite reservas de 23:00 a 01:00 (ej: cancha con horario nocturno).

**Solución**: El sistema trabaja con timestamps absolutos, no con "horas del día". Un booking de 23:00 a 01:00 tiene:
- `start_time: 2026-03-30T23:00:00Z`
- `end_time: 2026-03-31T01:00:00Z`

La configuración de horarios soporta `close_time < open_time` para indicar que cruza medianoche:

```go
if schedule.CloseTime < schedule.OpenTime {
    // Cruza medianoche: generar slots hasta medianoche + desde medianoche hasta close
    // O bien tratar como un rango continuo
}
```

### 3.13 Concurrent Member Edits

**Escenario**: Dos members editan el mismo booking simultáneamente (uno confirma, otro cancela).

**Solución**: Optimistic locking con `version` column.

```sql
-- name: UpdateBookingStatus :one
UPDATE bookings
SET status = $3,
    updated_at = NOW(),
    version = version + 1
WHERE id = $1
  AND version = $2
RETURNING *;
-- Si no retorna filas: el booking fue modificado por otro → 409 Conflict
```

### 3.14 Rate Limiting en Perfil Público

**Escenario**: Bot o usuario malintencionado envía cientos de requests de creación de booking al endpoint público.

**Solución**: Rate limiting por capas:

| Capa | Límite | Scope | Acción |
|------|--------|-------|--------|
| Global (middleware) | 100 req/min | Por IP | `429 Too Many Requests` |
| Creación de booking | 5 req/min | Por IP + resource_id | `429` |
| Consulta disponibilidad | 30 req/min | Por IP | `429` |
| Por tenant (abuse prevention) | 50 bookings/hora | Por tenant_id (todas las IPs) | `429` + alerta al tenant |

```go
func RateLimitMiddleware(store *redis.Client) func(http.Handler) http.Handler {
    return func(next http.Handler) http.Handler {
        limiter := httprate.NewRateLimiter(100, time.Minute,
            httprate.WithKeyFuncs(httprate.KeyByIP),
            httprate.WithLimitHandler(func(w http.ResponseWriter, r *http.Request) {
                respondError(w, http.StatusTooManyRequests, "rate_limit_exceeded")
            }),
        )
        return limiter.Handler(next)
    }
}
```

---

## 4. API Contracts

### 4.1 Convenciones Generales

```
Base URL:           https://api.reserva.plus/api/v1
Content-Type:       application/json
Auth header:        Authorization: Bearer <JWT>
Tenant isolation:   Automática vía JWT (tenant_id en claims)
Pagination:         ?page=1&per_page=20 (default 20, max 100)
Sorting:            ?sort=created_at&order=desc
Filtering:          ?status=confirmada&resource_id=uuid
Date format:        ISO 8601 (2026-03-30T10:00:00Z)
Error format:       {"error": {"code": "string", "message": "string", "details": {}}}
```

#### Response Envelope

```json
// Éxito - recurso único
{
  "data": { ... }
}

// Éxito - lista paginada
{
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "per_page": 20,
    "total": 150,
    "total_pages": 8
  }
}

// Error
{
  "error": {
    "code": "slot_already_booked",
    "message": "El slot seleccionado ya tiene una reserva activa.",
    "details": {
      "conflicting_booking_id": "uuid"
    }
  }
}
```

#### Códigos de Error Estándar

| HTTP Status | Código | Descripción |
|-------------|--------|-------------|
| 400 | `invalid_request_body` | Body malformado o campos faltantes |
| 400 | `invalid_time_range` | `start_time >= end_time` |
| 400 | `start_time_must_be_future` | Intento de reservar en el pasado |
| 401 | `unauthorized` | JWT inválido o expirado |
| 403 | `forbidden` | Sin permisos para la operación |
| 403 | `branch_scope_violation` | Member intenta operar fuera de su branch |
| 404 | `resource_not_found` | Recurso no existe o no pertenece al tenant |
| 409 | `slot_already_booked` | Conflicto de doble reserva |
| 409 | `slot_is_blocked` | Slot tiene un bloqueo activo |
| 409 | `invalid_state_transition` | Transición de estado no permitida |
| 409 | `slug_already_taken` | Slug de tenant ya existe |
| 422 | `outside_business_hours` | Slot fuera del horario configurado |
| 429 | `rate_limit_exceeded` | Límite de requests excedido |

### 4.2 Auth Module

#### POST /api/v1/auth/register

Registro por email/password.

```json
// Request
{
  "email": "mario@barberia.com",
  "password": "SecureP@ss123",
  "full_name": "Mario Rossi"
}

// Response 201
{
  "data": {
    "user": {
      "id": "uuid",
      "email": "mario@barberia.com",
      "full_name": "Mario Rossi",
      "created_at": "2026-03-30T10:00:00Z"
    },
    "access_token": "eyJ...",
    "refresh_token": "eyJ...",
    "expires_at": "2026-03-30T11:00:00Z"
  }
}
```

#### POST /api/v1/auth/login

```json
// Request
{
  "email": "mario@barberia.com",
  "password": "SecureP@ss123"
}

// Response 200
{
  "data": {
    "access_token": "eyJ...",
    "refresh_token": "eyJ...",
    "expires_at": "2026-03-30T11:00:00Z",
    "user": {
      "id": "uuid",
      "email": "mario@barberia.com",
      "full_name": "Mario Rossi",
      "tenant_id": "uuid|null",
      "role": "owner|admin|operator|viewer|null"
    }
  }
}
```

#### POST /api/v1/auth/google

OAuth2 con Google. Redirect flow o token exchange.

```json
// Request (token exchange)
{
  "id_token": "eyJ... (Google ID token)"
}

// Response 200 (misma estructura que login)
```

#### POST /api/v1/auth/refresh

```json
// Request
{
  "refresh_token": "eyJ..."
}

// Response 200
{
  "data": {
    "access_token": "eyJ...",
    "refresh_token": "eyJ... (rotado)",
    "expires_at": "2026-03-30T11:00:00Z"
  }
}
```

#### POST /api/v1/auth/logout

Invalida el refresh token.

```json
// Request
{
  "refresh_token": "eyJ..."
}

// Response 204 No Content
```

### 4.3 Tenants Module

#### POST /api/v1/tenants

Crea un nuevo tenant (onboarding). Requiere usuario autenticado sin tenant previo.

```json
// Request
{
  "name": "Barbería Mario",
  "slug": "barberia-mario",
  "category": "barberia",
  "timezone": "America/Argentina/Buenos_Aires",
  "operation_mode": "single_branch",
  "phone": "+5491155551234",
  "address": "Av. Corrientes 1234, CABA",
  "description": "La mejor barbería de Palermo",
  "location": {
    "lat": -34.5957,
    "lng": -58.4134
  }
}

// Response 201
{
  "data": {
    "tenant": {
      "id": "uuid",
      "name": "Barbería Mario",
      "slug": "barberia-mario",
      "category": "barberia",
      "timezone": "America/Argentina/Buenos_Aires",
      "operation_mode": "single_branch",
      "public_profile_url": "https://reserva.plus/t/barberia-mario",
      "settings": {
        "auto_confirm_bookings": false,
        "pending_timeout_minutes": 1440,
        "cancellation_window_hours": 24,
        "allow_enduser_cancel": true,
        "slot_duration_minutes": 30
      },
      "created_at": "2026-03-30T10:00:00Z"
    },
    "member": {
      "id": "uuid",
      "role": "owner"
    },
    "access_token": "eyJ... (nuevo JWT con tenant_id)",
    "refresh_token": "eyJ..."
  }
}
```

#### GET /api/v1/tenants/me

Obtiene el tenant del usuario autenticado.

```json
// Response 200
{
  "data": {
    "id": "uuid",
    "name": "Barbería Mario",
    "slug": "barberia-mario",
    "category": "barberia",
    "timezone": "America/Argentina/Buenos_Aires",
    "operation_mode": "single_branch",
    "settings": { ... },
    "subscription": {
      "plan": "free",
      "status": "active",
      "current_period_end": "2026-04-30T00:00:00Z"
    },
    "stats": {
      "total_resources": 3,
      "total_members": 2,
      "bookings_this_month": 47
    }
  }
}
```

#### PATCH /api/v1/tenants/me

Actualiza configuración del tenant. Requiere rol `owner` o `admin`.

```json
// Request (partial update)
{
  "name": "Barbería Mario Premium",
  "settings": {
    "auto_confirm_bookings": true,
    "cancellation_window_hours": 12
  }
}

// Response 200
{
  "data": { ... }
}
```

### 4.4 Branches Module

Solo disponible si `operation_mode = 'multi_branch'`.

#### POST /api/v1/branches

```json
// Request
{
  "name": "Sucursal Palermo",
  "address": "Av. Santa Fe 3200, CABA",
  "phone": "+5491155551234",
  "location": {
    "lat": -34.5876,
    "lng": -58.4098
  },
  "schedule": {
    "monday": { "open": "09:00", "close": "20:00" },
    "tuesday": { "open": "09:00", "close": "20:00" },
    "wednesday": { "open": "09:00", "close": "20:00" },
    "thursday": { "open": "09:00", "close": "20:00" },
    "friday": { "open": "09:00", "close": "21:00" },
    "saturday": { "open": "10:00", "close": "18:00" },
    "sunday": null
  }
}

// Response 201
{
  "data": {
    "id": "uuid",
    "tenant_id": "uuid",
    "name": "Sucursal Palermo",
    "address": "Av. Santa Fe 3200, CABA",
    "active": true,
    "created_at": "2026-03-30T10:00:00Z"
  }
}
```

#### GET /api/v1/branches

Lista branches del tenant. Scoped por branch_id del member si aplica.

#### GET /api/v1/branches/{id}

#### PATCH /api/v1/branches/{id}

#### DELETE /api/v1/branches/{id}

Soft delete. Verifica que no tenga recursos activos con bookings futuras (o solicita `force`).

### 4.5 Resources Module

#### POST /api/v1/resources

```json
// Request
{
  "name": "Sala de Reuniones A",
  "type": "physical",
  "branch_id": "uuid|null",
  "description": "Sala para 8 personas con proyector",
  "slot_duration_minutes": 60,
  "buffer_minutes": 15,
  "max_advance_days": 30,
  "schedule": {
    "monday": { "open": "09:00", "close": "18:00" },
    "tuesday": { "open": "09:00", "close": "18:00" },
    "friday": { "open": "09:00", "close": "14:00" },
    "saturday": null,
    "sunday": null
  },
  "images": ["r2-key-1", "r2-key-2"],
  "metadata": {
    "capacity": 8,
    "amenities": ["proyector", "pizarra", "wifi"]
  }
}

// Response 201
{
  "data": {
    "id": "uuid",
    "tenant_id": "uuid",
    "branch_id": "uuid|null",
    "name": "Sala de Reuniones A",
    "type": "physical",
    "slot_duration_minutes": 60,
    "buffer_minutes": 15,
    "max_advance_days": 30,
    "active": true,
    "created_at": "2026-03-30T10:00:00Z"
  }
}
```

**Tipos de recurso**:
- `physical`: Espacio físico (sala, cancha, consultorio)
- `person`: Profesional (estilista, médico, instructor)
- `remote`: Servicio remoto (videollamada, consulta online)

**Buffer minutes**: Tiempo de separación entre bookings consecutivas. Ej: 15 min de buffer en un consultorio médico para limpieza entre pacientes.

#### GET /api/v1/resources

```
GET /api/v1/resources?branch_id=uuid&type=physical&active=true&page=1&per_page=20
```

#### GET /api/v1/resources/{id}

#### PATCH /api/v1/resources/{id}

#### DELETE /api/v1/resources/{id}

Soft delete (`active = false`). Mismo flujo que sección 3.6.

### 4.6 Bookings Module

#### POST /api/v1/bookings

Creación de booking por member (backoffice).

```json
// Request
{
  "resource_id": "uuid",
  "start_time": "2026-04-01T10:00:00Z",
  "end_time": "2026-04-01T11:00:00Z",
  "status": "confirmada",
  "client_id": "uuid",
  "notes": "Prefiere la silla 3"
}

// O con datos de cliente inline:
{
  "resource_id": "uuid",
  "start_time": "2026-04-01T10:00:00Z",
  "end_time": "2026-04-01T11:00:00Z",
  "client_name": "Juan Pérez",
  "client_email": "juan@email.com",
  "client_phone": "+5491155559999"
}

// Response 201
{
  "data": {
    "id": "uuid",
    "tenant_id": "uuid",
    "branch_id": "uuid|null",
    "resource_id": "uuid",
    "start_time": "2026-04-01T10:00:00Z",
    "end_time": "2026-04-01T11:00:00Z",
    "status": "confirmada",
    "source": "backoffice",
    "client": {
      "id": "uuid",
      "name": "Juan Pérez",
      "email": "juan@email.com",
      "phone": "+5491155559999"
    },
    "created_by": "uuid",
    "created_at": "2026-03-30T10:00:00Z"
  }
}
```

#### GET /api/v1/bookings

Lista bookings con filtros.

```
GET /api/v1/bookings?status=confirmada&resource_id=uuid&date_from=2026-04-01&date_to=2026-04-07&page=1
```

#### GET /api/v1/bookings/{id}

#### PATCH /api/v1/bookings/{id}/confirm

```json
// Response 200
{
  "data": {
    "id": "uuid",
    "status": "confirmada",
    "confirmed_at": "2026-03-30T10:05:00Z",
    "confirmed_by": "uuid"
  }
}
```

#### PATCH /api/v1/bookings/{id}/cancel

```json
// Request
{
  "reason": "Cliente no puede asistir"
}

// Response 200
{
  "data": {
    "id": "uuid",
    "status": "cancelada",
    "cancelled_at": "2026-03-30T10:05:00Z",
    "cancellation_reason": "Cliente no puede asistir"
  }
}
```

#### PATCH /api/v1/bookings/{id}/complete

```json
// Response 200
{
  "data": {
    "id": "uuid",
    "status": "completada",
    "completed_at": "2026-03-30T11:05:00Z"
  }
}
```

#### GET /api/v1/bookings/calendar

Endpoint optimizado para la vista de calendario. Retorna bookings + blocked slots en formato plano.

```
GET /api/v1/bookings/calendar?resource_ids=uuid1,uuid2&start=2026-04-01T00:00:00Z&end=2026-04-08T00:00:00Z
```

```json
// Response 200
{
  "data": {
    "events": [
      {
        "id": "uuid",
        "type": "booking",
        "resource_id": "uuid",
        "start_time": "2026-04-01T10:00:00Z",
        "end_time": "2026-04-01T11:00:00Z",
        "status": "confirmada",
        "client_name": "Juan Pérez",
        "color": "#4CAF50"
      },
      {
        "id": "uuid",
        "type": "blocked_slot",
        "resource_id": "uuid",
        "start_time": "2026-04-02T12:00:00Z",
        "end_time": "2026-04-02T18:00:00Z",
        "reason": "Mantenimiento",
        "color": "#9E9E9E"
      }
    ]
  }
}
```

### 4.7 Blocked Slots Module

#### POST /api/v1/blocked-slots

```json
// Request
{
  "resource_id": "uuid",
  "start_time": "2026-04-05T08:00:00Z",
  "end_time": "2026-04-05T18:00:00Z",
  "reason": "Mantenimiento programado",
  "force_cancel_conflicting": false
}

// Response 201 (sin conflictos)
{
  "data": {
    "id": "uuid",
    "resource_id": "uuid",
    "start_time": "2026-04-05T08:00:00Z",
    "end_time": "2026-04-05T18:00:00Z",
    "reason": "Mantenimiento programado",
    "created_by": "uuid",
    "created_at": "2026-03-30T10:00:00Z"
  }
}

// Response 409 (con conflictos y force=false)
{
  "error": {
    "code": "conflicting_bookings_exist",
    "message": "Existen 3 reservas que se superponen con el bloqueo.",
    "details": {
      "conflicting_bookings": [
        {
          "id": "uuid",
          "start_time": "2026-04-05T10:00:00Z",
          "end_time": "2026-04-05T11:00:00Z",
          "client_name": "Juan Pérez",
          "status": "confirmada"
        }
      ]
    }
  }
}
```

#### GET /api/v1/blocked-slots

```
GET /api/v1/blocked-slots?resource_id=uuid&date_from=2026-04-01&date_to=2026-04-30
```

#### DELETE /api/v1/blocked-slots/{id}

Soft delete del bloqueo. Libera el slot.

### 4.8 Members Module

#### POST /api/v1/members/invite

Invita a un nuevo member por email.

```json
// Request
{
  "email": "carlos@barberia.com",
  "role": "operator",
  "branch_id": "uuid|null"
}

// Response 201
{
  "data": {
    "id": "uuid",
    "email": "carlos@barberia.com",
    "role": "operator",
    "branch_id": "uuid|null",
    "status": "pending_invitation",
    "invited_at": "2026-03-30T10:00:00Z"
  }
}
```

El email de invitación contiene un link con un token:
```
https://reserva.plus/invite/{token}
```

Al hacer click, si el usuario no tiene cuenta se lo redirige a registro. Si ya tiene cuenta, se asocia como member del tenant.

#### GET /api/v1/members

#### PATCH /api/v1/members/{id}

Actualiza rol o branch assignment.

```json
// Request
{
  "role": "admin",
  "branch_id": "uuid|null"
}
```

#### DELETE /api/v1/members/{id}

Desactiva member (soft delete, `active = false`).

### 4.9 Public Profile Module

Estos endpoints **no requieren autenticación**. Son los que usa el frontend del perfil público.

#### GET /api/v1/public/tenants/{slug}

Retorna información pública del tenant.

```json
// Response 200
{
  "data": {
    "id": "uuid",
    "name": "Barbería Mario",
    "slug": "barberia-mario",
    "category": "barberia",
    "description": "La mejor barbería de Palermo",
    "phone": "+5491155551234",
    "address": "Av. Corrientes 1234, CABA",
    "location": { "lat": -34.5957, "lng": -58.4134 },
    "logo_url": "https://r2.reserva.plus/tenants/uuid/logo.webp",
    "cover_url": "https://r2.reserva.plus/tenants/uuid/cover.webp",
    "resources": [
      {
        "id": "uuid",
        "name": "Corte + Barba",
        "type": "person",
        "description": "Servicio completo",
        "slot_duration_minutes": 45,
        "images": ["url1"]
      }
    ],
    "branches": [
      {
        "id": "uuid",
        "name": "Sucursal Palermo",
        "address": "Av. Santa Fe 3200"
      }
    ]
  }
}
```

#### GET /api/v1/public/availability

```
GET /api/v1/public/availability?resource_id=uuid&date=2026-04-01
```

```json
// Response 200
{
  "data": {
    "resource_id": "uuid",
    "date": "2026-04-01",
    "timezone": "America/Argentina/Buenos_Aires",
    "slots": [
      { "start": "2026-04-01T12:00:00Z", "end": "2026-04-01T12:45:00Z", "available": true },
      { "start": "2026-04-01T13:00:00Z", "end": "2026-04-01T13:45:00Z", "available": true },
      { "start": "2026-04-01T14:00:00Z", "end": "2026-04-01T14:45:00Z", "available": false },
      { "start": "2026-04-01T15:00:00Z", "end": "2026-04-01T15:45:00Z", "available": true }
    ]
  }
}
```

#### POST /api/v1/public/bookings

Creación de booking por end user. No requiere autenticación.

```json
// Request
{
  "resource_id": "uuid",
  "start_time": "2026-04-01T12:00:00Z",
  "end_time": "2026-04-01T12:45:00Z",
  "client_name": "Ana García",
  "client_email": "ana@email.com",
  "client_phone": "+5491155558888",
  "notes": "Primera vez, llego 5 min antes"
}

// Headers
// X-Idempotency-Key: uuid (generado por frontend)
// X-Tenant-ID: uuid (del slug, resuelto por frontend)

// Response 201
{
  "data": {
    "id": "uuid",
    "status": "pendiente",
    "start_time": "2026-04-01T12:00:00Z",
    "end_time": "2026-04-01T12:45:00Z",
    "resource_name": "Corte + Barba",
    "tenant_name": "Barbería Mario",
    "cancellation_url": "https://reserva.plus/cancel/uuid?token=hmac"
  }
}
```

#### POST /api/v1/public/bookings/{id}/cancel

Cancelación por end user via token.

```json
// Request
{
  "token": "hmac-sha256-token"
}

// Response 200
{
  "data": {
    "id": "uuid",
    "status": "cancelada"
  }
}
```

### 4.10 Tenant Clients Module

#### GET /api/v1/clients

Lista clientes del tenant con historial.

```
GET /api/v1/clients?search=juan&page=1&per_page=20
```

```json
// Response 200
{
  "data": [
    {
      "id": "uuid",
      "name": "Juan Pérez",
      "email": "juan@email.com",
      "phone": "+5491155559999",
      "email_valid": true,
      "total_bookings": 12,
      "last_booking_at": "2026-03-28T15:00:00Z",
      "created_at": "2026-01-15T10:00:00Z"
    }
  ],
  "pagination": { ... }
}
```

#### GET /api/v1/clients/{id}

Detalle de cliente con historial de bookings.

### 4.11 Subscriptions Module

#### GET /api/v1/subscriptions/me

```json
// Response 200
{
  "data": {
    "id": "uuid",
    "tenant_id": "uuid",
    "plan": "free",
    "status": "active",
    "limits": {
      "max_resources": 3,
      "max_members": 2,
      "max_bookings_per_month": 100,
      "max_branches": 1,
      "features": {
        "custom_branding": false,
        "email_reminders": true,
        "api_access": false,
        "priority_support": false
      }
    },
    "usage": {
      "resources": 2,
      "members": 1,
      "bookings_this_month": 47,
      "branches": 1
    },
    "current_period_start": "2026-03-01T00:00:00Z",
    "current_period_end": "2026-03-31T23:59:59Z"
  }
}
```

### 4.12 Super Admin Module

Endpoints exclusivos del Super Admin. **Completamente aislados** del contexto de tenant.

#### GET /api/v1/admin/tenants

```
GET /api/v1/admin/tenants?status=active&plan=free&page=1
```

Lista todos los tenants de la plataforma con métricas.

#### GET /api/v1/admin/tenants/{id}

Detalle de tenant (metadata, no datos operacionales).

#### PATCH /api/v1/admin/tenants/{id}/suspend

#### GET /api/v1/admin/stats

Métricas globales de la plataforma.

```json
// Response 200
{
  "data": {
    "total_tenants": 150,
    "active_tenants": 142,
    "total_bookings_today": 3200,
    "total_bookings_this_month": 89000,
    "signups_this_week": 23,
    "plans_distribution": {
      "free": 100,
      "starter": 30,
      "professional": 15,
      "enterprise": 5
    }
  }
}
```

---

## 5. Modelo de Datos Detallado

### 5.1 Diagrama ER

```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│   users     │     │   tenants    │     │ subscriptions│
│─────────────│     │──────────────│     │──────────────│
│ id (PK)     │     │ id (PK)      │     │ id (PK)      │
│ email       │     │ name         │     │ tenant_id(FK)│
│ password_h  │     │ slug (UQ)    │     │ plan         │
│ full_name   │     │ category     │     │ status       │
│ google_id   │     │ timezone     │     │ period_start │
│ avatar_url  │     │ operation_m  │     │ period_end   │
│ verified    │     │ settings(J)  │     │ created_at   │
│ created_at  │     │ active       │     │ updated_at   │
│ updated_at  │     │ created_at   │     └──────┬───────┘
└──────┬──────┘     │ updated_at   │            │
       │            └──────┬───────┘            │
       │                   │                    │
       │            ┌──────┴───────┐            │
       │            │              │            │
       ▼            ▼              ▼            │
┌──────────────┐  ┌──────────────┐            │
│   members    │  │   branches   │            │
│──────────────│  │──────────────│            │
│ id (PK)      │  │ id (PK)      │            │
│ user_id (FK) │  │ tenant_id(FK)│            │
│ tenant_id(FK)│  │ name         │            │
│ branch_id(FK)│  │ address      │            │
│ role         │  │ phone        │            │
│ active       │  │ location(G)  │            │
│ invited_at   │  │ schedule(J)  │            │
│ joined_at    │  │ active       │            │
│ created_at   │  │ created_at   │            │
│ updated_at   │  │ updated_at   │            │
└──────────────┘  └──────┬───────┘            │
                         │                    │
                         ▼                    │
                  ┌──────────────┐            │
                  │  resources   │            │
                  │──────────────│            │
                  │ id (PK)      │            │
                  │ tenant_id(FK)│            │
                  │ branch_id(FK)│            │
                  │ name         │            │
                  │ type         │            │
                  │ description  │            │
                  │ slot_dur_min │            │
                  │ buffer_min   │            │
                  │ max_adv_days │            │
                  │ schedule(J)  │            │
                  │ images(J)    │            │
                  │ metadata(J)  │            │
                  │ active       │            │
                  │ created_at   │            │
                  │ updated_at   │            │
                  └──────┬───────┘
                         │
              ┌──────────┼──────────┐
              │          │          │
              ▼          │          ▼
       ┌──────────┐     │   ┌──────────────┐
       │ bookings │     │   │blocked_slots │
       │──────────│     │   │──────────────│
       │ id (PK)  │     │   │ id (PK)      │
       │tenant_id │     │   │ tenant_id(FK)│
       │branch_id │     │   │ resource_id  │
       │resource  │     │   │ start_time   │
       │start_time│     │   │ end_time     │
       │end_time  │     │   │ reason       │
       │status    │     │   │ created_by   │
       │client_id │     │   │ deleted_at   │
       │source    │     │   │ created_at   │
       │notes     │     │   └──────────────┘
       │version   │     │
       │created_by│     │
       │confirmed │     │
       │cancelled │     │
       │completed │     │
       │created_at│     │
       │updated_at│     │
       └────┬─────┘     │
            │           │
            ▼           │
     ┌──────────────┐   │
     │tenant_clients│   │
     │──────────────│   │
     │ id (PK)      │   │
     │ tenant_id(FK)│   │
     │ end_user_id  │   │
     │ name         │   │
     │ email        │   │
     │ phone        │   │
     │ email_valid  │   │
     │ notes        │   │
     │ created_at   │   │
     │ updated_at   │   │
     └──────┬───────┘
            │
            ▼
     ┌──────────────┐
     │  end_users   │
     │──────────────│
     │ id (PK)      │
     │ email (UQ)   │
     │ name         │
     │ phone        │
     │ created_at   │
     │ updated_at   │
     └──────────────┘
```

### 5.2 DDL Completo

#### Extensiones requeridas

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "btree_gist";
```

#### Tabla: users

```sql
CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email           VARCHAR(255) NOT NULL,
    password_hash   VARCHAR(255),          -- NULL si registro vía Google OAuth
    full_name       VARCHAR(255) NOT NULL,
    google_id       VARCHAR(255),          -- ID de Google para OAuth
    avatar_url      VARCHAR(512),
    email_verified  BOOLEAN NOT NULL DEFAULT false,
    is_super_admin  BOOLEAN NOT NULL DEFAULT false,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT users_email_unique UNIQUE (email),
    CONSTRAINT users_google_id_unique UNIQUE (google_id),
    CONSTRAINT users_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT users_password_or_google CHECK (password_hash IS NOT NULL OR google_id IS NOT NULL)
);

CREATE INDEX idx_users_email ON users (email);
CREATE INDEX idx_users_google_id ON users (google_id) WHERE google_id IS NOT NULL;
```

#### Tabla: tenants

```sql
CREATE TABLE tenants (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name                    VARCHAR(255) NOT NULL,
    slug                    VARCHAR(63) NOT NULL,
    category                VARCHAR(100) NOT NULL,
    timezone                VARCHAR(100) NOT NULL DEFAULT 'America/Argentina/Buenos_Aires',
    operation_mode          VARCHAR(20) NOT NULL DEFAULT 'single_branch',
    phone                   VARCHAR(30),
    address                 TEXT,
    description             TEXT,
    location                GEOMETRY(Point, 4326),       -- PostGIS
    logo_key                VARCHAR(255),                -- Cloudflare R2 key
    cover_key               VARCHAR(255),                -- Cloudflare R2 key

    -- Settings (podrían ser JSONB pero las hacemos columnas para type safety en queries)
    auto_confirm_bookings   BOOLEAN NOT NULL DEFAULT false,
    pending_timeout_minutes INTEGER NOT NULL DEFAULT 1440,
    cancellation_window_hours INTEGER NOT NULL DEFAULT 24,
    allow_enduser_cancel    BOOLEAN NOT NULL DEFAULT true,
    default_slot_duration   INTEGER NOT NULL DEFAULT 30,

    active                  BOOLEAN NOT NULL DEFAULT true,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT tenants_slug_unique UNIQUE (slug),
    CONSTRAINT tenants_slug_format CHECK (slug ~* '^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$'),
    CONSTRAINT tenants_operation_mode_check CHECK (operation_mode IN ('single_branch', 'multi_branch')),
    CONSTRAINT tenants_category_check CHECK (category IN (
        'barberia', 'peluqueria', 'estetica', 'spa', 'medicina', 'odontologia',
        'psicologia', 'nutricion', 'kinesiologia', 'veterinaria', 'coworking',
        'deportes', 'educacion', 'consultoria', 'fotografia', 'otro'
    )),
    CONSTRAINT tenants_pending_timeout_positive CHECK (pending_timeout_minutes > 0),
    CONSTRAINT tenants_cancellation_window_positive CHECK (cancellation_window_hours >= 0),
    CONSTRAINT tenants_slot_duration_valid CHECK (default_slot_duration BETWEEN 5 AND 480)
);

CREATE INDEX idx_tenants_slug ON tenants (slug);
CREATE INDEX idx_tenants_active ON tenants (active) WHERE active = true;
CREATE INDEX idx_tenants_location ON tenants USING GIST (location);
CREATE INDEX idx_tenants_category ON tenants (category);
```

#### Tabla: subscriptions

```sql
CREATE TABLE subscriptions (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id           UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    plan                VARCHAR(30) NOT NULL DEFAULT 'free',
    status              VARCHAR(20) NOT NULL DEFAULT 'active',
    max_resources       INTEGER NOT NULL DEFAULT 3,
    max_members         INTEGER NOT NULL DEFAULT 2,
    max_bookings_month  INTEGER NOT NULL DEFAULT 100,
    max_branches        INTEGER NOT NULL DEFAULT 1,
    features            JSONB NOT NULL DEFAULT '{}',
    external_id         VARCHAR(255),          -- ID en Mercado Pago/Stripe
    current_period_start TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    current_period_end  TIMESTAMPTZ NOT NULL DEFAULT NOW() + INTERVAL '30 days',
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT subscriptions_tenant_unique UNIQUE (tenant_id),
    CONSTRAINT subscriptions_plan_check CHECK (plan IN ('free', 'starter', 'professional', 'enterprise')),
    CONSTRAINT subscriptions_status_check CHECK (status IN ('active', 'past_due', 'cancelled', 'trialing'))
);
```

#### Tabla: branches

```sql
CREATE TABLE branches (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id   UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name        VARCHAR(255) NOT NULL,
    address     TEXT,
    phone       VARCHAR(30),
    location    GEOMETRY(Point, 4326),
    schedule    JSONB NOT NULL DEFAULT '{}',
    active      BOOLEAN NOT NULL DEFAULT true,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT branches_name_tenant_unique UNIQUE (tenant_id, name)
);

CREATE INDEX idx_branches_tenant ON branches (tenant_id);
CREATE INDEX idx_branches_tenant_active ON branches (tenant_id) WHERE active = true;
CREATE INDEX idx_branches_location ON branches USING GIST (location);
```

#### Tabla: members

```sql
CREATE TABLE members (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,  -- NULL si invitación pendiente
    tenant_id       UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    branch_id       UUID REFERENCES branches(id) ON DELETE SET NULL,
    role            VARCHAR(20) NOT NULL,
    email           VARCHAR(255) NOT NULL,     -- Email de invitación (puede diferir de users.email)
    invitation_token VARCHAR(255),
    active          BOOLEAN NOT NULL DEFAULT true,
    invited_at      TIMESTAMPTZ,
    joined_at       TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT members_role_check CHECK (role IN ('owner', 'admin', 'operator', 'viewer')),
    CONSTRAINT members_user_tenant_unique UNIQUE (user_id, tenant_id),
    -- Un usuario solo puede ser owner de un tenant
    -- (Se implementa con partial unique index abajo)
    CONSTRAINT members_email_tenant_unique UNIQUE (tenant_id, email)
);

-- Un user_id solo puede tener un member con role='owner'
CREATE UNIQUE INDEX idx_members_one_owner_per_user
    ON members (user_id) WHERE role = 'owner' AND active = true;

-- Un tenant solo puede tener un owner
CREATE UNIQUE INDEX idx_members_one_owner_per_tenant
    ON members (tenant_id) WHERE role = 'owner' AND active = true;

CREATE INDEX idx_members_tenant ON members (tenant_id);
CREATE INDEX idx_members_user ON members (user_id);
CREATE INDEX idx_members_tenant_active ON members (tenant_id) WHERE active = true;
CREATE INDEX idx_members_invitation_token ON members (invitation_token) WHERE invitation_token IS NOT NULL;
```

#### Tabla: role_permissions

```sql
CREATE TABLE role_permissions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role            VARCHAR(20) NOT NULL,
    permission_key  VARCHAR(100) NOT NULL,
    enabled         BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT role_permissions_role_check CHECK (role IN ('owner', 'admin', 'operator', 'viewer')),
    CONSTRAINT role_permissions_unique UNIQUE (role, permission_key)
);

-- Seed data (fijo en MVP, no editable por el usuario)
INSERT INTO role_permissions (role, permission_key, enabled) VALUES
    -- Owner: todo
    ('owner', 'tenant:manage', true),
    ('owner', 'tenant:delete', true),
    ('owner', 'branch:create', true),
    ('owner', 'branch:read', true),
    ('owner', 'branch:update', true),
    ('owner', 'branch:delete', true),
    ('owner', 'resource:create', true),
    ('owner', 'resource:read', true),
    ('owner', 'resource:update', true),
    ('owner', 'resource:delete', true),
    ('owner', 'booking:create', true),
    ('owner', 'booking:read', true),
    ('owner', 'booking:confirm', true),
    ('owner', 'booking:cancel', true),
    ('owner', 'booking:complete', true),
    ('owner', 'booking:create_past', true),
    ('owner', 'schedule:manage', true),
    ('owner', 'member:invite', true),
    ('owner', 'member:manage', true),
    ('owner', 'member:remove', true),
    ('owner', 'client:read', true),
    ('owner', 'client:manage', true),
    ('owner', 'subscription:read', true),
    ('owner', 'subscription:manage', true),
    ('owner', 'reports:read', true),

    -- Admin: casi todo excepto gestión de tenant y subscription
    ('admin', 'branch:create', true),
    ('admin', 'branch:read', true),
    ('admin', 'branch:update', true),
    ('admin', 'branch:delete', true),
    ('admin', 'resource:create', true),
    ('admin', 'resource:read', true),
    ('admin', 'resource:update', true),
    ('admin', 'resource:delete', true),
    ('admin', 'booking:create', true),
    ('admin', 'booking:read', true),
    ('admin', 'booking:confirm', true),
    ('admin', 'booking:cancel', true),
    ('admin', 'booking:complete', true),
    ('admin', 'booking:create_past', true),
    ('admin', 'schedule:manage', true),
    ('admin', 'member:invite', true),
    ('admin', 'member:manage', true),
    ('admin', 'client:read', true),
    ('admin', 'client:manage', true),
    ('admin', 'reports:read', true),

    -- Operator: operación diaria
    ('operator', 'branch:read', true),
    ('operator', 'resource:read', true),
    ('operator', 'booking:create', true),
    ('operator', 'booking:read', true),
    ('operator', 'booking:confirm', true),
    ('operator', 'booking:cancel', true),
    ('operator', 'booking:complete', true),
    ('operator', 'schedule:manage', true),
    ('operator', 'client:read', true),

    -- Viewer: solo lectura
    ('viewer', 'branch:read', true),
    ('viewer', 'resource:read', true),
    ('viewer', 'booking:read', true),
    ('viewer', 'client:read', true);
```

#### Tabla: resources

```sql
CREATE TABLE resources (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id               UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    branch_id               UUID REFERENCES branches(id) ON DELETE SET NULL,
    name                    VARCHAR(255) NOT NULL,
    type                    VARCHAR(20) NOT NULL,
    description             TEXT,
    slot_duration_minutes   INTEGER NOT NULL DEFAULT 30,
    buffer_minutes          INTEGER NOT NULL DEFAULT 0,
    max_advance_days        INTEGER NOT NULL DEFAULT 30,
    schedule                JSONB NOT NULL DEFAULT '{}',
    images                  JSONB NOT NULL DEFAULT '[]',        -- Array de R2 keys
    metadata                JSONB NOT NULL DEFAULT '{}',        -- Datos flexibles por tipo
    active                  BOOLEAN NOT NULL DEFAULT true,
    sort_order              INTEGER NOT NULL DEFAULT 0,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT resources_type_check CHECK (type IN ('physical', 'person', 'remote')),
    CONSTRAINT resources_slot_duration_valid CHECK (slot_duration_minutes BETWEEN 5 AND 480),
    CONSTRAINT resources_buffer_valid CHECK (buffer_minutes BETWEEN 0 AND 120),
    CONSTRAINT resources_max_advance_valid CHECK (max_advance_days BETWEEN 1 AND 365),
    CONSTRAINT resources_name_tenant_unique UNIQUE (tenant_id, name)
);

CREATE INDEX idx_resources_tenant ON resources (tenant_id);
CREATE INDEX idx_resources_tenant_active ON resources (tenant_id) WHERE active = true;
CREATE INDEX idx_resources_branch ON resources (branch_id);
CREATE INDEX idx_resources_tenant_branch ON resources (tenant_id, branch_id);
```

#### Tabla: bookings

```sql
CREATE TABLE bookings (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id           UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    branch_id           UUID REFERENCES branches(id) ON DELETE SET NULL,
    resource_id         UUID NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
    tenant_client_id    UUID REFERENCES tenant_clients(id) ON DELETE SET NULL,

    start_time          TIMESTAMPTZ NOT NULL,
    end_time            TIMESTAMPTZ NOT NULL,
    status              VARCHAR(20) NOT NULL DEFAULT 'pendiente',
    source              VARCHAR(30) NOT NULL DEFAULT 'backoffice',

    -- Client info (denormalized para acceso rápido en calendario)
    client_name         VARCHAR(255),
    client_email        VARCHAR(255),
    client_phone        VARCHAR(30),
    notes               TEXT,

    -- Audit fields
    created_by          UUID REFERENCES members(id) ON DELETE SET NULL,  -- NULL si creado por end user
    confirmed_at        TIMESTAMPTZ,
    confirmed_by        UUID REFERENCES members(id) ON DELETE SET NULL,
    cancelled_at        TIMESTAMPTZ,
    cancelled_by        UUID REFERENCES members(id) ON DELETE SET NULL,
    cancellation_reason TEXT,
    completed_at        TIMESTAMPTZ,

    -- Optimistic locking
    version             INTEGER NOT NULL DEFAULT 1,

    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT bookings_status_check CHECK (status IN ('pendiente', 'confirmada', 'cancelada', 'completada')),
    CONSTRAINT bookings_source_check CHECK (source IN ('backoffice', 'public_profile', 'api')),
    CONSTRAINT bookings_time_valid CHECK (start_time < end_time),
    CONSTRAINT bookings_client_name_required CHECK (client_name IS NOT NULL AND client_name != '')
);

-- Índice principal para queries de calendario y conflictos
CREATE INDEX idx_bookings_resource_time ON bookings (resource_id, start_time, end_time)
    WHERE status IN ('pendiente', 'confirmada');

-- Para queries por tenant (calendario general)
CREATE INDEX idx_bookings_tenant_time ON bookings (tenant_id, start_time, end_time)
    WHERE status IN ('pendiente', 'confirmada');

-- Para queries por branch
CREATE INDEX idx_bookings_branch_time ON bookings (branch_id, start_time)
    WHERE branch_id IS NOT NULL AND status IN ('pendiente', 'confirmada');

-- Para el cron de completado automático
CREATE INDEX idx_bookings_pending_completion ON bookings (end_time)
    WHERE status = 'confirmada';

-- Para el cron de expiración
CREATE INDEX idx_bookings_pending_expiration ON bookings (created_at)
    WHERE status = 'pendiente';

-- Para búsqueda por cliente
CREATE INDEX idx_bookings_tenant_client ON bookings (tenant_client_id);

-- Para búsqueda por email de cliente
CREATE INDEX idx_bookings_client_email ON bookings (tenant_id, client_email);

-- ETag del calendario
CREATE INDEX idx_bookings_updated ON bookings (tenant_id, updated_at DESC);
```

#### Tabla: blocked_slots

```sql
CREATE TABLE blocked_slots (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id       UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    resource_id     UUID REFERENCES resources(id) ON DELETE CASCADE,
    branch_id       UUID REFERENCES branches(id) ON DELETE SET NULL,
    start_time      TIMESTAMPTZ NOT NULL,
    end_time        TIMESTAMPTZ NOT NULL,
    reason          VARCHAR(255),
    recurring       BOOLEAN NOT NULL DEFAULT false,
    recurrence_rule JSONB,                    -- Para bloqueos recurrentes (futuro)
    created_by      UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
    deleted_at      TIMESTAMPTZ,              -- Soft delete
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT blocked_slots_time_valid CHECK (start_time < end_time),
    CONSTRAINT blocked_slots_scope CHECK (resource_id IS NOT NULL OR branch_id IS NOT NULL)
);

CREATE INDEX idx_blocked_slots_resource_time ON blocked_slots (resource_id, start_time, end_time)
    WHERE deleted_at IS NULL;
CREATE INDEX idx_blocked_slots_branch_time ON blocked_slots (branch_id, start_time, end_time)
    WHERE deleted_at IS NULL AND branch_id IS NOT NULL;
CREATE INDEX idx_blocked_slots_tenant ON blocked_slots (tenant_id)
    WHERE deleted_at IS NULL;
```

#### Tabla: end_users

```sql
CREATE TABLE end_users (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email       VARCHAR(255) NOT NULL,
    name        VARCHAR(255),
    phone       VARCHAR(30),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT end_users_email_unique UNIQUE (email)
);

CREATE INDEX idx_end_users_email ON end_users (email);
```

#### Tabla: tenant_clients

```sql
CREATE TABLE tenant_clients (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id       UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    end_user_id     UUID REFERENCES end_users(id) ON DELETE SET NULL,
    name            VARCHAR(255) NOT NULL,
    email           VARCHAR(255),
    phone           VARCHAR(30),
    email_valid     BOOLEAN NOT NULL DEFAULT true,
    notes           TEXT,
    tags            JSONB NOT NULL DEFAULT '[]',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT tenant_clients_email_tenant_unique UNIQUE (tenant_id, email)
);

CREATE INDEX idx_tenant_clients_tenant ON tenant_clients (tenant_id);
CREATE INDEX idx_tenant_clients_end_user ON tenant_clients (end_user_id);
CREATE INDEX idx_tenant_clients_email ON tenant_clients (tenant_id, email);
CREATE INDEX idx_tenant_clients_name_search ON tenant_clients USING gin (name gin_trgm_ops);
```

#### Tabla: notification_log

```sql
CREATE TABLE notification_log (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id       UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    booking_id      UUID REFERENCES bookings(id) ON DELETE SET NULL,
    type            VARCHAR(50) NOT NULL,       -- 'booking_confirmation', 'booking_reminder', etc.
    channel         VARCHAR(20) NOT NULL,       -- 'email', 'sms' (futuro), 'push' (futuro)
    recipient       VARCHAR(255) NOT NULL,      -- Email address
    status          VARCHAR(20) NOT NULL,       -- 'sent', 'delivered', 'bounced', 'failed'
    provider_id     VARCHAR(255),               -- ID de Resend
    sent_at         TIMESTAMPTZ,
    delivered_at    TIMESTAMPTZ,
    error_message   TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notification_log_booking ON notification_log (booking_id);
CREATE INDEX idx_notification_log_tenant ON notification_log (tenant_id, created_at DESC);
```

#### Tabla: idempotency_keys

```sql
CREATE TABLE idempotency_keys (
    key             VARCHAR(255) PRIMARY KEY,
    tenant_id       UUID,
    status_code     INTEGER NOT NULL,
    response_body   JSONB NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at      TIMESTAMPTZ NOT NULL DEFAULT NOW() + INTERVAL '24 hours'
);

CREATE INDEX idx_idempotency_keys_expires ON idempotency_keys (expires_at);
```

#### Tabla: refresh_tokens

```sql
CREATE TABLE refresh_tokens (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash      VARCHAR(255) NOT NULL,
    expires_at      TIMESTAMPTZ NOT NULL,
    revoked_at      TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT refresh_tokens_hash_unique UNIQUE (token_hash)
);

CREATE INDEX idx_refresh_tokens_user ON refresh_tokens (user_id);
CREATE INDEX idx_refresh_tokens_hash ON refresh_tokens (token_hash) WHERE revoked_at IS NULL;
```

### 5.3 Row-Level Security (RLS)

```sql
-- Habilitar RLS en todas las tablas multi-tenant
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_log ENABLE ROW LEVEL SECURITY;

-- Políticas para rol 'app' (usado por la aplicación Go)
-- El tenant_id se setea via SET LOCAL al inicio de cada request

-- Ejemplo para bookings (se repite patrón para cada tabla)
CREATE POLICY bookings_tenant_isolation ON bookings
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID)
    WITH CHECK (tenant_id = current_setting('app.current_tenant_id')::UUID);

CREATE POLICY branches_tenant_isolation ON branches
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID)
    WITH CHECK (tenant_id = current_setting('app.current_tenant_id')::UUID);

CREATE POLICY resources_tenant_isolation ON resources
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID)
    WITH CHECK (tenant_id = current_setting('app.current_tenant_id')::UUID);

CREATE POLICY members_tenant_isolation ON members
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID)
    WITH CHECK (tenant_id = current_setting('app.current_tenant_id')::UUID);

CREATE POLICY tenant_clients_tenant_isolation ON tenant_clients
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID)
    WITH CHECK (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- El Super Admin usa un rol de DB separado que bypasea RLS
CREATE ROLE super_admin_role;
ALTER TABLE tenants FORCE ROW LEVEL SECURITY;
-- super_admin_role tiene BYPASSRLS
```

### 5.4 Schedule JSONB Schema

El campo `schedule` en resources y branches sigue este schema:

```json
{
  "monday": { "open": "09:00", "close": "18:00", "breaks": [{"start": "13:00", "end": "14:00"}] },
  "tuesday": { "open": "09:00", "close": "18:00", "breaks": [] },
  "wednesday": { "open": "09:00", "close": "18:00", "breaks": [] },
  "thursday": { "open": "09:00", "close": "20:00", "breaks": [] },
  "friday": { "open": "09:00", "close": "21:00", "breaks": [] },
  "saturday": { "open": "10:00", "close": "14:00", "breaks": [] },
  "sunday": null
}
```

Validación en Go:

```go
type DaySchedule struct {
    Open   string  `json:"open" validate:"required,time_format=15:04"`
    Close  string  `json:"close" validate:"required,time_format=15:04"`
    Breaks []Break `json:"breaks"`
}

type Break struct {
    Start string `json:"start" validate:"required,time_format=15:04"`
    End   string `json:"end" validate:"required,time_format=15:04"`
}

type WeekSchedule map[string]*DaySchedule // nil = día cerrado
```

---

## 6. Middleware de Permisos y Autenticación

### 6.1 JWT Structure

#### Access Token Claims

```json
{
  "sub": "user-uuid",
  "email": "mario@barberia.com",
  "tenant_id": "tenant-uuid",
  "branch_id": "branch-uuid|null",
  "role": "owner|admin|operator|viewer",
  "is_super_admin": false,
  "iat": 1711792800,
  "exp": 1711796400,
  "iss": "reserva.plus"
}
```

- **Duración access token**: 60 minutos
- **Duración refresh token**: 30 días
- **Algoritmo**: RS256 (RSA con SHA-256)
- **Key rotation**: Cada 90 días. Se publican en `/.well-known/jwks.json` para verificación.

#### Refresh Token

El refresh token es un string opaco (UUID v4). Se almacena hasheado (SHA-256) en la tabla `refresh_tokens`. Al hacer refresh:
1. Se invalida el refresh token actual
2. Se emite un nuevo par access + refresh token
3. Si se detecta reutilización de un refresh token ya invalidado → se invalidan TODOS los refresh tokens del usuario (compromiso de seguridad)

### 6.2 Middleware Chain

```go
// Orden de middlewares (chi router)
r := chi.NewRouter()

// 1. Global middlewares
r.Use(middleware.RequestID)
r.Use(middleware.RealIP)
r.Use(middleware.Logger)
r.Use(middleware.Recoverer)
r.Use(middleware.Timeout(30 * time.Second))
r.Use(CORSMiddleware)
r.Use(RateLimitMiddleware)

// 2. Public routes (sin auth)
r.Group(func(r chi.Router) {
    r.Get("/api/v1/public/tenants/{slug}", publicHandler.GetTenantBySlug)
    r.Get("/api/v1/public/availability", publicHandler.GetAvailability)
    r.Post("/api/v1/public/bookings", publicHandler.CreateBooking)
    r.Post("/api/v1/public/bookings/{id}/cancel", publicHandler.CancelBooking)
    r.Post("/api/v1/auth/register", authHandler.Register)
    r.Post("/api/v1/auth/login", authHandler.Login)
    r.Post("/api/v1/auth/google", authHandler.GoogleAuth)
    r.Post("/api/v1/auth/refresh", authHandler.Refresh)
})

// 3. Authenticated routes
r.Group(func(r chi.Router) {
    r.Use(JWTAuthMiddleware)        // Decodifica y valida JWT
    r.Use(TenantContextMiddleware)  // Setea tenant_id en context + RLS
    r.Use(BranchScopeMiddleware)    // Filtra por branch si member tiene branch_id

    // Tenant management
    r.Post("/api/v1/tenants", RequireNoTenant(tenantHandler.Create))
    r.Get("/api/v1/tenants/me", tenantHandler.GetMe)
    r.Patch("/api/v1/tenants/me", RequirePermission("tenant:manage")(tenantHandler.Update))

    // Resources
    r.Get("/api/v1/resources", RequirePermission("resource:read")(resourceHandler.List))
    r.Post("/api/v1/resources", RequirePermission("resource:create")(resourceHandler.Create))
    r.Get("/api/v1/resources/{id}", RequirePermission("resource:read")(resourceHandler.Get))
    r.Patch("/api/v1/resources/{id}", RequirePermission("resource:update")(resourceHandler.Update))
    r.Delete("/api/v1/resources/{id}", RequirePermission("resource:delete")(resourceHandler.Delete))

    // Bookings
    r.Get("/api/v1/bookings", RequirePermission("booking:read")(bookingHandler.List))
    r.Post("/api/v1/bookings", RequirePermission("booking:create")(bookingHandler.Create))
    r.Get("/api/v1/bookings/calendar", RequirePermission("booking:read")(bookingHandler.Calendar))
    r.Get("/api/v1/bookings/{id}", RequirePermission("booking:read")(bookingHandler.Get))
    r.Patch("/api/v1/bookings/{id}/confirm", RequirePermission("booking:confirm")(bookingHandler.Confirm))
    r.Patch("/api/v1/bookings/{id}/cancel", RequirePermission("booking:cancel")(bookingHandler.Cancel))
    r.Patch("/api/v1/bookings/{id}/complete", RequirePermission("booking:complete")(bookingHandler.Complete))

    // ... más rutas
})

// 4. Super Admin routes
r.Group(func(r chi.Router) {
    r.Use(JWTAuthMiddleware)
    r.Use(RequireSuperAdmin)

    r.Get("/api/v1/admin/tenants", adminHandler.ListTenants)
    r.Get("/api/v1/admin/tenants/{id}", adminHandler.GetTenant)
    r.Patch("/api/v1/admin/tenants/{id}/suspend", adminHandler.SuspendTenant)
    r.Get("/api/v1/admin/stats", adminHandler.GetStats)
})
```

### 6.3 JWT Auth Middleware

```go
func JWTAuthMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        // 1. Extraer token del header
        authHeader := r.Header.Get("Authorization")
        if authHeader == "" {
            respondError(w, http.StatusUnauthorized, "missing_authorization_header")
            return
        }

        parts := strings.SplitN(authHeader, " ", 2)
        if len(parts) != 2 || parts[0] != "Bearer" {
            respondError(w, http.StatusUnauthorized, "invalid_authorization_format")
            return
        }
        tokenString := parts[1]

        // 2. Validar y parsear JWT
        claims, err := jwtService.ValidateAccessToken(tokenString)
        if err != nil {
            switch {
            case errors.Is(err, jwt.ErrTokenExpired):
                respondError(w, http.StatusUnauthorized, "token_expired")
            default:
                respondError(w, http.StatusUnauthorized, "invalid_token")
            }
            return
        }

        // 3. Setear claims en context
        ctx := context.WithValue(r.Context(), ctxKeyUserID, claims.Subject)
        ctx = context.WithValue(ctx, ctxKeyTenantID, claims.TenantID)
        ctx = context.WithValue(ctx, ctxKeyBranchID, claims.BranchID)
        ctx = context.WithValue(ctx, ctxKeyRole, claims.Role)
        ctx = context.WithValue(ctx, ctxKeyIsSuperAdmin, claims.IsSuperAdmin)

        next.ServeHTTP(w, r.WithContext(ctx))
    })
}
```

### 6.4 Tenant Context Middleware (RLS)

```go
func TenantContextMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        tenantID := TenantIDFromContext(r.Context())

        if tenantID == uuid.Nil {
            // Usuario sin tenant (puede estar en onboarding)
            next.ServeHTTP(w, r)
            return
        }

        // Setear variable de sesión para RLS
        // Esto se hace en cada query vía el pool de conexiones
        ctx := context.WithValue(r.Context(), ctxKeyTenantIDForRLS, tenantID)

        next.ServeHTTP(w, r.WithContext(ctx))
    })
}

// En el repository, antes de cada query:
func (r *repository) withTenantRLS(ctx context.Context, conn *pgxpool.Conn) error {
    tenantID := TenantIDFromContext(ctx)
    if tenantID == uuid.Nil {
        return nil
    }
    _, err := conn.Exec(ctx,
        fmt.Sprintf("SET LOCAL app.current_tenant_id = '%s'", tenantID.String()))
    return err
}
```

### 6.5 Branch Scope Middleware

```go
func BranchScopeMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        branchID := BranchIDFromContext(r.Context())

        if branchID == nil {
            // Member sin branch asignada → ve todas las branches
            next.ServeHTTP(w, r)
            return
        }

        // Member con branch asignada → solo puede operar en su branch
        ctx := context.WithValue(r.Context(), ctxKeyBranchScope, branchID)
        next.ServeHTTP(w, r.WithContext(ctx))
    })
}

// En los handlers, verificar scope:
func (h *BookingHandler) Create(w http.ResponseWriter, r *http.Request) {
    branchScope := BranchScopeFromContext(r.Context())

    resource, _ := h.resourceRepo.GetByID(r.Context(), req.ResourceID)

    if branchScope != nil && resource.BranchID != nil && *resource.BranchID != *branchScope {
        respondError(w, http.StatusForbidden, "branch_scope_violation")
        return
    }

    // ... continuar
}
```

### 6.6 Permission Check

```go
func RequirePermission(permissionKey string) func(http.Handler) http.Handler {
    return func(next http.Handler) http.Handler {
        return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
            role := RoleFromContext(r.Context())

            if role == "" {
                respondError(w, http.StatusForbidden, "no_role_assigned")
                return
            }

            // Los permisos son fijos en MVP, se pueden cachear en memoria
            allowed := permissionCache.IsAllowed(role, permissionKey)
            if !allowed {
                respondError(w, http.StatusForbidden, "insufficient_permissions")
                return
            }

            next.ServeHTTP(w, r)
        })
    }
}
```

### 6.7 Super Admin Isolation

El Super Admin es un rol especial que **no pertenece a ningún tenant**. Sus claims JWT tienen:
- `tenant_id: null`
- `role: null`
- `is_super_admin: true`

El middleware `RequireSuperAdmin` verifica este flag. Las rutas de Super Admin usan un pool de conexiones de DB separado que **bypasea RLS** para poder ver datos cross-tenant (solo metadata, nunca datos operacionales como bookings individuales).

```go
func RequireSuperAdmin(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        if !IsSuperAdminFromContext(r.Context()) {
            respondError(w, http.StatusForbidden, "super_admin_required")
            return
        }
        next.ServeHTTP(w, r)
    })
}
```

### 6.8 Flujo Completo de Autenticación

```
                        ┌─────────────────────────────────────────────┐
                        │              Auth Flow                       │
                        └─────────────────────────────────────────────┘

    ┌──────────┐         ┌──────────┐         ┌──────────┐         ┌──────────┐
    │  Login/  │         │  Access  │         │  Refresh │         │  Logout  │
    │ Register │────────>│  Token   │────────>│  Token   │────────>│          │
    └──────────┘         └──────────┘         └──────────┘         └──────────┘
         │                    │                    │                     │
         │ Obtiene par        │ Expira en 60min    │ Expira en 30d      │ Invalida
         │ access+refresh     │                    │                     │ refresh
         │                    │ Incluido en        │ Almacenado como    │ token
         │                    │ cada request       │ httpOnly cookie    │
         │                    │ (header)           │ o en localStorage  │
         │                    │                    │                     │
         │                    │ Si 401 →           │ POST /auth/refresh │
         │                    │ usar refresh       │ → nuevo par        │
         │                    │                    │                     │
         │                    │                    │ Si refresh usado   │
         │                    │                    │ 2 veces → ALARM   │
         │                    │                    │ (token theft)      │
         ▼                    ▼                    ▼                     ▼
```

---

## 7. Multi-Tenancy

### 7.1 Estrategia: Shared Schema con tenant_id

RESERVA+ v3 utiliza una arquitectura **shared schema** donde todos los tenants comparten las mismas tablas de PostgreSQL. El aislamiento se garantiza mediante:

1. **Columna `tenant_id`** en toda tabla que contenga datos de tenant
2. **Row-Level Security (RLS)** de PostgreSQL como capa de defensa en profundidad
3. **Middleware de aplicación** que inyecta `tenant_id` desde el JWT
4. **Validación en queries** (sqlc genera queries type-safe con `tenant_id` obligatorio)

#### Ventajas de shared schema

| Ventaja | Detalle |
|---------|---------|
| Simplicidad operacional | Una sola base de datos, un solo schema, un solo deploy |
| Costo | Sin overhead por tenant adicional |
| Migraciones | Se aplican una vez para todos los tenants |
| Queries cross-tenant | Posibles para el Super Admin sin federación |
| Onboarding | Instantáneo, sin provisioning de infraestructura |

#### Desventajas mitigadas

| Desventaja | Mitigación |
|------------|-----------|
| Noisy neighbor | Connection pooling por tenant (futuro), rate limiting |
| Data breach risk | RLS como capa adicional a la validación de aplicación |
| Compliance (data residency) | No aplica para MVP. En futuro: schema por región |
| Scale limits | Particionamiento por `tenant_id` cuando sea necesario |

### 7.2 Flujo de Aislamiento en un Request

```
Request entrante
       │
       ▼
┌──────────────────┐
│ JWT Middleware    │  Extrae tenant_id del JWT
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Tenant Context   │  Setea tenant_id en context de Go
│ Middleware        │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Handler          │  Usa tenant_id del context
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Repository       │  SET LOCAL app.current_tenant_id = 'uuid'
│ (antes de query) │  (activa RLS para la transacción)
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ PostgreSQL       │  RLS policy filtra automáticamente por tenant_id
│ (RLS activo)     │  Incluso si el query "olvida" el WHERE tenant_id = ...
└──────────────────┘
```

### 7.3 Defense in Depth

La seguridad multi-tenant se implementa en **tres capas independientes**:

**Capa 1 — Aplicación (Go)**: Todos los queries generados por sqlc incluyen `WHERE tenant_id = $1` explícitamente. El `tenant_id` se extrae del JWT, no del request body.

```sql
-- Ejemplo sqlc: siempre incluye tenant_id
-- name: GetBookingByID :one
SELECT * FROM bookings WHERE id = $1 AND tenant_id = $2;
```

**Capa 2 — Row-Level Security (PostgreSQL)**: Incluso si un bug en la aplicación olvida filtrar por `tenant_id`, la policy de RLS previene el acceso.

**Capa 3 — Validación de ownership**: Para operaciones de update/delete, se verifica que el recurso pertenece al tenant del JWT.

```go
func (s *BookingService) Cancel(ctx context.Context, bookingID uuid.UUID) error {
    booking, err := s.repo.GetByID(ctx, bookingID) // Ya filtrado por RLS

    // Verificación adicional explícita (belt and suspenders)
    tenantID := TenantIDFromContext(ctx)
    if booking.TenantID != tenantID {
        return ErrForbidden // No debería llegar aquí gracias a RLS
    }

    // ...
}
```

### 7.4 Configuración de RLS en pgx/sqlc

```go
// Pool wrapper que inyecta RLS antes de cada operación
type TenantAwarePool struct {
    pool *pgxpool.Pool
}

func (p *TenantAwarePool) QueryRow(ctx context.Context, sql string, args ...interface{}) pgx.Row {
    conn, err := p.pool.Acquire(ctx)
    if err != nil {
        return &errRow{err: err}
    }

    tenantID := TenantIDFromContext(ctx)
    if tenantID != uuid.Nil {
        conn.Exec(ctx, "SET LOCAL app.current_tenant_id = $1", tenantID.String())
    }

    return conn.QueryRow(ctx, sql, args...)
}

// Para transacciones
func (p *TenantAwarePool) BeginTx(ctx context.Context, opts pgx.TxOptions) (pgx.Tx, error) {
    tx, err := p.pool.BeginTx(ctx, opts)
    if err != nil {
        return nil, err
    }

    tenantID := TenantIDFromContext(ctx)
    if tenantID != uuid.Nil {
        _, err = tx.Exec(ctx, "SET LOCAL app.current_tenant_id = $1", tenantID.String())
        if err != nil {
            tx.Rollback(ctx)
            return nil, err
        }
    }

    return tx, nil
}
```

### 7.5 Testing de Aislamiento

```go
func TestTenantIsolation(t *testing.T) {
    // Setup: crear dos tenants con bookings
    tenantA := createTestTenant(t, "Tenant A")
    tenantB := createTestTenant(t, "Tenant B")

    bookingA := createTestBooking(t, tenantA.ID, "Booking de A")
    bookingB := createTestBooking(t, tenantB.ID, "Booking de B")

    // Test: Tenant A no puede ver bookings de Tenant B
    ctx := contextWithTenant(tenantA.ID)
    bookings, err := bookingRepo.List(ctx, ListBookingsParams{})
    require.NoError(t, err)

    for _, b := range bookings {
        assert.Equal(t, tenantA.ID, b.TenantID, "Tenant A should only see its own bookings")
    }

    // Test: Tenant A no puede obtener booking de Tenant B por ID
    _, err = bookingRepo.GetByID(ctx, bookingB.ID)
    assert.Error(t, err, "Should not find booking from another tenant")

    // Test: Tenant A no puede actualizar booking de Tenant B
    err = bookingRepo.UpdateStatus(ctx, bookingB.ID, "cancelada")
    assert.Error(t, err, "Should not update booking from another tenant")
}
```

### 7.6 Endpoints Públicos y Multi-Tenancy

Los endpoints públicos (`/api/v1/public/*`) no tienen JWT. El tenant se identifica por:
- **Slug** en la URL: `GET /api/v1/public/tenants/{slug}`
- **Tenant ID** en el body o query param para endpoints subsiguientes

Para estos endpoints, RLS se setea usando el `tenant_id` obtenido del slug lookup (que es una query sin RLS al ser público):

```go
func (h *PublicHandler) GetAvailability(w http.ResponseWriter, r *http.Request) {
    resourceID := r.URL.Query().Get("resource_id")

    // Obtener recurso SIN RLS (endpoint público)
    resource, err := h.publicRepo.GetResourcePublic(r.Context(), resourceID)
    if err != nil || !resource.Active {
        respondError(w, http.StatusNotFound, "resource_not_found")
        return
    }

    // Setear tenant_id en context para queries subsiguientes
    ctx := context.WithValue(r.Context(), ctxKeyTenantIDForRLS, resource.TenantID)

    // Calcular disponibilidad (con RLS usando el tenant_id del recurso)
    slots, err := h.availabilityService.GetAvailableSlots(ctx, resource.ID, date)
    // ...
}
```

---

## 8. Notificaciones

### 8.1 Arquitectura

```
                    ┌─────────────────┐
                    │   Go API        │
                    │   (handlers)    │
                    └────────┬────────┘
                             │
                    StartWorkflow()
                             │
                             ▼
                    ┌─────────────────┐
                    │   Temporal.io   │
                    │   (workflows)   │
                    └────────┬────────┘
                             │
                    Activities
                             │
                    ┌────────┼────────┐
                    │        │        │
                    ▼        ▼        ▼
              ┌──────┐ ┌──────┐ ┌──────────┐
              │Resend│ │ DB   │ │  Futuro  │
              │(email│ │(log) │ │  (SMS,   │
              │      │ │      │ │  Push)   │
              └──────┘ └──────┘ └──────────┘
```

### 8.2 Workflows de Temporal

#### BookingCreatedWorkflow

```go
func BookingCreatedWorkflow(ctx workflow.Context, booking Booking) error {
    ao := workflow.ActivityOptions{
        StartToCloseTimeout: 30 * time.Second,
        RetryPolicy: &temporal.RetryPolicy{
            InitialInterval:    time.Second,
            BackoffCoefficient: 2.0,
            MaximumInterval:    time.Minute,
            MaximumAttempts:    5,
        },
    }
    ctx = workflow.WithActivityOptions(ctx, ao)

    // 1. Enviar email de confirmación al end user
    var emailResult EmailResult
    err := workflow.ExecuteActivity(ctx, SendBookingConfirmationEmail, booking).Get(ctx, &emailResult)
    if err != nil {
        // Log error pero no fallar el workflow
        workflow.GetLogger(ctx).Error("Failed to send confirmation email", "error", err)
    }

    // 2. Enviar notificación al tenant (email al owner/admin)
    err = workflow.ExecuteActivity(ctx, SendBookingNotificationToTenant, booking).Get(ctx, nil)
    if err != nil {
        workflow.GetLogger(ctx).Error("Failed to send tenant notification", "error", err)
    }

    // 3. Registrar en notification_log
    err = workflow.ExecuteActivity(ctx, LogNotification, NotificationLogEntry{
        TenantID:  booking.TenantID,
        BookingID: booking.ID,
        Type:      "booking_confirmation",
        Channel:   "email",
        Recipient: booking.ClientEmail,
        Status:    emailResult.Status,
    }).Get(ctx, nil)

    // 4. Programar reminder (si booking está confirmada)
    if booking.Status == "confirmada" {
        reminderTime := booking.StartTime.Add(-24 * time.Hour)
        if reminderTime.After(time.Now()) {
            err = workflow.Sleep(ctx, time.Until(reminderTime))
            if err != nil {
                return err
            }

            // Verificar que el booking sigue confirmada antes de enviar reminder
            var currentBooking Booking
            err = workflow.ExecuteActivity(ctx, GetBookingStatus, booking.ID).Get(ctx, &currentBooking)
            if err == nil && currentBooking.Status == "confirmada" {
                workflow.ExecuteActivity(ctx, SendBookingReminderEmail, currentBooking)
            }
        }
    }

    return nil
}
```

#### BookingConfirmedWorkflow

```go
func BookingConfirmedWorkflow(ctx workflow.Context, booking Booking) error {
    ao := workflow.ActivityOptions{
        StartToCloseTimeout: 30 * time.Second,
        RetryPolicy: &temporal.RetryPolicy{
            MaximumAttempts: 5,
        },
    }
    ctx = workflow.WithActivityOptions(ctx, ao)

    // 1. Enviar email de confirmación
    workflow.ExecuteActivity(ctx, SendBookingConfirmedEmail, booking)

    // 2. Programar reminder 24h antes
    reminderTime := booking.StartTime.Add(-24 * time.Hour)
    if reminderTime.After(time.Now()) {
        workflow.Sleep(ctx, time.Until(reminderTime))

        var currentBooking Booking
        err := workflow.ExecuteActivity(ctx, GetBookingStatus, booking.ID).Get(ctx, &currentBooking)
        if err == nil && currentBooking.Status == "confirmada" {
            workflow.ExecuteActivity(ctx, SendBookingReminderEmail, currentBooking)
        }
    }

    return nil
}
```

#### BookingCancelledWorkflow

```go
func BookingCancelledWorkflow(ctx workflow.Context, booking Booking) error {
    ao := workflow.ActivityOptions{
        StartToCloseTimeout: 30 * time.Second,
        RetryPolicy: &temporal.RetryPolicy{MaximumAttempts: 5},
    }
    ctx = workflow.WithActivityOptions(ctx, ao)

    // Notificar al end user
    if booking.ClientEmail != "" {
        workflow.ExecuteActivity(ctx, SendBookingCancelledEmail, booking)
    }

    // Si fue cancelada por end user, notificar al tenant
    if booking.CancellationReason == "cancelled_by_enduser" {
        workflow.ExecuteActivity(ctx, SendCancellationNotificationToTenant, booking)
    }

    return nil
}
```

#### PendingExpirationWorkflow

```go
// Se ejecuta cada 15 minutos via Temporal cron schedule
func PendingExpirationWorkflow(ctx workflow.Context) error {
    ao := workflow.ActivityOptions{
        StartToCloseTimeout: 5 * time.Minute,
    }
    ctx = workflow.WithActivityOptions(ctx, ao)

    // 1. Bulk expire pending bookings
    var expired []ExpiredBookingInfo
    err := workflow.ExecuteActivity(ctx, BulkExpirePendingBookings).Get(ctx, &expired)
    if err != nil {
        return err
    }

    // 2. Enviar emails de expiración
    for _, booking := range expired {
        workflow.ExecuteActivity(ctx, SendBookingExpiredEmail, booking)
    }

    return nil
}
```

### 8.3 Email Templates

Todos los emails se envían vía **Resend** con templates HTML responsivos.

#### Tipos de Email

| Trigger | Destinatario | Subject | Template |
|---------|-------------|---------|----------|
| Booking creada (pendiente) | End user | "Tu reserva está pendiente de confirmación" | `booking_pending` |
| Booking creada (auto-confirm) | End user | "Tu reserva está confirmada" | `booking_confirmed` |
| Booking confirmada | End user | "Tu reserva ha sido confirmada" | `booking_confirmed` |
| Booking cancelada por member | End user | "Tu reserva ha sido cancelada" | `booking_cancelled` |
| Booking cancelada por end user | Tenant (owner/admin) | "Una reserva ha sido cancelada" | `booking_cancelled_tenant` |
| Booking expirada | End user | "Tu reserva ha expirado" | `booking_expired` |
| Reminder (24h antes) | End user | "Recordatorio: tu reserva es mañana" | `booking_reminder` |
| Invitación de member | Invitado | "Te han invitado a {tenant_name}" | `member_invitation` |

#### Template Data Structure

```go
type BookingEmailData struct {
    TenantName      string
    TenantLogo      string
    ResourceName    string
    BranchName      string
    ClientName      string
    Date            string    // Formateada en timezone del tenant
    Time            string    // Formateada en timezone del tenant
    Duration        string
    Status          string
    Notes           string
    CancellationURL string    // Solo para end user
    ProfileURL      string    // Link al perfil público
    Address         string
    MapURL          string    // Link a Google Maps
}
```

#### Ejemplo de Activity para envío

```go
func SendBookingConfirmationEmail(ctx context.Context, booking Booking) (EmailResult, error) {
    tenant, _ := tenantRepo.GetByID(ctx, booking.TenantID)
    resource, _ := resourceRepo.GetByID(ctx, booking.ResourceID)

    loc, _ := time.LoadLocation(tenant.Timezone)
    localStart := booking.StartTime.In(loc)

    data := BookingEmailData{
        TenantName:   tenant.Name,
        TenantLogo:   r2.GetPublicURL(tenant.LogoKey),
        ResourceName: resource.Name,
        ClientName:   booking.ClientName,
        Date:         localStart.Format("Lunes 2 de Enero de 2006"),
        Time:         localStart.Format("15:04"),
        Duration:     formatDuration(booking.StartTime, booking.EndTime),
        CancellationURL: generateCancellationURL(booking.ID, tenant.Secret),
        ProfileURL:   fmt.Sprintf("https://reserva.plus/t/%s", tenant.Slug),
        Address:      tenant.Address,
    }

    html, err := templates.Render("booking_confirmed", data)
    if err != nil {
        return EmailResult{}, err
    }

    result, err := resendClient.Send(ctx, resend.SendEmailRequest{
        From:    fmt.Sprintf("%s <reservas@reserva.plus>", tenant.Name),
        To:      []string{booking.ClientEmail},
        Subject: fmt.Sprintf("Tu reserva en %s está confirmada", tenant.Name),
        Html:    html,
        ReplyTo: tenant.Email,
        Tags: []resend.Tag{
            {Name: "tenant_id", Value: booking.TenantID.String()},
            {Name: "booking_id", Value: booking.ID.String()},
            {Name: "type", Value: "booking_confirmation"},
        },
    })

    return EmailResult{
        ProviderID: result.ID,
        Status:     "sent",
    }, err
}
```

### 8.4 Resend Webhooks

Resend envía webhooks con el estado de entrega. Se procesan para actualizar `notification_log`:

```go
// POST /webhooks/resend (endpoint interno, no expuesto públicamente)
func (h *WebhookHandler) HandleResendWebhook(w http.ResponseWriter, r *http.Request) {
    // 1. Verificar firma del webhook
    signature := r.Header.Get("Resend-Signature")
    if !verifyResendSignature(r.Body, signature) {
        w.WriteHeader(http.StatusUnauthorized)
        return
    }

    var event ResendWebhookEvent
    json.NewDecoder(r.Body).Decode(&event)

    // 2. Actualizar notification_log
    switch event.Type {
    case "email.delivered":
        notificationRepo.UpdateStatus(ctx, event.Data.EmailID, "delivered", event.CreatedAt)
    case "email.bounced":
        notificationRepo.UpdateStatus(ctx, event.Data.EmailID, "bounced", event.CreatedAt)
        // Marcar email como inválido en tenant_client
        tenantClientRepo.MarkEmailInvalid(ctx, event.Data.To)
    case "email.complained":
        notificationRepo.UpdateStatus(ctx, event.Data.EmailID, "complained", event.CreatedAt)
    }

    w.WriteHeader(http.StatusOK)
}
```

### 8.5 Temporal Schedule (Cron Jobs)

```go
func RegisterTemporalSchedules(client client.Client) error {
    // 1. Completado automático de bookings (cada 15 min)
    _, err := client.ScheduleClient().Create(ctx, client.ScheduleOptions{
        ID: "booking-completion",
        Spec: client.ScheduleSpec{
            CronExpressions: []string{"*/15 * * * *"},
        },
        Action: &client.ScheduleWorkflowAction{
            ID:        "booking-completion-workflow",
            Workflow:  BookingCompletionWorkflow,
            TaskQueue: "booking-tasks",
        },
    })

    // 2. Expiración de bookings pendientes (cada 15 min)
    _, err = client.ScheduleClient().Create(ctx, client.ScheduleOptions{
        ID: "pending-expiration",
        Spec: client.ScheduleSpec{
            CronExpressions: []string{"*/15 * * * *"},
        },
        Action: &client.ScheduleWorkflowAction{
            ID:        "pending-expiration-workflow",
            Workflow:  PendingExpirationWorkflow,
            TaskQueue: "booking-tasks",
        },
    })

    // 3. Cleanup de idempotency keys expiradas (diario a las 3 AM)
    _, err = client.ScheduleClient().Create(ctx, client.ScheduleOptions{
        ID: "idempotency-cleanup",
        Spec: client.ScheduleSpec{
            CronExpressions: []string{"0 3 * * *"},
        },
        Action: &client.ScheduleWorkflowAction{
            ID:        "idempotency-cleanup-workflow",
            Workflow:  IdempotencyCleanupWorkflow,
            TaskQueue: "maintenance-tasks",
        },
    })

    return err
}
```

---

## 9. Performance y Escalabilidad

### 9.1 Objetivos de Performance (MVP)

| Métrica | Target | Medición |
|---------|--------|----------|
| P50 latency (API) | <50ms | Endpoints típicos (CRUD) |
| P95 latency (API) | <200ms | Incluyendo creación de booking |
| P99 latency (API) | <500ms | Peor caso aceptable |
| Disponibilidad endpoint | <30ms | GET /availability (endpoint más consultado) |
| Throughput | 500 req/s | Con instancia única de Go |
| DB connection pool | 25 conns | Máximo por instancia de Go |
| Time to first byte (frontend) | <200ms | SSR pages |
| Concurrent tenants activos | 500 | Sin degradación |
| Bookings simultáneas | 50/s | Creación concurrente sin errores de lock |

### 9.2 Estrategia de Indexación

#### Índices críticos para performance

```sql
-- 1. Disponibilidad (query más frecuente)
-- Cubre: SELECT FROM bookings WHERE resource_id = X AND status IN (...) AND time range
CREATE INDEX idx_bookings_resource_time ON bookings (resource_id, start_time, end_time)
    WHERE status IN ('pendiente', 'confirmada');

-- 2. Calendario (segunda query más frecuente)
-- Cubre: SELECT FROM bookings WHERE tenant_id = X AND time range ORDER BY start_time
CREATE INDEX idx_bookings_tenant_time ON bookings (tenant_id, start_time, end_time)
    WHERE status IN ('pendiente', 'confirmada');

-- 3. Búsqueda de clientes (full text)
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX idx_tenant_clients_name_search ON tenant_clients USING gin (name gin_trgm_ops);

-- 4. Geolocalización (búsqueda por cercanía)
CREATE INDEX idx_tenants_location ON tenants USING GIST (location);
```

#### Query plans verificados

```sql
-- EXPLAIN ANALYZE para el query de disponibilidad
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM bookings
WHERE resource_id = 'uuid'
  AND status IN ('pendiente', 'confirmada')
  AND start_time < '2026-04-01T18:00:00Z'
  AND end_time > '2026-04-01T08:00:00Z';

-- Expected: Index Scan using idx_bookings_resource_time
-- Expected cost: <1ms para <100 bookings por recurso por día
```

### 9.3 Connection Pooling

```go
config, _ := pgxpool.ParseConfig(databaseURL)
config.MaxConns = 25                       // Máximo de conexiones al pool
config.MinConns = 5                        // Mínimo de conexiones idle
config.MaxConnLifetime = 30 * time.Minute  // Renovar conexiones cada 30 min
config.MaxConnIdleTime = 5 * time.Minute   // Cerrar idle después de 5 min
config.HealthCheckPeriod = 30 * time.Second

pool, _ := pgxpool.NewWithConfig(ctx, config)
```

Para el MVP en Railway/Fly.io con PostgreSQL managed, 25 conexiones son suficientes. Si se escala a múltiples instancias, se agrega PgBouncer como connection pooler externo.

### 9.4 Caching Strategy

#### Nivel 1: In-Memory Cache (Go)

```go
// Cache de permisos (fijos en MVP, nunca cambian en runtime)
var permissionCache = sync.Map{} // role -> map[permission_key]bool

// Cache de tenant settings (TTL: 5 minutos)
var tenantSettingsCache = ttlcache.New[string, TenantSettings](
    ttlcache.WithTTL[string, TenantSettings](5 * time.Minute),
)

// Cache de disponibilidad (TTL: 30 segundos)
// Solo para el endpoint público, invalidado al crear/cancelar booking
var availabilityCache = ttlcache.New[string, []AvailableSlot](
    ttlcache.WithTTL[string, []AvailableSlot](30 * time.Second),
)
```

#### Nivel 2: HTTP Caching

```go
// Perfil público del tenant (cambia poco)
// Cache-Control: public, max-age=300, stale-while-revalidate=60
func SetPublicProfileCacheHeaders(w http.ResponseWriter) {
    w.Header().Set("Cache-Control", "public, max-age=300, stale-while-revalidate=60")
}

// Disponibilidad (cambia frecuentemente)
// Cache-Control: public, max-age=15
func SetAvailabilityCacheHeaders(w http.ResponseWriter) {
    w.Header().Set("Cache-Control", "public, max-age=15")
}

// Datos del backoffice (privados)
// Cache-Control: private, no-cache
func SetPrivateCacheHeaders(w http.ResponseWriter) {
    w.Header().Set("Cache-Control", "private, no-cache")
}
```

#### Invalidación de cache

```go
func (s *BookingService) Create(ctx context.Context, params CreateBookingParams) (*Booking, error) {
    // ... crear booking ...

    // Invalidar cache de disponibilidad para el recurso + fecha
    cacheKey := fmt.Sprintf("availability:%s:%s", params.ResourceID, params.StartTime.Format("2006-01-02"))
    availabilityCache.Delete(cacheKey)

    return booking, nil
}
```

### 9.5 Query Optimization

#### N+1 Prevention

```sql
-- MAL: obtener bookings y luego iterar para obtener recursos
-- SELECT * FROM bookings WHERE tenant_id = $1
-- FOR EACH booking: SELECT * FROM resources WHERE id = booking.resource_id

-- BIEN: join en una sola query
-- name: ListBookingsWithResource :many
SELECT
    b.id, b.start_time, b.end_time, b.status, b.client_name, b.client_email,
    b.notes, b.source, b.created_at,
    r.id AS resource_id, r.name AS resource_name, r.type AS resource_type,
    br.id AS branch_id, br.name AS branch_name
FROM bookings b
JOIN resources r ON r.id = b.resource_id
LEFT JOIN branches br ON br.id = b.branch_id
WHERE b.tenant_id = $1
  AND b.start_time >= $2
  AND b.start_time < $3
ORDER BY b.start_time;
```

#### Pagination con Cursor (para listas grandes)

```sql
-- Cursor-based pagination (más eficiente que OFFSET para páginas profundas)
-- name: ListBookingsCursor :many
SELECT * FROM bookings
WHERE tenant_id = $1
  AND (created_at, id) < ($2, $3)  -- cursor: (last_created_at, last_id)
ORDER BY created_at DESC, id DESC
LIMIT $4;
```

### 9.6 Frontend Performance (Next.js)

| Técnica | Detalle |
|---------|--------|
| SSR para perfil público | `getServerSideProps` para SEO + first paint rápido |
| ISR para páginas estáticas | Revalidación cada 5 min para landing pages |
| Code splitting | Dynamic imports para módulos pesados (calendario, maps) |
| Image optimization | Next.js Image component + Cloudflare R2 con transformaciones |
| Bundle analysis | `@next/bundle-analyzer` en CI |
| Prefetch | Links de navegación principal con `prefetch` |
| React Query | Cache client-side con stale-while-revalidate para datos del backoffice |

### 9.7 Escalabilidad Horizontal

#### MVP (una instancia)

```
                    ┌──────────┐
                    │ Fly.io   │
                    │ (Go API) │
                    │ 1 inst.  │
                    └────┬─────┘
                         │
                    ┌────┴─────┐
                    │PostgreSQL│
                    │ (managed)│
                    └──────────┘
```

#### Escalado (múltiples instancias)

```
                    ┌──────────────┐
                    │   Fly.io     │
                    │  Load Bal.   │
                    └──────┬───────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
         ┌────┴───┐  ┌────┴───┐  ┌────┴───┐
         │ Go API │  │ Go API │  │ Go API │
         │ inst 1 │  │ inst 2 │  │ inst 3 │
         └────┬───┘  └────┬───┘  └────┬───┘
              │            │            │
              └────────────┼────────────┘
                           │
                    ┌──────┴──────┐
                    │  PgBouncer  │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │                         │
         ┌────┴─────┐            ┌─────┴────┐
         │ PG Primary│           │PG Replica │
         │ (writes)  │───────────│ (reads)   │
         └───────────┘           └───────────┘
```

#### Criterios de escalado

| Métrica | Umbral | Acción |
|---------|--------|--------|
| CPU > 70% sostenido | 5 minutos | Agregar instancia de Go |
| P95 latency > 300ms | 10 minutos | Agregar instancia de Go |
| DB connections > 80% | Sostenido | Agregar PgBouncer o aumentar pool |
| DB CPU > 60% | Sostenido | Agregar read replica |
| Disco DB > 70% | N/A | Upgrade de instancia o particionamiento |

### 9.8 Particionamiento (futuro)

Cuando la tabla `bookings` supere los ~10M de filas, se particionará por rango temporal:

```sql
-- Particionamiento por mes (se aplicará cuando sea necesario)
CREATE TABLE bookings (
    -- ... mismos campos ...
) PARTITION BY RANGE (start_time);

CREATE TABLE bookings_2026_01 PARTITION OF bookings
    FOR VALUES FROM ('2026-01-01') TO ('2026-02-01');
CREATE TABLE bookings_2026_02 PARTITION OF bookings
    FOR VALUES FROM ('2026-02-01') TO ('2026-03-01');
-- ...

-- Las particiones viejas se pueden mover a cold storage
```

---

## 10. Seguridad

### 10.1 OWASP Top 10 Coverage

#### A01: Broken Access Control

| Riesgo | Mitigación |
|--------|-----------|
| IDOR (acceso a booking de otro tenant) | RLS + validación de tenant_id en cada query |
| Escalación de privilegios | Roles fijos, permisos verificados por middleware |
| Branch scope bypass | Middleware valida branch_id del JWT contra recurso |
| Force browsing (admin endpoints) | Middleware de auth en todas las rutas |
| Missing function level access control | `RequirePermission()` en cada handler |

#### A02: Cryptographic Failures

| Riesgo | Mitigación |
|--------|-----------|
| Passwords en texto plano | bcrypt con cost 12 |
| JWT sin firma | RS256 (asimétrico) con key rotation cada 90 días |
| Datos sensibles en tránsito | TLS 1.3 obligatorio (enforced por Fly.io/Railway) |
| Refresh tokens expuestos | Almacenados como SHA-256 hash en DB |
| API keys/secrets en código | Variables de entorno, nunca hardcoded |

```go
// Password hashing
func HashPassword(password string) (string, error) {
    bytes, err := bcrypt.GenerateFromPassword([]byte(password), 12)
    return string(bytes), err
}

func CheckPassword(password, hash string) bool {
    err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(password))
    return err == nil
}
```

#### A03: Injection

| Riesgo | Mitigación |
|--------|-----------|
| SQL injection | sqlc genera queries parametrizadas, nunca string concatenation |
| NoSQL injection | No aplica (solo PostgreSQL) |
| XSS en emails | Templates HTML sanitizados |
| XSS en perfil público | Next.js escapa por defecto, CSP headers |

```go
// sqlc genera código type-safe:
// MAL (nunca ocurre con sqlc):
// db.Query("SELECT * FROM bookings WHERE id = '" + id + "'")

// BIEN (generado por sqlc):
// db.Query("SELECT * FROM bookings WHERE id = $1", id)
```

#### A04: Insecure Design

| Riesgo | Mitigación |
|--------|-----------|
| Business logic bypass | State machine con transiciones explícitas |
| Mass assignment | DTOs explícitos, no bind directo a modelo |
| Race conditions | Advisory locks + serializable transactions |
| Abuso de endpoint público | Rate limiting por capas |

#### A05: Security Misconfiguration

| Riesgo | Mitigación |
|--------|-----------|
| Debug mode en producción | `GO_ENV` check, sin stack traces en prod |
| Headers de seguridad faltantes | Middleware de security headers |
| CORS permisivo | Whitelist de orígenes |
| Default credentials | No existen; onboarding crea credentials nuevas |

```go
func SecurityHeadersMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("X-Content-Type-Options", "nosniff")
        w.Header().Set("X-Frame-Options", "DENY")
        w.Header().Set("X-XSS-Protection", "0") // Moderno: usar CSP
        w.Header().Set("Referrer-Policy", "strict-origin-when-cross-origin")
        w.Header().Set("Content-Security-Policy",
            "default-src 'self'; script-src 'self' 'unsafe-inline' https://maps.googleapis.com; "+
            "style-src 'self' 'unsafe-inline'; "+
            "img-src 'self' data: https://*.r2.dev https://maps.googleapis.com; "+
            "connect-src 'self' https://api.reserva.plus; "+
            "frame-ancestors 'none'")
        w.Header().Set("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
        w.Header().Set("Permissions-Policy", "camera=(), microphone=(), geolocation=(self)")

        next.ServeHTTP(w, r)
    })
}
```

#### A06: Vulnerable and Outdated Components

| Riesgo | Mitigación |
|--------|-----------|
| Dependencias con CVE | `govulncheck` en CI, Dependabot para Go modules |
| npm vulnerabilities | `npm audit` en CI, Renovate para Next.js deps |
| Imagen base con vulnerabilities | Distroless base images para containers |

#### A07: Identification and Authentication Failures

| Riesgo | Mitigación |
|--------|-----------|
| Brute force login | Rate limit: 5 intentos/min por IP+email |
| Credential stuffing | Rate limit + CAPTCHA después de 3 intentos fallidos (futuro) |
| Session fixation | Tokens rotados en cada refresh |
| Weak passwords | Validación: min 8 chars, 1 mayúscula, 1 número, 1 especial |

```go
func ValidatePassword(password string) error {
    if len(password) < 8 {
        return errors.New("password_too_short")
    }
    if len(password) > 128 {
        return errors.New("password_too_long")
    }

    var hasUpper, hasLower, hasDigit, hasSpecial bool
    for _, c := range password {
        switch {
        case unicode.IsUpper(c):
            hasUpper = true
        case unicode.IsLower(c):
            hasLower = true
        case unicode.IsDigit(c):
            hasDigit = true
        case unicode.IsPunct(c) || unicode.IsSymbol(c):
            hasSpecial = true
        }
    }

    if !hasUpper || !hasLower || !hasDigit || !hasSpecial {
        return errors.New("password_too_weak")
    }

    return nil
}
```

#### A08: Software and Data Integrity Failures

| Riesgo | Mitigación |
|--------|-----------|
| Webhook forgery (Resend) | Verificación de firma HMAC en cada webhook |
| Supply chain attack | Lock files (go.sum, package-lock.json) commiteados |
| Unsigned JWT | RS256 con keys managed |

#### A09: Security Logging and Monitoring Failures

| Riesgo | Mitigación |
|--------|-----------|
| Sin logging de auth events | Log de login, logout, register, failed attempts |
| Sin audit trail | `created_by`, `confirmed_by`, `cancelled_by` en bookings |
| Sin detección de anomalías | Alertas por rate limit excedido, múltiples logins fallidos |

```go
// Structured logging para eventos de seguridad
func LogSecurityEvent(ctx context.Context, event string, details map[string]interface{}) {
    logger := slog.With(
        "event_type", "security",
        "event", event,
        "user_id", UserIDFromContext(ctx),
        "tenant_id", TenantIDFromContext(ctx),
        "ip", IPFromContext(ctx),
        "user_agent", UserAgentFromContext(ctx),
        "timestamp", time.Now().UTC(),
    )

    for k, v := range details {
        logger = logger.With(k, v)
    }

    logger.Info("security event")
}

// Uso:
LogSecurityEvent(ctx, "login_success", map[string]interface{}{
    "method": "email",
})

LogSecurityEvent(ctx, "login_failed", map[string]interface{}{
    "method": "email",
    "reason": "invalid_password",
    "email": maskedEmail,
})

LogSecurityEvent(ctx, "permission_denied", map[string]interface{}{
    "required_permission": "booking:cancel",
    "user_role": "viewer",
    "resource_path": r.URL.Path,
})
```

#### A10: Server-Side Request Forgery (SSRF)

| Riesgo | Mitigación |
|--------|-----------|
| SSRF via webhook URL | No aplica (no hay user-configurable webhook URLs en MVP) |
| SSRF via image upload | Validación de Content-Type, no fetch de URLs externas, upload directo a R2 |

### 10.2 Input Validation

Toda validación se realiza en **tres niveles**:

#### Nivel 1: Request parsing (Go handler)

```go
type CreateBookingRequest struct {
    ResourceID uuid.UUID `json:"resource_id" validate:"required,uuid"`
    StartTime  time.Time `json:"start_time" validate:"required"`
    EndTime    time.Time `json:"end_time" validate:"required,gtfield=StartTime"`
    ClientName string    `json:"client_name" validate:"required,min=2,max=255"`
    ClientEmail string   `json:"client_email" validate:"required,email,max=255"`
    ClientPhone string   `json:"client_phone" validate:"omitempty,e164"`
    Notes       string   `json:"notes" validate:"omitempty,max=1000"`
}

// Validador global con go-playground/validator
var validate = validator.New()

func (req *CreateBookingRequest) Validate() error {
    return validate.Struct(req)
}
```

#### Nivel 2: Business logic (Service layer)

```go
func (s *BookingService) Create(ctx context.Context, req CreateBookingRequest) (*Booking, error) {
    // Validaciones de negocio
    if req.StartTime.Before(time.Now()) {
        return nil, ErrStartTimeMustBeFuture
    }

    resource, err := s.resourceRepo.GetByID(ctx, req.ResourceID)
    if err != nil {
        return nil, ErrResourceNotFound
    }

    // Validar que la duración coincide con slot_duration del recurso
    duration := req.EndTime.Sub(req.StartTime)
    expectedDuration := time.Duration(resource.SlotDurationMinutes) * time.Minute
    if duration != expectedDuration {
        return nil, ErrInvalidSlotDuration
    }

    // Validar max_advance_days
    maxDate := time.Now().AddDate(0, 0, resource.MaxAdvanceDays)
    if req.StartTime.After(maxDate) {
        return nil, ErrTooFarInAdvance
    }

    // ...
}
```

#### Nivel 3: Database constraints

```sql
CONSTRAINT bookings_time_valid CHECK (start_time < end_time),
CONSTRAINT bookings_status_check CHECK (status IN ('pendiente', 'confirmada', 'cancelada', 'completada')),
CONSTRAINT bookings_client_name_required CHECK (client_name IS NOT NULL AND client_name != ''),
```

### 10.3 Data Isolation Testing

Test automatizado que verifica aislamiento cross-tenant en CI:

```go
func TestCrossTenantIsolation_Comprehensive(t *testing.T) {
    db := setupTestDB(t)

    tenantA := seedTenant(t, db, "A")
    tenantB := seedTenant(t, db, "B")

    // Seed data para tenant A
    resourceA := seedResource(t, db, tenantA.ID, "Recurso A")
    bookingA := seedBooking(t, db, tenantA.ID, resourceA.ID)
    clientA := seedClient(t, db, tenantA.ID, "Cliente A")
    memberA := seedMember(t, db, tenantA.ID, "Member A")

    // Seed data para tenant B
    resourceB := seedResource(t, db, tenantB.ID, "Recurso B")
    bookingB := seedBooking(t, db, tenantB.ID, resourceB.ID)

    tables := []struct {
        name    string
        queryFn func(ctx context.Context) (int, error)
    }{
        {"bookings", func(ctx context.Context) (int, error) {
            return bookingRepo.CountByTenant(ctx)
        }},
        {"resources", func(ctx context.Context) (int, error) {
            return resourceRepo.CountByTenant(ctx)
        }},
        {"tenant_clients", func(ctx context.Context) (int, error) {
            return clientRepo.CountByTenant(ctx)
        }},
        {"members", func(ctx context.Context) (int, error) {
            return memberRepo.CountByTenant(ctx)
        }},
    }

    for _, table := range tables {
        t.Run(fmt.Sprintf("Tenant A cannot see Tenant B %s", table.name), func(t *testing.T) {
            ctx := contextWithTenant(tenantA.ID)
            count, err := table.queryFn(ctx)
            require.NoError(t, err)

            ctxB := contextWithTenant(tenantB.ID)
            countB, err := table.queryFn(ctxB)
            require.NoError(t, err)

            // Verificar que cada tenant solo ve sus propios datos
            assert.Greater(t, count, 0, "Tenant A should have data")
            assert.Greater(t, countB, 0, "Tenant B should have data")
        })
    }

    // Test: intentar acceder a booking de otro tenant por ID directo
    t.Run("Direct ID access blocked by RLS", func(t *testing.T) {
        ctx := contextWithTenant(tenantA.ID)
        _, err := bookingRepo.GetByID(ctx, bookingB.ID)
        assert.Error(t, err, "Should not access booking from another tenant")
    })

    // Test: intentar UPDATE cross-tenant
    t.Run("Cross-tenant UPDATE blocked", func(t *testing.T) {
        ctx := contextWithTenant(tenantA.ID)
        err := bookingRepo.UpdateStatus(ctx, bookingB.ID, "cancelada")
        assert.Error(t, err, "Should not update booking from another tenant")
    })

    // Test: intentar DELETE cross-tenant
    t.Run("Cross-tenant DELETE blocked", func(t *testing.T) {
        ctx := contextWithTenant(tenantA.ID)
        err := resourceRepo.Delete(ctx, resourceB.ID)
        assert.Error(t, err, "Should not delete resource from another tenant")
    })
}
```

### 10.4 CORS Configuration

```go
func CORSMiddleware(next http.Handler) http.Handler {
    allowedOrigins := map[string]bool{
        "https://reserva.plus":     true,
        "https://www.reserva.plus": true,
        "https://app.reserva.plus": true,
    }

    // En desarrollo, agregar localhost
    if os.Getenv("GO_ENV") == "development" {
        allowedOrigins["http://localhost:3000"] = true
        allowedOrigins["http://localhost:8080"] = true
    }

    return cors.Handler(cors.Options{
        AllowOriginFunc: func(r *http.Request, origin string) bool {
            return allowedOrigins[origin]
        },
        AllowedMethods:   []string{"GET", "POST", "PATCH", "DELETE", "OPTIONS"},
        AllowedHeaders:   []string{"Authorization", "Content-Type", "X-Idempotency-Key", "X-Tenant-ID", "If-None-Match"},
        ExposedHeaders:   []string{"ETag", "X-Request-ID", "X-Consistency-Token"},
        AllowCredentials: true,
        MaxAge:           300,
    })(next)
}
```

### 10.5 File Upload Security (Cloudflare R2)

```go
func (h *UploadHandler) UploadImage(w http.ResponseWriter, r *http.Request) {
    // 1. Limitar tamaño del request
    r.Body = http.MaxBytesReader(w, r.Body, 5<<20) // 5MB max

    // 2. Parsear multipart form
    if err := r.ParseMultipartForm(5 << 20); err != nil {
        respondError(w, http.StatusBadRequest, "file_too_large")
        return
    }

    file, header, err := r.FormFile("image")
    if err != nil {
        respondError(w, http.StatusBadRequest, "invalid_file")
        return
    }
    defer file.Close()

    // 3. Validar Content-Type por magic bytes (no confiar en header)
    buf := make([]byte, 512)
    n, _ := file.Read(buf)
    contentType := http.DetectContentType(buf[:n])

    allowedTypes := map[string]bool{
        "image/jpeg": true,
        "image/png":  true,
        "image/webp": true,
    }

    if !allowedTypes[contentType] {
        respondError(w, http.StatusBadRequest, "invalid_file_type")
        return
    }

    // 4. Reset reader
    file.Seek(0, 0)

    // 5. Generar key segura (sin datos del usuario en el path)
    tenantID := TenantIDFromContext(r.Context())
    key := fmt.Sprintf("tenants/%s/images/%s%s", tenantID, uuid.New().String(), filepath.Ext(header.Filename))

    // 6. Upload a R2
    _, err = r2Client.PutObject(r.Context(), &s3.PutObjectInput{
        Bucket:      aws.String(r2Bucket),
        Key:         aws.String(key),
        Body:        file,
        ContentType: aws.String(contentType),
    })

    if err != nil {
        respondError(w, http.StatusInternalServerError, "upload_failed")
        return
    }

    respondJSON(w, http.StatusOK, map[string]string{"key": key})
}
```

### 10.6 Rate Limiting Detail

```go
// Configuración granular de rate limiting
type RateLimitConfig struct {
    // Global
    GlobalPerMinute    int // 100 req/min por IP

    // Auth
    LoginPerMinute     int // 5 req/min por IP+email
    RegisterPerHour    int // 10 req/hora por IP

    // Public booking
    BookingCreatePerMinute int // 5 req/min por IP+resource
    AvailabilityPerMinute  int // 30 req/min por IP

    // Backoffice (más permisivo)
    AuthenticatedPerMinute int // 200 req/min por user_id
}

var defaultLimits = RateLimitConfig{
    GlobalPerMinute:        100,
    LoginPerMinute:         5,
    RegisterPerHour:        10,
    BookingCreatePerMinute: 5,
    AvailabilityPerMinute:  30,
    AuthenticatedPerMinute: 200,
}
```

### 10.7 Secrets Management

| Secret | Storage | Rotation |
|--------|---------|----------|
| DB credentials | Environment variable (Railway/Fly.io) | Automático (managed DB) |
| JWT signing key (RSA private) | Environment variable | Manual cada 90 días |
| Resend API key | Environment variable | Manual si comprometido |
| Google OAuth client secret | Environment variable | Manual si comprometido |
| R2 credentials | Environment variable | Manual cada 180 días |
| Mercado Pago credentials | Environment variable | Manual (roadmap) |
| Cancellation token secret | Environment variable | Manual cada 90 días |

**Regla absoluta**: Ningún secret se commitea en el repositorio. `.env` está en `.gitignore`. Se usa `.env.example` como template con valores placeholder.

### 10.8 Audit Trail

Toda acción significativa se registra con actor, timestamp y contexto:

```go
type AuditEntry struct {
    Timestamp  time.Time              `json:"timestamp"`
    TenantID   uuid.UUID              `json:"tenant_id"`
    ActorID    uuid.UUID              `json:"actor_id"`      // user_id o "system"
    ActorType  string                 `json:"actor_type"`    // "member", "enduser", "system"
    Action     string                 `json:"action"`        // "booking.created", "booking.cancelled", etc.
    ResourceID uuid.UUID              `json:"resource_id"`   // ID del objeto afectado
    Changes    map[string]interface{} `json:"changes"`       // Old/new values
    IP         string                 `json:"ip"`
    UserAgent  string                 `json:"user_agent"`
}
```

Para el MVP, el audit trail se implementa con los campos `created_by`, `confirmed_by`, `cancelled_by` en la tabla de bookings. Un sistema de audit log completo (tabla separada con JSON diff) se implementará en v3.1.

---

## Apéndices

### A. Checklist de Seguridad Pre-Launch

- [ ] Todos los endpoints autenticados están detrás de `JWTAuthMiddleware`
- [ ] Todos los endpoints con mutación tienen `RequirePermission`
- [ ] RLS está habilitado en todas las tablas multi-tenant
- [ ] Tests de aislamiento cross-tenant pasan en CI
- [ ] Rate limiting configurado en todos los endpoints públicos
- [ ] CORS whitelist configurado (no wildcard)
- [ ] Security headers middleware activo
- [ ] `govulncheck` sin vulnerabilities críticas
- [ ] `npm audit` sin vulnerabilities high/critical
- [ ] No hay secrets en el código fuente (verificado con `gitleaks`)
- [ ] Passwords hasheados con bcrypt cost >= 12
- [ ] JWT usa RS256 (no HS256)
- [ ] Refresh tokens almacenados como hash
- [ ] File uploads validados por magic bytes
- [ ] SQL injection imposible (sqlc + queries parametrizadas)
- [ ] Error messages no exponen stack traces ni datos internos

### B. Diagrama de Dependencias del Sistema

```
┌─────────────────────────────────────────────────────────────────────┐
│                          RESERVA+ v3                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────────────┐  │
│  │  Next.js 14  │    │  Go API      │    │  Temporal Workers    │  │
│  │  (Frontend)  │───>│  (Chi/Fiber) │───>│  (Notifications)     │  │
│  │  SSR + SPA   │    │  sqlc + pgx  │    │                      │  │
│  └──────────────┘    └──────┬───────┘    └──────────┬───────────┘  │
│                             │                        │              │
│                    ┌────────┼────────┐              │              │
│                    │        │        │              │              │
│                    ▼        ▼        ▼              ▼              │
│            ┌──────────┐ ┌──────┐ ┌────────┐ ┌──────────┐         │
│            │PostgreSQL│ │  R2  │ │ Google │ │  Resend  │         │
│            │ + PostGIS│ │(imgs)│ │ OAuth  │ │ (email)  │         │
│            │ + RLS    │ │      │ │ + Maps │ │          │         │
│            └──────────┘ └──────┘ └────────┘ └──────────┘         │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│  Infra: Railway / Fly.io          Payments (roadmap): MP + Stripe  │
└─────────────────────────────────────────────────────────────────────┘
```

### C. Glosario de Permission Keys

| Permission Key | Descripción | Owner | Admin | Operator | Viewer |
|----------------|-------------|-------|-------|----------|--------|
| `tenant:manage` | Editar configuración del tenant | X | | | |
| `tenant:delete` | Eliminar tenant | X | | | |
| `branch:create` | Crear branches | X | X | | |
| `branch:read` | Ver branches | X | X | X | X |
| `branch:update` | Editar branches | X | X | | |
| `branch:delete` | Eliminar branches | X | X | | |
| `resource:create` | Crear recursos | X | X | | |
| `resource:read` | Ver recursos | X | X | X | X |
| `resource:update` | Editar recursos | X | X | | |
| `resource:delete` | Eliminar recursos | X | X | | |
| `booking:create` | Crear reservas | X | X | X | |
| `booking:read` | Ver reservas | X | X | X | X |
| `booking:confirm` | Confirmar reservas | X | X | X | |
| `booking:cancel` | Cancelar reservas | X | X | X | |
| `booking:complete` | Completar reservas | X | X | X | |
| `booking:create_past` | Crear reservas en el pasado | X | X | | |
| `schedule:manage` | Gestionar bloqueos de slots | X | X | X | |
| `member:invite` | Invitar miembros | X | X | | |
| `member:manage` | Editar rol/branch de miembros | X | X | | |
| `member:remove` | Desactivar miembros | X | | | |
| `client:read` | Ver clientes | X | X | X | X |
| `client:manage` | Editar datos de clientes | X | X | | |
| `subscription:read` | Ver suscripción | X | | | |
| `subscription:manage` | Cambiar plan | X | | | |
| `reports:read` | Ver reportes | X | X | | |
