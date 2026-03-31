# User Journeys — RESERVA+ v3

**Version:** 3.0
**Fecha:** 30 de marzo de 2026
**Autor:** Equipo de Producto
**Estado:** Documento vivo — actualizar con cada iteracion

---

> Este documento describe los recorridos completos de usuarios, owners, managers, staff y clientes finales en RESERVA+ v3, la plataforma SaaS B2B2C de reservas generalizada para cualquier negocio de servicios. No es un spec tecnico: es una pelicula. Cada journey tiene nombres, horarios, emociones y detalles de pantalla reales. Si no podes imaginarte la escena, esta mal escrito.

> **Modelo de plataforma:** RESERVA+ conecta negocios de servicios (peluquerias, restaurantes, gimnasios, canchas deportivas, consultorios, etc.) con usuarios finales a traves de un backoffice configurable y un marketplace publico. Los negocios eligen su modo de operacion (sin sucursales / sede unica / multi-sucursal), configuran recursos (espacios fisicos, personas o remotos), y reciben reservas via marketplace o link directo.

---

## Indice

1. [Journey 1: Owner de peluqueria — Onboarding completo y primera configuracion](#journey-1-owner-de-peluqueria--onboarding-completo-y-primera-configuracion)
2. [Journey 2: Owner de cancha deportiva — Setup multi-sucursal con managers](#journey-2-owner-de-cancha-deportiva--setup-multi-sucursal-con-managers)
3. [Journey 3: Profesional independiente (psicologo) — Setup recurso remoto](#journey-3-profesional-independiente-psicologo--setup-recurso-remoto)
4. [Journey 4: Restaurante — Configuracion de mesas como recursos](#journey-4-restaurante--configuracion-de-mesas-como-recursos)
5. [Journey 5: Usuario final — Descubrimiento via marketplace y primera reserva](#journey-5-usuario-final--descubrimiento-via-marketplace-y-primera-reserva)
6. [Journey 6: Usuario final — Reserva via link directo compartido por WhatsApp](#journey-6-usuario-final--reserva-via-link-directo-compartido-por-whatsapp)
7. [Journey 7: Manager de sucursal — Gestion del dia a dia](#journey-7-manager-de-sucursal--gestion-del-dia-a-dia)
8. [Journey 8: Staff (estilista) — Visualizacion de su agenda personal](#journey-8-staff-estilista--visualizacion-de-su-agenda-personal)
9. [Journey 9: Owner — Revision del CRM y metricas de clientes](#journey-9-owner--revision-del-crm-y-metricas-de-clientes)
10. [Journey 10: Usuario final — Cancelacion de reserva segun politica del negocio](#journey-10-usuario-final--cancelacion-de-reserva-segun-politica-del-negocio)
11. [Journey 11: Owner — Invitacion de miembros y asignacion de roles](#journey-11-owner--invitacion-de-miembros-y-asignacion-de-roles)
12. [Journey 12: Usuario final — Registro con Google OAuth y gestion de historial](#journey-12-usuario-final--registro-con-google-oauth-y-gestion-de-historial)

---

## Journey 1: Owner de peluqueria — Onboarding completo y primera configuracion

**Protagonista:** Valeria (34 anos, duena de "Esencia Studio", peluqueria unisex en Villa Crespo, CABA. Tiene 3 estilistas, 2 sillones de corte, 1 area de lavado, 1 area de color)
**Contexto:** Valeria maneja las reservas con un cuaderno y WhatsApp. Los viernes se le superponen turnos, pierde clientes porque no contesta rapido, y no tiene idea cuantos clientes nuevos tuvo el mes pasado. Una amiga que tiene un estudio de pilates le recomendo RESERVA+.
**Hora:** Domingo 22:15 — Valeria esta en el sillon de su casa, con el celular, decidida a "ordenar el caos de esta semana".

---

### Descubrimiento y decision

**Paso 1.** Valeria entra a reservaplus.com desde el link que le mando su amiga por WhatsApp. Ve la landing page para negocios.

> **Lo que Valeria ve:**
> Hero section con video corto: negocios diversos (salon, gimnasio, cancha, consultorio) recibiendo reservas automaticas. Titular: "Tu negocio recibe reservas 24/7. Sin WhatsApp. Sin cuaderno." Subtitulo: "Peluquerias, restaurantes, gimnasios, profesionales independientes — cualquier negocio de servicios." CTA principal: "Crear mi negocio gratis". Debajo, tres cards: "Sin sucursales", "Sede unica", "Multi-sucursal" con iconos y una linea descriptiva cada una. Footer con logos de negocios activos y contador: "2.340+ negocios ya usan RESERVA+".

**Estado emocional:** "Ah, no es solo para canchas. Dice peluquerias directamente. A ver..."

**Paso 2.** Valeria toca "Crear mi negocio gratis".

> **Lo que Valeria ve:**
> Pantalla de registro para negocios. Dos opciones:
> - [G] Continuar con Google
> - [Email] Registrate con email y contrasena
>
> Debajo: "Al crear tu negocio, aceptas los Terminos de Servicio y la Politica de Privacidad."
> Nota en gris claro: "Ya tenes cuenta? Inicia sesion."

**Paso 3.** Valeria elige "Continuar con Google". Selecciona su cuenta personal valeria.esencia@gmail.com.

> **SISTEMA:**
> - OAuth flow con Google. Se obtiene nombre, email y foto de perfil.
> - Se crea una cuenta de tipo `OWNER`.
> - Se redirige al wizard de onboarding del backoffice.
> - Evento de analytics: `owner_registered`, source: `referral_link`.

---

### Wizard de onboarding — Paso 1: Datos del negocio

**Paso 4.** Valeria llega a la primera pantalla del wizard. Barra de progreso arriba: 4 pasos, esta en el 1.

> **Lo que Valeria ve:**
> Titulo: "Contanos sobre tu negocio"
> Campos:
> - Nombre del negocio: [_______________] — Valeria escribe "Esencia Studio"
> - Categoria: [dropdown] Peluqueria y estetica / Restaurante / Gimnasio y fitness / Cancha deportiva / Salud y bienestar / Educacion / Otro
> - Descripcion corta (max 280 chars): [_______________]
> - Telefono de contacto: [_______________]
> - Direccion: [_______________] (con autocompletado de Google Maps)
> - Logo o foto del negocio: [Subir imagen] (opcional por ahora)
>
> Boton: "Siguiente"

**Paso 5.** Valeria selecciona "Peluqueria y estetica", escribe "Estilismo, corte, color y tratamientos capilares. Turnos sin espera." como descripcion, agrega su celular y la direccion en Acevedo 550, Villa Crespo. Sube el logo que ya tiene en el celular.

> **SISTEMA:**
> - Se geocodifica la direccion. Latitud/longitud guardadas para el marketplace.
> - La imagen se sube al storage y se genera thumbnail.
> - Datos guardados como draft. Nada se publica todavia.

**Estado emocional:** "Rapido, no me pidio nada raro. Bien."

---

### Wizard de onboarding — Paso 2: Modo de operacion

**Paso 6.** Segunda pantalla del wizard.

> **Lo que Valeria ve:**
> Titulo: "Como opera tu negocio?"
> Tres opciones con icono e ilustracion:
>
> **[A] Sin sucursales**
> "Soy profesional independiente. Trabajo solo/a, sin local fisico o con un solo punto de atencion simple."
> Ideal para: freelancers, consultores, entrenadores personales.
>
> **[B] Sede unica** (recomendado para ella — badge "Mas elegido por peluquerias")
> "Tengo un local con recursos y posiblemente equipo. Un solo punto de atencion."
> Ideal para: peluquerias, estudios, consultorios, restaurantes con una ubicacion.
>
> **[C] Multi-sucursal**
> "Tengo mas de un local o punto de atencion. Necesito gestionar cada uno por separado."
> Ideal para: cadenas, franquicias, negocios con varias sedes.
>
> Debajo: "Podes cambiar esto despues desde Configuracion."

**Paso 7.** Valeria toca "Sede unica". Tiene sentido: un solo local, tres estilistas.

> **SISTEMA:**
> - Se configura el negocio con `operation_mode: SINGLE_HQ`.
> - Se crea automaticamente una sede (branch) asociada a la direccion ingresada en el paso anterior.
> - Se habilitan los modulos de: Recursos, Calendario, Miembros, CRM, Notificaciones.

**Estado emocional:** "Me gusta que me dice cual es el mas elegido. No tengo que pensar mucho."

---

### Wizard de onboarding — Paso 3: Plan

**Paso 8.** Tercera pantalla del wizard.

> **Lo que Valeria ve:**
> Titulo: "Elegi tu plan"
> Tres columnas comparativas:
>
> | | **Starter** (Gratis) | **Pro** ($12.990/mes) | **Business** ($29.990/mes) |
> |---|---|---|---|
> | Recursos | Hasta 3 | Hasta 15 | Ilimitados |
> | Miembros | Solo owner | Hasta 5 | Ilimitados |
> | CRM | Basico | Completo | Completo + exportacion |
> | Calendario | Vista dia | Dia + semana | Dia + semana + mes |
> | Notificaciones | Email | Email + push | Email + push + SMS |
> | Marketplace | Listado basico | Listado destacado | Listado premium + badge |
> | Soporte | Comunidad | Email prioritario | Chat en vivo |
>
> Badge en Pro: "Mas popular"
> Nota inferior: "Todos los planes incluyen 14 dias de prueba de Pro. Sin tarjeta."

**Paso 9.** Valeria selecciona "Pro" pensando en sus 3 estilistas + los recursos fisicos. Ve el badge "14 dias gratis" y se siente tranquila.

> **SISTEMA:**
> - Se asigna plan `PRO` con `trial_ends_at: 2026-04-13`.
> - No se pide metodo de pago durante el trial.
> - Se habilitan todas las features Pro inmediatamente.

**Estado emocional:** "14 dias gratis. Si no me sirve, me bajo. Cero riesgo."

---

### Wizard de onboarding — Paso 4: Primeros recursos

**Paso 10.** Cuarta y ultima pantalla del wizard.

> **Lo que Valeria ve:**
> Titulo: "Agrega tus primeros recursos"
> Subtitulo: "Los recursos son las cosas o personas que tus clientes van a reservar. Pueden ser espacios fisicos (sillones, salas), personas (estilistas, profesores) o remotos (videollamadas)."
>
> Boton principal: "+ Crear recurso"
> Debajo, un ejemplo pre-armado segun su categoria:
> "Sugerencia para peluquerias: crea un recurso por cada estilista o sillon."
>
> Link inferior: "Prefiero hacer esto despues — Ir al dashboard"

**Paso 11.** Valeria toca "+ Crear recurso". Se abre un modal.

> **Lo que Valeria ve:**
> **Crear recurso**
> - Nombre: [_______________]
> - Tipo: (o) Espacio fisico (o) Persona (o) Remoto
> - Duracion del turno por defecto: [dropdown] 15 min / 30 min / 45 min / 1 hora / 1:30 hs / 2 hs / Personalizado
> - Capacidad: [___] (cuantas personas por turno — default 1)
> - Fotos: [Subir] (hasta 5)
> - Descripcion (opcional): [_______________]
>
> Boton: "Guardar recurso"

**Paso 12.** Valeria crea su primer recurso:
- Nombre: "Cami — Estilista Senior"
- Tipo: Persona
- Duracion por defecto: 45 min
- Capacidad: 1
- Sube una foto de Cami trabajando

> **SISTEMA:**
> - Se crea recurso `type: PERSON`, `default_duration: 45`, `capacity: 1`.
> - La foto se sube y se asocia al recurso.
> - El recurso queda en estado `ACTIVE`.
> - Se asocia automaticamente a la unica sede existente.

**Paso 13.** Valeria repite el proceso y crea dos recursos mas:
- "Sofi — Colorista" — Tipo: Persona, duracion 1:30 hs, capacidad 1
- "Manu — Barbero" — Tipo: Persona, duracion 30 min, capacidad 1

Despues, piensa "tambien deberia poner los sillones..." y crea:
- "Sillon 1 — Corte y peinado" — Tipo: Espacio fisico, duracion 45 min, capacidad 1
- "Sillon 2 — Corte y peinado" — Tipo: Espacio fisico, duracion 45 min, capacidad 1

> **SISTEMA:**
> - 5 recursos creados en total. Plan Pro permite hasta 15.
> - Dashboard muestra contador: "5/15 recursos activos".

**Estado emocional:** "Listo. Tengo a las chicas y los sillones cargados. Fue bastante facil."

---

### Primer contacto con el dashboard

**Paso 14.** Valeria toca "Ir al dashboard". El wizard se cierra.

> **Lo que Valeria ve:**
> Sidebar izquierdo con navegacion:
> - Dashboard (activo)
> - Calendario
> - Recursos
> - Miembros
> - CRM
> - Notificaciones
> - Configuracion
> - Mi perfil publico
>
> Panel central — Dashboard:
> - Banner superior: "Bienvenida a RESERVA+, Valeria. Tu negocio ya esta en el marketplace." con link "Ver mi perfil publico".
> - Cards de resumen: "0 reservas hoy" / "0 clientes este mes" / "5 recursos activos" / "Plan Pro — Trial hasta 13/04"
> - Checklist de onboarding:
>   - [x] Crear cuenta
>   - [x] Configurar negocio
>   - [x] Agregar recursos
>   - [ ] Configurar horarios de atencion
>   - [ ] Invitar a tu equipo
>   - [ ] Personalizar tu perfil publico
>   - [ ] Compartir tu link de reservas

**Estado emocional:** "Queda lindo el dashboard. Me dice lo que me falta hacer. Ahora configuro los horarios y listo."

---

### Configuracion de horarios

**Paso 15.** Valeria toca "Configurar horarios de atencion" del checklist.

> **Lo que Valeria ve:**
> Pantalla de "Horarios de atencion" dentro de Configuracion.
> Grilla semanal:
> - Lunes: [09:00] a [19:00]
> - Martes: [09:00] a [19:00]
> - Miercoles: [09:00] a [19:00]
> - Jueves: [09:00] a [20:00]
> - Viernes: [09:00] a [20:00]
> - Sabado: [09:00] a [14:00]
> - Domingo: Cerrado
>
> Toggle por dia para activar/desactivar.
> Nota: "Estos horarios definen cuando tu negocio puede recibir reservas en el marketplace."

**Paso 16.** Valeria ajusta: jueves y viernes hasta las 21:00 (son los dias fuertes), sabado hasta las 16:00. Domingo desactivado. Guarda.

> **SISTEMA:**
> - Se guardan los `business_hours` para la sede.
> - Los slots de disponibilidad en el marketplace se calculan a partir de estos horarios.
> - Si un recurso no tiene horario propio, hereda el del negocio.

---

### Primer vistazo al perfil publico

**Paso 17.** Valeria toca "Ver mi perfil publico" del banner del dashboard.

> **Lo que Valeria ve (en una nueva pestana):**
> Pagina publica de Esencia Studio en el marketplace:
> - Logo y nombre del negocio en header
> - Carousel de fotos (la del logo + las de los recursos que tienen foto)
> - Descripcion: "Estilismo, corte, color y tratamientos capilares. Turnos sin espera."
> - Direccion con mapa interactivo (pin en Acevedo 550)
> - Horarios de atencion
> - Seccion "Servicios y recursos disponibles":
>   - Cami — Estilista Senior (45 min)
>   - Sofi — Colorista (1:30 hs)
>   - Manu — Barbero (30 min)
>   - Sillon 1 — Corte y peinado (45 min)
>   - Sillon 2 — Corte y peinado (45 min)
> - Cada recurso tiene boton: "Reservar"
> - URL del perfil: `reservaplus.com/esencia-studio`

**Estado emocional:** "Wow, esto ya esta online? Se ve profesional. Le mando el link a las clientas."

**Paso 18.** Valeria copia el link `reservaplus.com/esencia-studio` y lo pega en su estado de WhatsApp y en su bio de Instagram.

> **SISTEMA:**
> - El perfil publico esta activo y visible en el marketplace desde el momento en que se completo el onboarding.
> - Las busquedas en marketplace por "peluqueria" + "Villa Crespo" ya muestran a Esencia Studio.
> - Evento: `business_profile_shared`, channel: `whatsapp_status`.

**Estado emocional:** "En 20 minutos tengo todo armado. Manana les cuento a las chicas."

---

### Resultado final del Journey 1

Valeria completo el onboarding en aproximadamente 18 minutos un domingo a la noche. Tiene:
- Cuenta de owner activa con plan Pro en trial
- Negocio configurado en modo "sede unica"
- 5 recursos creados (3 personas, 2 espacios fisicos)
- Horarios de atencion definidos
- Perfil publico visible en el marketplace
- Link de reservas listo para compartir

Pendiente: invitar a su equipo (Cami, Sofi, Manu) como miembros, y subir mas fotos al perfil.

---
---

## Journey 2: Owner de cancha deportiva — Setup multi-sucursal con managers

**Protagonista:** Diego (42 anos, dueno de "Arena Sports", complejo deportivo con 2 sedes: una en Nunez con 4 canchas de padel + 2 de futbol 5, y otra en Belgrano con 3 canchas de padel. Tiene un manager en cada sede)
**Contexto:** Diego usa un sistema viejo de escritorio que solo funciona en la PC de cada sede. Los managers lo llaman por telefono para preguntarle cosas. No tiene visibilidad centralizada. Su contador le dijo que "se tiene que digitalizar" y un colega le recomendo RESERVA+.
**Hora:** Lunes 10:30 de la manana — Diego esta en su oficina en la sede de Nunez.

---

### Registro y onboarding

**Paso 1.** Diego entra a reservaplus.com desde su notebook. Toca "Crear mi negocio gratis". Se registra con email diego@arenasports.com.ar y una contrasena.

> **SISTEMA:**
> - Cuenta creada con tipo `OWNER`.
> - Email de verificacion enviado. Diego lo confirma en 30 segundos.
> - Redireccion al wizard de onboarding.

**Paso 2.** Wizard paso 1 — Datos del negocio:
- Nombre: "Arena Sports"
- Categoria: "Cancha deportiva"
- Descripcion: "Canchas de padel y futbol 5. Las mejores superficies de zona norte."
- Telefono, direccion (pone la de Nunez como principal), logo.

**Paso 3.** Wizard paso 2 — Modo de operacion.

> **Lo que Diego ve:**
> Las tres opciones. La opcion "Multi-sucursal" tiene un badge: "Recomendado para 2+ ubicaciones".

Diego selecciona "Multi-sucursal".

> **SISTEMA:**
> - `operation_mode: MULTI_BRANCH`.
> - Se crea automaticamente la primera sucursal con la direccion de Nunez.
> - Se habilita el modulo de gestion de sucursales.
> - Se muestra un paso adicional en el wizard para agregar sucursales.

**Paso 4.** Wizard paso 2b — Configurar sucursales.

> **Lo que Diego ve:**
> Titulo: "Agrega tus sucursales"
> Lista con la primera ya creada:
> - Sucursal 1: "Arena Sports Nunez" — Av. Cabildo 3800 — [Editar] [Eliminar]
>
> Boton: "+ Agregar sucursal"
>
> Para cada sucursal: nombre, direccion (con autocompletado), telefono, horarios propios.

**Paso 5.** Diego edita la primera sucursal ("Arena Sports Nunez") y agrega la segunda:
- "Arena Sports Belgrano" — Av. Juramento 2100 — Horarios: lunes a viernes 8:00-23:00, sabados y domingos 8:00-22:00.

> **SISTEMA:**
> - 2 sucursales activas, cada una con su geolocalizacion y horarios.
> - Ambas apareceran como entries separadas en el marketplace (con link al negocio padre).

---

### Seleccion de plan y recursos

**Paso 6.** Wizard paso 3 — Plan. Diego ve que necesita mas de 15 recursos (tiene 9 canchas en total mas posibles expansiones) y elige "Business" ($29.990/mes). Trial de 14 dias.

**Paso 7.** Wizard paso 4 — Recursos. Ahora tiene un dropdown para elegir a cual sucursal asignar cada recurso.

**Paso 8.** Diego crea los recursos para Nunez:
- "Cancha Padel 1" — Tipo: Espacio fisico, duracion 1:30 hs, capacidad 4 (partida de padel = 4 jugadores)
- "Cancha Padel 2" — Espacio fisico, 1:30 hs, capacidad 4
- "Cancha Padel 3" — Espacio fisico, 1:30 hs, capacidad 4
- "Cancha Padel 4" — Espacio fisico, 1:30 hs, capacidad 4
- "Cancha Futbol 5 A" — Espacio fisico, 1 hora, capacidad 10
- "Cancha Futbol 5 B" — Espacio fisico, 1 hora, capacidad 10

Sube fotos de cada cancha tomadas con el celular.

**Paso 9.** Cambia el dropdown a "Arena Sports Belgrano" y crea:
- "Cancha Padel 1 BEL" — Espacio fisico, 1:30 hs, capacidad 4
- "Cancha Padel 2 BEL" — Espacio fisico, 1:30 hs, capacidad 4
- "Cancha Padel 3 BEL" — Espacio fisico, 1:30 hs, capacidad 4

> **SISTEMA:**
> - 9 recursos totales creados, correctamente segmentados por sucursal.
> - Cada recurso hereda los horarios de su sucursal pero puede tener horarios propios.
> - Plan Business: recursos ilimitados.

**Estado emocional:** "Bien, puedo separar todo por sede. Esto ya es mas de lo que tenia."

---

### Asignacion de managers

**Paso 10.** Diego termina el wizard y va al dashboard. Ve en el checklist: "Invitar a tu equipo". Lo toca.

> **Lo que Diego ve:**
> Seccion "Miembros" del backoffice.
> Tabla vacia: "Todavia no invitaste a nadie."
> Boton: "+ Invitar miembro"

**Paso 11.** Diego toca "+ Invitar miembro". Se abre un modal.

> **Lo que Diego ve:**
> **Invitar miembro**
> - Email: [_______________]
> - Rol: [dropdown] Manager / Staff
> - Alcance: [dropdown] Todas las sucursales / Arena Sports Nunez / Arena Sports Belgrano
>
> **Descripcion de roles:**
> - **Manager:** Puede ver y gestionar calendario, crear reservas manuales, bloquear slots, ver CRM de su/s sucursal/es. No puede cambiar configuracion del negocio ni plan.
> - **Staff:** Puede ver unicamente su propia agenda (los recursos asignados). No puede crear reservas ni modificar nada.
>
> Boton: "Enviar invitacion"

**Paso 12.** Diego invita a dos managers:
1. Facundo (facu.manager@gmail.com) — Rol: Manager — Alcance: Arena Sports Nunez
2. Laura (laura.belgrano@gmail.com) — Rol: Manager — Alcance: Arena Sports Belgrano

> **SISTEMA:**
> - Se envian emails de invitacion a ambos.
> - Cada email contiene un link unico para aceptar la invitacion y crear contrasena (o vincular con Google).
> - Las invitaciones quedan en estado `PENDING` en la tabla de miembros.
> - Cada manager tendra acceso SOLO a los datos de su sucursal asignada.
> - Evento: `member_invited`, role: `MANAGER`, count: 2.

---

### Facundo acepta la invitacion

**Paso 13.** Facundo recibe el email a los 2 minutos.

> **Lo que Facundo ve en su email:**
> Asunto: "Diego te invito a gestionar Arena Sports Nunez en RESERVA+"
> Cuerpo: "Fuiste invitado como Manager de Arena Sports Nunez. Toca el boton para crear tu cuenta y empezar a gestionar reservas."
> Boton: "Aceptar invitacion"

**Paso 14.** Facundo toca el boton. Se abre RESERVA+.

> **Lo que Facundo ve:**
> Pantalla de "Completa tu cuenta":
> - Nombre: [_______________]
> - Contrasena: [_______________]
> - O: [G] Vincular con Google
>
> Datos pre-llenados: email ya fijo (facu.manager@gmail.com), rol visible: "Manager de Arena Sports Nunez".

**Paso 15.** Facundo se registra con Google. Entra directo al backoffice.

> **Lo que Facundo ve:**
> Dashboard acotado — solo ve datos de Arena Sports Nunez:
> - Sidebar: Calendario, Recursos (solo lectura), CRM, Notificaciones.
> - NO ve: Configuracion del negocio, Plan, Miembros (no puede invitar a otros), otras sucursales.
> - Calendario mostrando los 6 recursos de Nunez.
> - Banner: "Bienvenido, Facundo. Sos Manager de Arena Sports Nunez."

**Estado emocional de Diego:** "Bien, Facu ya entro. Puede ver sus canchas. No puede tocar nada de Belgrano. Exactamente lo que necesito."

---

### Diego visualiza todo centralizado

**Paso 16.** Diego, desde su dashboard de owner, ve:

> **Lo que Diego ve:**
> - Toggle de sucursal en el header: "Todas las sucursales" / "Nunez" / "Belgrano"
> - Dashboard con metricas agregadas de ambas sedes.
> - Tabla de miembros: Facundo (Manager, Nunez, Activo), Laura (Manager, Belgrano, Pendiente).
> - Puede navegar el calendario de cualquier sucursal.
> - Puede ver el CRM unificado o filtrado por sede.

**Estado emocional:** "Esto es lo que siempre quise. Ver todo sin llamar a nadie."

---

### Resultado final del Journey 2

Diego configuro un negocio multi-sucursal con 2 sedes y 9 recursos en aproximadamente 30 minutos. Invito 2 managers con alcance segmentado por sucursal. Facundo ya esta activo gestionando Nunez. Laura tiene invitacion pendiente. Diego tiene visibilidad centralizada de todo el negocio desde un solo dashboard.

---
---

## Journey 3: Profesional independiente (psicologo) — Setup recurso remoto

**Protagonista:** Martin (38 anos, psicologo clinico, atiende desde su consultorio en Recoleta pero tambien hace sesiones por videollamada. Tiene 20 pacientes regulares y quiere captar nuevos)
**Contexto:** Martin usa Google Calendar para sus pacientes y les manda WhatsApp para confirmar cada sesion. Pierde 30 minutos por dia en coordinacion. Un colega nutricionista le conto que usa RESERVA+ y que "los pacientes se agendan solos".
**Hora:** Miercoles 21:00 — Martin termino de atender y tiene un rato antes de cenar.

---

### Registro y modo de operacion

**Paso 1.** Martin entra a reservaplus.com, toca "Crear mi negocio gratis", se registra con Google (martin.psi@gmail.com).

**Paso 2.** Wizard paso 1 — Datos del negocio:
- Nombre: "Lic. Martin Herrera — Psicologia Clinica"
- Categoria: "Salud y bienestar"
- Descripcion: "Psicoterapia individual para adultos. Sesiones presenciales y online."
- Direccion: Av. Pueyrredon 1200, Recoleta

**Paso 3.** Wizard paso 2 — Modo de operacion. Martin selecciona "Sin sucursales".

> **SISTEMA:**
> - `operation_mode: NO_BRANCHES`.
> - No se crea ninguna entidad de sucursal. Los recursos se asocian directamente al negocio.
> - Modulos simplificados: sin gestion de sucursales, sin managers.
> - Interfaz mas limpia para profesionales independientes.

> **Lo que Martin ve como confirmacion:**
> "Perfecto. Como profesional independiente, tu configuracion es mas simple. Tus pacientes o clientes van a reservar directamente contigo."

**Estado emocional:** "Bien, no me muestra cosas que no necesito."

---

### Plan y recursos

**Paso 4.** Wizard paso 3 — Plan. Martin elige "Starter" (gratis). Solo necesita un recurso (el mismo) y no necesita equipo.

> **SISTEMA:**
> - Plan `STARTER`. Hasta 3 recursos, solo owner, CRM basico.
> - Trial de Pro activo igualmente por 14 dias.

**Paso 5.** Wizard paso 4 — Recursos. Martin crea dos recursos:

**Recurso 1:**
- Nombre: "Sesion presencial — Consultorio Recoleta"
- Tipo: Espacio fisico
- Duracion: 50 min
- Capacidad: 1
- Descripcion: "Sesion individual en consultorio. Av. Pueyrredon 1200, 3er piso."
- Foto: sube una foto del consultorio (ambiente calido, sillon, planta)

**Recurso 2:**
- Nombre: "Sesion online — Videollamada"
- Tipo: **Remoto**
- Duracion: 50 min
- Capacidad: 1
- Descripcion: "Sesion individual por videollamada. Recibiras el link por email al confirmar la reserva."

> **Lo que Martin ve al seleccionar tipo "Remoto":**
> Campos adicionales:
> - Plataforma de videollamada: [dropdown] Google Meet / Zoom / Microsoft Teams / Link personalizado
> - Link fijo de reunion (opcional): [_______________]
> - O: "Generar link automatico por sesion" (toggle)
>
> Nota: "Si elegis generar link automatico, cada reserva confirmada incluira un link unico de videollamada en el email de confirmacion al cliente."

**Paso 6.** Martin selecciona Google Meet y activa "Generar link automatico por sesion".

> **SISTEMA:**
> - Recurso remoto creado con `type: REMOTE`, `platform: GOOGLE_MEET`, `auto_generate_link: true`.
> - Integracion con Google Calendar de Martin para generar Meet links automaticos.
> - OAuth adicional con permisos de Calendar si es necesario.

**Estado emocional:** "Genial. Mis pacientes online van a tener su link automatico. No tengo que mandar nada."

---

### Configuracion de horarios y disponibilidad

**Paso 7.** Martin va a Configuracion > Horarios y define:
- Lunes a viernes: 9:00 a 20:00
- Sabados: 9:00 a 13:00
- Domingos: cerrado

**Paso 8.** Pero Martin no atiende corrido. Necesita almorzar. Va a Calendario y crea un bloqueo recurrente:
- "Almuerzo" — Lunes a viernes 13:00 a 14:00 — Recurrente semanal
- Esto se aplica a ambos recursos.

> **SISTEMA:**
> - Bloqueo recurrente creado. Los slots de 13:00 a 14:00 no aparecen como disponibles en el marketplace.
> - El calendario muestra el bloque en gris con etiqueta "Almuerzo".

**Paso 9.** Martin tambien quiere diferenciar: lunes, miercoles y viernes son presenciales. Martes y jueves son online. Va a la configuracion de cada recurso y ajusta horarios individuales:
- "Sesion presencial": disponible lunes, miercoles, viernes 9:00-20:00
- "Sesion online": disponible martes, jueves 9:00-20:00, sabado 9:00-13:00

> **SISTEMA:**
> - Horarios por recurso sobreescriben los horarios generales del negocio.
> - En el marketplace, si alguien quiere sesion presencial un martes, no vera disponibilidad.
> - Si quiere online un viernes, tampoco.

**Estado emocional:** "Esto si es organizacion. Ahora cada dia tiene su logica."

---

### El perfil publico de Martin

**Paso 10.** Martin revisa su perfil publico: `reservaplus.com/lic-martin-herrera`

> **Lo que un visitante veria:**
> - Foto de perfil de Martin (de Google)
> - "Lic. Martin Herrera — Psicologia Clinica"
> - "Psicoterapia individual para adultos. Sesiones presenciales y online."
> - Direccion con mapa (para presencial)
> - Horarios de atencion
> - Dos recursos para reservar:
>   - "Sesion presencial — Consultorio Recoleta" [Reservar]
>   - "Sesion online — Videollamada" [Reservar]
> - Sin reviews todavia (recien empieza)

**Paso 11.** Martin copia el link y se lo manda a sus 20 pacientes actuales por WhatsApp:

> "Hola! Empece a usar un sistema de turnos online. A partir de ahora podes reservar tu sesion desde aca: reservaplus.com/lic-martin-herrera. Si necesitas online, elegis videollamada y te llega el link automatico. Cualquier duda me decis."

> **SISTEMA:**
> - Evento: `business_profile_shared`, channel: `whatsapp_direct`, count: 20.

**Estado emocional:** "Manana no tengo que mandar 20 WhatsApps preguntando horarios. Esto me cambia la vida."

---

### Resultado final del Journey 3

Martin configuro su practica profesional en 12 minutos. Tiene un recurso presencial y uno remoto con links automaticos de Google Meet. Horarios diferenciados por dia de la semana. Bloqueo de almuerzo recurrente. Perfil publico activo y link compartido con sus pacientes existentes.

---
---

## Journey 4: Restaurante — Configuracion de mesas como recursos

**Protagonista:** Claudia (50 anos, duena de "Trattoria Nonna", restaurante italiano en San Telmo con 12 mesas: 4 mesas de 2, 4 mesas de 4, 2 mesas de 6, y 2 mesas de 8 personas. Quiere empezar a tomar reservas online porque los viernes y sabados se le llena y la gente se va porque no hay lugar)
**Contexto:** Claudia toma reservas por telefono en un cuaderno. Los viernes y sabados se le superponen las llamadas. Los clientes llegan y "yo habia reservado" pero en el cuaderno no aparece. Desastre.
**Hora:** Martes 15:00 — hora muerta en el restaurante. Claudia esta en la cocina con su tablet.

---

### Onboarding rapido

**Paso 1.** Claudia se registra en reservaplus.com con email (claudia@trattorianonna.com.ar). Completa el wizard:
- Nombre: "Trattoria Nonna"
- Categoria: "Restaurante"
- Descripcion: "Cocina italiana de la nonna. Pastas caseras, vino y buena musica. San Telmo desde 1998."
- Direccion: Defensa 1100, San Telmo
- Modo: Sede unica
- Plan: Pro (trial 14 dias)

**Paso 2.** Llega al paso de recursos. Claudia piensa: "Mis recursos son las mesas."

> **Lo que Claudia ve:**
> La sugerencia contextual dice: "Sugerencia para restaurantes: crea un recurso por cada mesa o zona de tu local. Usa la capacidad para indicar cuantos comensales entran."

**Estado emocional:** "Ah, claro. Cada mesa es un recurso. Entiendo."

---

### Creacion de mesas como recursos

**Paso 3.** Claudia crea las mesas sistematicamente:

**Mesas de 2 personas:**
- "Mesa 1 — Ventana" — Tipo: Espacio fisico — Duracion: 1:30 hs — Capacidad: 2
- "Mesa 2 — Ventana" — Tipo: Espacio fisico — Duracion: 1:30 hs — Capacidad: 2
- "Mesa 3 — Interior" — Tipo: Espacio fisico — Duracion: 1:30 hs — Capacidad: 2
- "Mesa 4 — Interior" — Tipo: Espacio fisico — Duracion: 1:30 hs — Capacidad: 2

**Mesas de 4 personas:**
- "Mesa 5 — Patio" — Tipo: Espacio fisico — Duracion: 2 hs — Capacidad: 4
- "Mesa 6 — Patio" — Tipo: Espacio fisico — Duracion: 2 hs — Capacidad: 4
- "Mesa 7 — Salon" — Tipo: Espacio fisico — Duracion: 2 hs — Capacidad: 4
- "Mesa 8 — Salon" — Tipo: Espacio fisico — Duracion: 2 hs — Capacidad: 4

**Mesas de 6 personas:**
- "Mesa 9 — Salon privado" — Tipo: Espacio fisico — Duracion: 2:30 hs — Capacidad: 6
- "Mesa 10 — Salon privado" — Tipo: Espacio fisico — Duracion: 2:30 hs — Capacidad: 6

**Mesas de 8 personas:**
- "Mesa 11 — Gran mesa" — Tipo: Espacio fisico — Duracion: 3 hs — Capacidad: 8
- "Mesa 12 — Gran mesa" — Tipo: Espacio fisico — Duracion: 3 hs — Capacidad: 8

> **SISTEMA:**
> - 12 recursos creados. Cada uno con capacidad distinta.
> - Las duraciones reflejan el tiempo promedio de ocupacion: mesas chicas rotan mas rapido (1:30 hs) que mesas grandes (3 hs).
> - En el marketplace, cuando un usuario busca reservar, podra filtrar por cantidad de comensales. RESERVA+ le mostrara automaticamente las mesas que tengan capacidad suficiente.

**Paso 4.** Claudia sube fotos: una general del restaurante, una del patio, una del salon privado. Las asocia a los recursos correspondientes.

**Estado emocional:** "Son muchas mesas pero se crean rapido. Me gusta que puedo poner cuantas personas van en cada una."

---

### Horarios especificos para restaurante

**Paso 5.** Claudia configura horarios de atencion con dos turnos (algo tipico de restaurantes):
- Almuerzo: 12:00 a 15:30
- Cena: 20:00 a 23:30
- Lunes: cerrado (descanso)

> **Lo que Claudia ve:**
> La configuracion de horarios le permite agregar multiples rangos por dia:
> - Martes: 12:00-15:30, 20:00-23:30
> - Miercoles: 12:00-15:30, 20:00-23:30
> - ... (igual para jueves, viernes, sabado)
> - Domingo: 12:00-16:00 (solo almuerzo)

> **SISTEMA:**
> - Multiples franjas horarias por dia soportadas.
> - Los slots de reserva se generan solo dentro de estas franjas.
> - El marketplace muestra disponibilidad separada para "Almuerzo" y "Cena".

---

### Configuracion de politica de cancelacion

**Paso 6.** Claudia va a Configuracion > Politicas y ajusta la politica de cancelacion:

> **Lo que Claudia ve:**
> **Politica de cancelacion**
> - Cancelacion gratuita hasta: [dropdown] 1 hora / 2 horas / 4 horas / 12 horas / 24 horas / 48 horas antes
> - Despues de ese plazo: No se permite cancelar / Se permite pero sin reembolso
>
> Claudia elige: cancelacion gratuita hasta 4 horas antes. Despues, no se permite cancelar.

> **SISTEMA:**
> - `cancellation_policy: { free_until_hours: 4, after_deadline: 'NO_CANCEL' }`.
> - Esta politica se muestra al usuario final en el momento de reservar.
> - Si el usuario intenta cancelar con menos de 4 horas de anticipacion, el sistema lo bloquea.

---

### Primer test de Claudia

**Paso 7.** Claudia abre su perfil publico en la tablet: `reservaplus.com/trattoria-nonna`

> **Lo que Claudia ve como visitante:**
> - Fotos hermosas del restaurante
> - "Cocina italiana de la nonna. Pastas caseras, vino y buena musica."
> - Mapa con pin en San Telmo
> - Horarios: Martes a Sabado almuerzo y cena, Domingo solo almuerzo
> - "Reservar mesa": el usuario ve un selector de comensales (2, 4, 6, 8), fecha y horario. No ve los nombres de las mesas individuales — RESERVA+ asigna automaticamente la mejor mesa disponible segun la cantidad de comensales.

**Estado emocional:** "Esto es justo lo que necesitaba. El cliente no tiene que saber cual mesa es. Solo dice cuantos son y cuando quieren venir."

**Paso 8.** Claudia hace una reserva de prueba: 4 comensales, viernes 20:30.

> **SISTEMA:**
> - El sistema busca mesas con capacidad >= 4 disponibles el viernes a las 20:30.
> - Asigna "Mesa 5 — Patio" (la primera disponible con capacidad 4).
> - Email de confirmacion enviado a Claudia.
> - La reserva aparece en el calendario del backoffice, en la franja del viernes 20:30, color verde (confirmada), sobre la Mesa 5.

---

### Resultado final del Journey 4

Claudia configuro su restaurante con 12 mesas como recursos fisicos, cada una con su capacidad y duracion de ocupacion. Horarios con doble turno (almuerzo/cena). Politica de cancelacion de 4 horas. El marketplace maneja automaticamente la asignacion de mesa segun cantidad de comensales, sin que el cliente vea la mesa especifica. Todo en unos 25 minutos.

---
---

## Journey 5: Usuario final — Descubrimiento via marketplace y primera reserva

**Protagonista:** Lucia (26 anos, disenadora grafica, recien mudada a Palermo. No conoce peluquerias en la zona. Busca un lugar para cortarse el pelo este sabado)
**Contexto:** Lucia busca en Google "peluqueria palermo turno sabado". No quiere llamar por telefono. Quiere ver fotos, reviews y reservar online.
**Hora:** Jueves 22:45 — Lucia esta en la cama scrolleando el celular.

---

### Descubrimiento en el marketplace

**Paso 1.** Lucia googlea "peluqueria palermo turno sabado". Entre los resultados aparece: "Peluquerias en Palermo — Reserva turno online al instante | RESERVA+"

> **Lo que Lucia ve al entrar:**
> Pagina de marketplace de RESERVA+. Header con barra de busqueda y filtros.
> Busqueda ya pre-llenada: "Peluqueria" + ubicacion "Palermo" (detectada por la busqueda de Google).
>
> **Resultados:**
> 14 peluquerias en Palermo, mostradas en cards. Cada card tiene:
> - Foto principal del negocio
> - Nombre
> - Rating (si tiene)
> - Direccion y distancia aproximada
> - Horarios disponibles proximos (ej: "Sabado 10:00, 11:00, 14:00...")
> - Cantidad de servicios/recursos
>
> **Filtros disponibles en sidebar:**
> - Categoria (ya filtrado: Peluqueria y estetica)
> - Ubicacion: [Palermo] — con slider de radio: 1 km / 3 km / 5 km / 10 km
> - Dia: [Sabado]
> - Horario: Manana / Tarde / Noche
> - Ordenar por: Relevancia / Distancia / Mejor puntuacion
>
> **Mapa interactivo** a la derecha (en desktop) o toggle (en mobile) con pins de las 14 peluquerias.

**Estado emocional:** "Uh, hay un monton. A ver las fotos..."

**Paso 2.** Lucia filtra por "Sabado" + "Manana" + radio de 3 km. Los resultados bajan a 8 peluquerias. Ordena por "Mejor puntuacion".

**Paso 3.** Ve en primer lugar: "Esencia Studio — 4.8 estrellas — Acevedo 550, Villa Crespo (1.2 km) — Sabado disponible: 10:00, 10:45, 11:30"

> **Lo que Lucia piensa:** "Villa Crespo es al lado. 4.8 estrellas. A ver."

**Paso 4.** Lucia toca la card de Esencia Studio.

> **Lo que Lucia ve:**
> Pagina publica del negocio (perfil completo):
>
> **Header:** "Esencia Studio" con logo
> **Carousel de fotos:** 8 fotos — fachada del local, interior moderno, estacion de lavado, trabajos de color (antes/despues), el equipo sonriendo.
> **Descripcion:** "Estilismo, corte, color y tratamientos capilares. Turnos sin espera."
> **Direccion:** Acevedo 550, Villa Crespo — Mapa interactivo con pin.
> **Horarios:** Lunes a Miercoles 9:00-19:00, Jueves y Viernes 9:00-21:00, Sabados 9:00-16:00.
>
> **Servicios y recursos disponibles:**
> - Cami — Estilista Senior (turno de 45 min) — Foto de Cami
> - Sofi — Colorista (turno de 1:30 hs) — Sin foto
> - Manu — Barbero (turno de 30 min) — Sin foto
> - Sillon 1 — Corte y peinado (45 min)
> - Sillon 2 — Corte y peinado (45 min)
>
> Cada recurso tiene boton: **"Ver disponibilidad"**
>
> **Reviews:** 3 reviews (el negocio es nuevo en la plataforma):
> - "Cami es una genia. Me encanto el corte." — Ana, hace 5 dias — 5 estrellas
> - "Muy buen lugar, limpio y moderno." — Sofia, hace 8 dias — 4 estrellas
> - "Sofi me salvo el color. Recomiendo." — Martina, hace 12 dias — 5 estrellas

**Estado emocional:** "Las fotos estan buenas. Las reviews son positivas. Cami se ve copada. Quiero turno con ella."

---

### Flujo de reserva

**Paso 5.** Lucia toca "Ver disponibilidad" en "Cami — Estilista Senior".

> **Lo que Lucia ve:**
> Pantalla de seleccion de fecha y hora.
> **Recurso seleccionado:** Cami — Estilista Senior (45 min)
>
> **Calendario visual** mostrando los proximos 14 dias. Dias con disponibilidad en negro, dias sin disponibilidad en gris claro. Sabado 4 de abril esta en negro.
>
> Lucia toca "Sabado 4 de abril".
>
> **Horarios disponibles** aparecen debajo:
> - 10:00
> - 10:45
> - 11:30
> - 14:00
> - 14:45
>
> Slots ocupados NO se muestran (no hay franjas en rojo ni "no disponible" — simplemente no aparecen).

**Paso 6.** Lucia toca "10:00".

> **Lo que Lucia ve:**
> **Resumen de reserva:**
> ```
> Esencia Studio
> Cami — Estilista Senior
> Sabado 4 de abril, 10:00 a 10:45
> Acevedo 550, Villa Crespo
>
> Para confirmar tu reserva, necesitas una cuenta.
> ```
> Boton: "Crear cuenta para reservar" / "Ya tengo cuenta — Iniciar sesion"

**Estado emocional:** "Bueno, me tengo que registrar. Ojala sea rapido."

---

### Registro inline

**Paso 7.** Lucia toca "Crear cuenta para reservar".

> **Lo que Lucia ve:**
> Modal de registro (no sale de la pagina de reserva):
> - [G] Continuar con Google
> - [Email] Registrate con email
>
> Nota: "Despues de registrarte, tu reserva se confirma automaticamente."

**Paso 8.** Lucia elige Google. OAuth con lucia.design@gmail.com. En 3 segundos vuelve al flujo de reserva.

> **SISTEMA:**
> - Cuenta de usuario final creada: `type: END_USER`, `status: ACTIVE`.
> - Se obtiene nombre (Lucia Gomez), email y foto de perfil.
> - Se retoma el flujo de reserva con los datos ya seleccionados.

---

### Confirmacion de datos y reserva

**Paso 9.** Lucia vuelve al resumen, ahora con sus datos.

> **Lo que Lucia ve:**
> **Confirmar reserva:**
> ```
> Esencia Studio
> Cami — Estilista Senior
> Sabado 4 de abril, 10:00 a 10:45
> Acevedo 550, Villa Crespo
>
> Tus datos:
> Nombre: Lucia Gomez
> Email: lucia.design@gmail.com
> Telefono: (opcional) [_______________]
>
> Politica de cancelacion: Cancelacion gratuita hasta 24 horas antes.
> ```
> Boton: **"Confirmar reserva"**

**Paso 10.** Lucia completa su telefono (opcional) y toca "Confirmar reserva".

> **SISTEMA:**
> - Se crea la reserva: `status: CONFIRMED`, recurso: Cami, fecha: 2026-04-04 10:00-10:45.
> - Se bloquea el slot de Cami en ese horario — ya no aparece como disponible.
> - Se envia email de confirmacion a Lucia.
> - Se envia notificacion a Valeria (owner) y a Cami (si tiene cuenta de staff): "Nueva reserva: Lucia Gomez, sabado 4/4 10:00, Cami".
> - Se crea entrada en el CRM del negocio: nuevo cliente "Lucia Gomez".
> - Evento: `booking_created`, source: `marketplace`, first_booking: true.

**Paso 11.** Lucia ve la pantalla de confirmacion.

> **Lo que Lucia ve:**
> **Reserva confirmada!**
> Icono de check verde grande.
> ```
> Esencia Studio
> Cami — Estilista Senior
> Sabado 4 de abril, 10:00 a 10:45
> Acevedo 550, Villa Crespo
> ```
> "Te enviamos un email de confirmacion a lucia.design@gmail.com"
> Botones: "Agregar a mi calendario" (genera .ics) | "Ver mis reservas"
> Boton secundario: "Compartir con un amigo" (genera link al perfil del negocio)

**Paso 12.** Lucia toca "Agregar a mi calendario". Se descarga un archivo .ics que agrega el evento a su Google Calendar.

**Estado emocional:** "Listo. En 2 minutos. Sin llamar, sin esperar, sin WhatsApp. El sabado a las 10 voy."

---

### Email de confirmacion

**Paso 13.** Lucia revisa su email.

> **Lo que Lucia ve:**
> Asunto: "Tu reserva en Esencia Studio esta confirmada"
> Cuerpo:
> - Logo de Esencia Studio
> - "Hola Lucia, tu turno esta confirmado:"
> - Detalle completo (recurso, fecha, hora, direccion)
> - Mapa estatico con la ubicacion
> - "Politica de cancelacion: podes cancelar gratis hasta 24 horas antes desde tu cuenta."
> - Link: "Ver o cancelar mi reserva"
> - Footer de RESERVA+

---

### Resultado final del Journey 5

Lucia descubrio Esencia Studio a traves del marketplace buscando en Google. Navego el perfil publico, vio fotos y reviews, selecciono un recurso (Cami), eligio fecha y hora, se registro con Google en medio del flujo (sin perder contexto), y confirmo su reserva. Todo en menos de 4 minutos. Recibio email de confirmacion y agrego el evento a su calendario.

---
---

## Journey 6: Usuario final — Reserva via link directo compartido por WhatsApp

**Protagonista:** Tomas (31 anos, trabaja en finanzas, pelo largo que necesita un corte urgente. Su novia Camila le manda por WhatsApp el link de su peluqueria favorita)
**Contexto:** Tomas nunca uso RESERVA+. No busca en el marketplace. Recibe un link directo.
**Hora:** Viernes 13:20 — Tomas esta almorzando y mirando el celular.

---

### Recepcion del link

**Paso 1.** Camila le manda un WhatsApp a Tomas:

> "Amor, saca turno aca que te van a dejar bien: reservaplus.com/esencia-studio. Pedi con Manu que es el barbero."

**Paso 2.** Tomas toca el link. Se abre directamente el perfil publico de Esencia Studio en el navegador del celular.

> **Lo que Tomas ve:**
> Pagina publica de Esencia Studio (identica a lo que vio Lucia en el Journey 5):
> - Fotos, descripcion, mapa, horarios
> - Lista de recursos con boton "Ver disponibilidad" en cada uno
> - Tomas busca "Manu — Barbero" como le dijo Camila

**Estado emocional:** "Ah, se ve profesional. Donde esta el barbero... ahi."

---

### Reserva directa

**Paso 3.** Tomas toca "Ver disponibilidad" en "Manu — Barbero (30 min)".

> **Lo que Tomas ve:**
> Calendario de proximos 14 dias. Tomas quiere lo antes posible. Ve que hoy viernes tiene un slot a las 18:30.

**Paso 4.** Tomas toca "Viernes" (hoy) y luego "18:30".

**Paso 5.** Resumen de reserva. Le pide registrarse. Tomas no tiene cuenta.

> **Lo que Tomas ve:**
> Mismo flow que Lucia: modal de registro sin salir de la pagina.
> Opciones: Google / Email.

**Paso 6.** Tomas elige email. Ingresa tomas.finanzas@gmail.com, una contrasena, y su nombre.

> **SISTEMA:**
> - Cuenta creada: `type: END_USER`.
> - Se envia email de verificacion (pero no bloquea la reserva — la verificacion se puede hacer despues).
> - Se retoma el flujo de reserva.

**Paso 7.** Tomas confirma la reserva.

> **Lo que Tomas ve:**
> **Confirmar reserva:**
> ```
> Esencia Studio
> Manu — Barbero
> Viernes 3 de abril, 18:30 a 19:00
> Acevedo 550, Villa Crespo
>
> Tus datos:
> Nombre: Tomas Rodriguez
> Email: tomas.finanzas@gmail.com
> ```
> Boton: **"Confirmar reserva"**

**Paso 8.** Tomas toca "Confirmar reserva".

> **SISTEMA:**
> - Reserva creada: `status: CONFIRMED`, recurso: Manu, fecha: hoy 18:30-19:00.
> - Email de confirmacion enviado.
> - Notificacion a Valeria (owner): "Nueva reserva: Tomas Rodriguez, hoy 18:30, Manu".
> - CRM: nuevo cliente "Tomas Rodriguez" con fuente `direct_link`.
> - Evento: `booking_created`, source: `direct_link`.

**Paso 9.** Tomas ve la confirmacion. Todo tardo menos de 2 minutos desde que toco el link de WhatsApp.

**Paso 10.** Le responde a Camila:

> "Listo, saque turno a las 18:30 con Manu. Facil."

**Estado emocional:** "Rapidisimo. Ni tuve que buscar nada, el link me llevo directo."

---

### Diferencias clave con el Journey 5

| Aspecto | Journey 5 (Marketplace) | Journey 6 (Link directo) |
|---|---|---|
| Punto de entrada | Google search → Marketplace | WhatsApp → Perfil publico |
| Descubrimiento | Navega, filtra, compara | Va directo al negocio |
| Tiempo total | ~4 minutos | ~2 minutos |
| Fuente en CRM | `marketplace` | `direct_link` |
| Friccion | Minima (registro inline) | Minima (registro inline) |

---

### Resultado final del Journey 6

Tomas recibio un link directo por WhatsApp, entro al perfil publico del negocio, selecciono recurso y horario, se registro con email, y confirmo su reserva en menos de 2 minutos. El negocio recibio la notificacion y el CRM registro la fuente como link directo. Cero interaccion con el marketplace o buscadores.

---
---

## Journey 7: Manager de sucursal — Gestion del dia a dia

**Protagonista:** Facundo (29 anos, manager de Arena Sports Nunez, la sede con 4 canchas de padel y 2 de futbol 5. Lleva 2 semanas usando RESERVA+)
**Contexto:** Es viernes a la manana. Facundo llega a la sede a las 8:30. Hoy tienen 22 reservas entre todas las canchas. Necesita organizar el dia: ver el calendario, meter una reserva manual que le pidieron por telefono, y bloquear una cancha que esta en mantenimiento.
**Hora:** Viernes 8:35 — Facundo abre RESERVA+ en la tablet de recepcion.

---

### Vista del calendario — dia

**Paso 1.** Facundo entra al backoffice con su cuenta de manager. Va a Calendario.

> **Lo que Facundo ve:**
> **Vista de dia** — Viernes 3 de abril de 2026.
>
> Grilla horaria (eje Y: 8:00 a 23:00, filas de 30 min) x Recursos (eje X: Cancha Padel 1, Padel 2, Padel 3, Padel 4, Futbol 5 A, Futbol 5 B).
>
> **Reservas mostradas como bloques de color:**
> - **Verde:** Confirmada (la mayoria)
> - **Amarillo:** Pendiente (recien creada, esperando confirmacion automatica o manual)
> - **Rojo:** Cancelada (visible en transparencia)
> - **Gris:** Bloqueado (slot no disponible)
>
> Cada bloque muestra: nombre del cliente, hora, y un icono pequeno del estado.
>
> **Ejemplo visual de la manana:**
> ```
>                 | Padel 1       | Padel 2       | Padel 3       | Padel 4       | Futbol A      | Futbol B      |
> 08:00-09:30     |               |               |               |               |               |               |
> 09:00-10:30     | Julian M.     | Lucas P.      |               |               |               |               |
>                 | (verde)       | (verde)       |               |               |               |               |
> 10:30-12:00     | Martin R.     |               | Ana G.        |               |               |               |
>                 | (verde)       |               | (verde)       |               |               |               |
> 12:00-13:00     |               |               |               |               | Equipo Rojo   |               |
>                 |               |               |               |               | (verde)       |               |
> ```
>
> **Totales del dia** en header: "22 reservas hoy | 4 canchas libres ahora | Proxima libre: Padel 3, 10:30"

**Estado emocional:** "Bien, veo todo de un vistazo. Las canchas de la manana estan bastante llenas."

---

### Reserva manual (por telefono)

**Paso 2.** Suena el telefono de la sede. Un cliente habitual, Roberto, pide cancha de padel para hoy a las 16:00. "Anota a nombre mio, Roberto Sanchez."

**Paso 3.** Facundo toca el slot vacio de "Padel 2" a las 16:00 en el calendario.

> **Lo que Facundo ve:**
> Modal de "Crear reserva manual":
> - Recurso: Cancha Padel 2 (pre-seleccionado por donde toco)
> - Fecha: Viernes 3 de abril (pre-seleccionada)
> - Hora inicio: 16:00 (pre-seleccionada)
> - Hora fin: 17:30 (auto-calculada segun duracion del recurso)
> - Nombre del cliente: [_______________]
> - Email del cliente (opcional): [_______________]
> - Telefono del cliente (opcional): [_______________]
> - Notas internas: [_______________]
>
> Boton: "Crear reserva"

**Paso 4.** Facundo completa:
- Nombre: Roberto Sanchez
- Telefono: 11-5555-8888
- Notas: "Cliente habitual. Siempre viene con 3 amigos."

Toca "Crear reserva".

> **SISTEMA:**
> - Reserva creada: `status: CONFIRMED`, `source: MANUAL`, recurso: Padel 2, 16:00-17:30.
> - El slot se bloquea en el calendario. Aparece bloque verde con "Roberto S.".
> - Si Roberto tiene cuenta en RESERVA+, se vincula automaticamente por telefono/email. Si no, se crea entrada de CRM como cliente sin cuenta.
> - No se envia email de confirmacion (reserva manual — el manager la creo por telefono).
> - Evento: `booking_created`, source: `manual`, created_by: `manager`.

**Estado emocional:** "Facil. No tuve que salir del calendario."

---

### Bloqueo de cancha por mantenimiento

**Paso 5.** Facundo se acuerda: la Cancha Padel 4 tiene una gotera en el techo. Llamaron al tecnico que viene a las 14:00 y termina tipo 18:00. Hay que bloquear esas horas.

**Paso 6.** Facundo toca sobre "Padel 4" en la franja de 14:00.

> **Lo que Facundo ve:**
> Mismo modal, pero con opcion en la parte superior: "Crear reserva" | "Bloquear slot"
> Facundo toca "Bloquear slot".
>
> Campos del bloqueo:
> - Recurso: Cancha Padel 4
> - Fecha: Viernes 3 de abril
> - Hora inicio: 14:00
> - Hora fin: [___] — Facundo pone 18:00
> - Motivo (opcional): [_______________] — "Mantenimiento techo - gotera"
> - Recurrente: (o) Solo hoy (o) Repetir [diario/semanal/hasta fecha]
>
> Boton: "Bloquear"

**Paso 7.** Facundo elige "Solo hoy" y toca "Bloquear".

> **SISTEMA:**
> - Se crea bloqueo: `type: BLOCKED`, recurso: Padel 4, 14:00-18:00, motivo: "Mantenimiento techo".
> - El calendario muestra un bloque gris con icono de candado en Padel 4 de 14:00 a 18:00.
> - Los slots de esa cancha en ese rango ya NO aparecen como disponibles en el marketplace.
> - Si habia alguna reserva en ese rango, el sistema la habria alertado: "Hay 1 reserva existente en este rango. Deseas cancelarla?"

**Paso 8.** Facundo verifica: no habia reservas en Padel 4 a esa hora. El bloqueo se creo limpiamente.

**Estado emocional:** "Listo. Padel 4 bloqueada. Nadie va a reservar ahi a la tarde."

---

### Vista semanal

**Paso 9.** Facundo quiere ver como viene el fin de semana. Cambia a "Vista semana" con el toggle.

> **Lo que Facundo ve:**
> Grilla semanal: eje X son los dias (lunes a domingo), eje Y son los horarios, y se puede filtrar por recurso.
> Facundo filtra: "Todas las canchas de padel".
>
> Ve que el sabado esta casi lleno (80% de slots ocupados) pero el domingo tiene varios huecos a la manana.
>
> Vista rapida del sabado:
> - Padel 1: llena de 9:00 a 18:00
> - Padel 2: un hueco a las 12:00
> - Padel 3: dos huecos, 10:30 y 15:00
> - Padel 4: disponible normal (mantenimiento es solo hoy)

**Estado emocional:** "El sabado esta bien. Domingo flojo a la manana. Podria poner una promo..."

---

### Resumen de notificaciones del dia

**Paso 10.** Facundo va a Notificaciones. Ve las del dia:

> **Lo que Facundo ve:**
> - 08:12 — Nueva reserva: Lucas P., Padel 2, 09:00 (marketplace)
> - 08:30 — Recordatorio: 22 reservas programadas para hoy
> - 08:45 — Nueva reserva: Pablo M., Futbol A, 19:00 (marketplace)
> - 09:02 — Cancelacion: Diego R. cancelo Padel 3, 14:00 (con mas de 24hs de anticipacion)

---

### Resultado final del Journey 7

Facundo gestiono su dia como manager: reviso el calendario con todas las reservas en vista de dia con codigo de color, creo una reserva manual por telefono en 30 segundos, bloqueo una cancha por mantenimiento, y reviso la vista semanal para planificar el fin de semana. Todo desde la tablet de recepcion sin llamar a Diego (el owner).

---
---

## Journey 8: Staff (estilista) — Visualizacion de su agenda personal

**Protagonista:** Cami (27 anos, estilista senior en Esencia Studio, invitada como Staff por Valeria)
**Contexto:** Cami fue invitada como miembro Staff por Valeria. Solo puede ver su propia agenda. Es lunes a la manana y quiere saber como viene su semana.
**Hora:** Lunes 8:50 — Cami esta viajando en subte y mira el celular.

---

### Aceptacion de invitacion (primera vez)

**Paso 1.** Cami recibio el email de invitacion el domingo. Lo abre ahora.

> **Lo que Cami ve en su email:**
> Asunto: "Valeria te invito a Esencia Studio en RESERVA+"
> Cuerpo: "Fuiste invitada como Staff de Esencia Studio. Vas a poder ver tu agenda de turnos y saber exactamente que clientes tenes cada dia."
> Boton: "Aceptar invitacion"

**Paso 2.** Cami toca el boton. Se abre RESERVA+ en el navegador.

> **Lo que Cami ve:**
> Pantalla de "Completa tu cuenta":
> - Nombre: [Camila] (pre-llenado del email)
> - Vincular con Google o crear contrasena
> - Rol visible: "Staff de Esencia Studio"

**Paso 3.** Cami se registra con Google.

> **SISTEMA:**
> - Cuenta creada: `type: STAFF`, vinculada a Esencia Studio.
> - Se asocia al recurso "Cami — Estilista Senior" (Valeria puede configurar esta asociacion despues si no es automatica).
> - Permisos: solo lectura de su propia agenda (reservas asignadas al recurso vinculado).
> - NO puede: crear reservas, bloquear slots, ver otros recursos, acceder al CRM, invitar miembros, cambiar configuracion.

---

### Vista de agenda personal

**Paso 4.** Cami entra al backoffice por primera vez.

> **Lo que Cami ve:**
> Interfaz simplificada — sin sidebar completo. Solo:
> - **Mi agenda** (activo)
> - **Mi perfil**
>
> Panel central — "Mi agenda":
> Banner: "Hola Cami. Estos son tus turnos de la semana."
>
> **Vista: Semana actual (Lunes 6 al Sabado 11 de abril)**
>
> | Dia | Turnos | Detalle |
> |---|---|---|
> | Lunes 6 | 6 turnos | 09:00 Maria L. / 09:45 Carolina P. / 10:30 Josefina R. / 14:00 Lucia G. / 14:45 Ana B. / 15:30 Martina S. |
> | Martes 7 | 5 turnos | 09:00 Sofia M. / 10:30 Paula D. / 11:15 Valentina R. / 14:00 Florencia G. / 15:30 Camila N. |
> | Miercoles 8 | 7 turnos | (el dia mas cargado) |
> | Jueves 9 | 4 turnos | |
> | Viernes 10 | 8 turnos | (viernes fuerte) |
> | Sabado 11 | 3 turnos | 09:00-11:15, despues libre |
>
> Cada turno muestra:
> - Hora inicio y fin
> - Nombre del cliente
> - Si el cliente tiene notas previas: icono de nota
> - Estado: confirmado (verde) / nuevo (azul)

**Paso 5.** Cami toca el turno de las 09:00 del lunes — "Maria L."

> **Lo que Cami ve:**
> Detalle del turno:
> ```
> Maria Lopez
> Lunes 6 de abril, 09:00 a 09:45
> Estado: Confirmado
> Notas: "Quiere refrescar las puntas y un brushing"
> Historial: 3 visitas anteriores (ultima: 14/03)
> ```
> Cami no puede editar ni cancelar. Solo ver.

**Estado emocional:** "Perfecto. Veo lo que tengo cada dia. Maria quiere puntas y brushing, ya me preparo."

---

### Notificaciones para Staff

**Paso 6.** A las 11:00, mientras Cami esta atendiendo, le llega una notificacion push:

> "Nuevo turno: Rocio M., miercoles 8/4 a las 16:00"

Cami ve que le sumaron un turno el miercoles. Su agenda se actualizo automaticamente.

**Paso 7.** A las 18:00 le llega otra notificacion:

> "Cancelacion: Florencia G. cancelo su turno del martes 7/4 a las 14:00"

Cami ve que el martes le quedo un hueco a las 14:00. Sabe que alguien puede reservar ese slot desde el marketplace.

> **SISTEMA:**
> - Las notificaciones al staff se envian solo para cambios en SU recurso asignado.
> - Tipos de notificacion para Staff: nueva reserva, cancelacion, cambio de horario.
> - No recibe notificaciones de otros recursos ni metricas generales.

---

### Lo que Cami NO puede hacer

Cami intenta ir a una URL de backoffice que le mando Valeria por WhatsApp (el CRM):

> **Lo que Cami ve:**
> Pantalla de "Acceso no autorizado":
> "No tenes permisos para ver esta seccion. Si crees que es un error, contacta al administrador de Esencia Studio."

Cami entiende. Su rol es ver su agenda, no gestionar el negocio.

---

### Resultado final del Journey 8

Cami acepto su invitacion como Staff, entro al backoffice y ve una interfaz simplificada con solo su agenda personal. Puede ver sus turnos de la semana, el detalle de cada cliente (nombre, hora, notas, historial de visitas), y recibe notificaciones cuando le agregan o cancelan turnos. No puede editar, crear ni acceder a otras secciones del backoffice. Todo funciona desde el celular.

---
---

## Journey 9: Owner — Revision del CRM y metricas de clientes

**Protagonista:** Valeria (la misma del Journey 1, 5 semanas despues de registrarse en RESERVA+)
**Contexto:** Esencia Studio lleva 5 semanas en la plataforma. Valeria quiere entender como le esta yendo: cuantos clientes nuevos, quienes son los habituales, si hay alguien que no volvio. Es domingo a la noche y quiere revisar los numeros.
**Hora:** Domingo 21:30 — Valeria con el notebook en la mesa del living.

---

### Acceso al CRM

**Paso 1.** Valeria entra al backoffice y va a "CRM" en el sidebar.

> **Lo que Valeria ve:**
> Seccion CRM con tres subsecciones en tabs:
> - **Lista de clientes** (activo)
> - **Metricas**
> - **Exportar** (solo en plan Pro)
>
> **Lista de clientes:**
> Tabla con columnas:
> - Nombre
> - Email
> - Telefono
> - Total de visitas
> - Ultima visita
> - Frecuencia (semanal / quincenal / mensual / esporadico)
> - Estado (activo / en riesgo / inactivo)
> - Fuente (marketplace / direct_link / manual)
>
> **Filtros superiores:**
> - Buscar por nombre/email
> - Filtrar por estado: Todos / Activo / En riesgo / Inactivo
> - Filtrar por fuente: Todas / Marketplace / Link directo / Manual
> - Ordenar por: Ultima visita / Total visitas / Nombre
>
> **Datos reales de Esencia Studio a las 5 semanas:**
> - 47 clientes totales en el CRM
> - 38 activos, 6 en riesgo, 3 inactivos

**Estado emocional:** "47 clientes? No tenia idea. A ver quienes son."

---

### Exploracion de la lista

**Paso 2.** Valeria ordena por "Total de visitas" descendente. Ve los clientes mas frecuentes:

> | Nombre | Visitas | Ultima visita | Frecuencia | Estado | Fuente |
> |---|---|---|---|---|---|
> | Maria Lopez | 5 | 04/04 | Semanal | Activo | direct_link |
> | Ana Beltran | 4 | 02/04 | Semanal | Activo | marketplace |
> | Carolina Perez | 4 | 01/04 | Semanal | Activo | direct_link |
> | Lucia Gomez | 3 | 28/03 | Quincenal | Activo | marketplace |
> | Sofia Martinez | 3 | 30/03 | Quincenal | Activo | marketplace |
> | Martina Suarez | 2 | 15/03 | Mensual | En riesgo | direct_link |
> | ... | ... | ... | ... | ... | ... |

**Paso 3.** Valeria nota que Martina Suarez esta "En riesgo". Toca su nombre.

> **Lo que Valeria ve:**
> **Perfil del cliente: Martina Suarez**
> - Email: martina.s@gmail.com
> - Telefono: 11-4444-2222
> - Primera visita: 08/03/2026
> - Total visitas: 2
> - Ultima visita: 15/03/2026 (hace 16 dias)
> - Frecuencia estimada: Mensual
> - Estado: **En riesgo** (badge naranja) — "No reservo en mas de 15 dias segun su frecuencia estimada"
> - Recurso preferido: Sofi — Colorista
> - Fuente original: direct_link
>
> **Historial de visitas:**
> | Fecha | Recurso | Estado |
> |---|---|---|
> | 15/03 10:00 | Sofi — Colorista | Completada |
> | 08/03 14:00 | Sofi — Colorista | Completada |

**Estado emocional:** "Martina vino dos veces a hacerse el color con Sofi y no volvio. Deberia mandarle algo."

> **SISTEMA:**
> - El estado "En riesgo" se calcula automaticamente: si un cliente no reserva dentro de 1.5x su frecuencia promedio, pasa a "En riesgo". Si pasa 3x, pasa a "Inactivo".
> - El CRM se construye automaticamente con cada reserva. No requiere carga manual.
> - Cada reserva completada alimenta: total visitas, ultima visita, frecuencia, recurso preferido.

---

### Tab de metricas

**Paso 4.** Valeria toca el tab "Metricas".

> **Lo que Valeria ve:**
> **Metricas de clientes — Ultimos 30 dias**
>
> Cards de resumen:
> - **Clientes nuevos:** 18 (este mes) — flecha verde +12 vs mes anterior (primeras semanas)
> - **Clientes recurrentes:** 22 — "Clientes que reservaron mas de una vez"
> - **Tasa de retencion:** 68% — "De los clientes que vinieron hace 2+ semanas, el 68% volvio"
> - **Reservas totales:** 73 — flecha verde +45 vs mes anterior
> - **Cancelaciones:** 4 (5.5%) — flecha verde (bajo)
>
> **Grafico de barras:** Reservas por semana (semana 1: 8, semana 2: 14, semana 3: 21, semana 4: 19, semana 5: 11 — parcial)
>
> **Grafico de torta:** Fuente de clientes — Marketplace: 55%, Link directo: 35%, Manual: 10%
>
> **Top recursos:**
> 1. Cami — Estilista Senior: 28 reservas
> 2. Sofi — Colorista: 19 reservas
> 3. Manu — Barbero: 15 reservas
> 4. Sillon 1: 6 reservas
> 5. Sillon 2: 5 reservas

**Estado emocional:** "68% de retencion, 47 clientes en 5 semanas, la mayoria viene del marketplace. Esto esta andando."

---

### Exportacion de datos

**Paso 5.** Valeria quiere mandarle los datos a su contadora. Toca el tab "Exportar".

> **Lo que Valeria ve:**
> Opciones de exportacion:
> - Exportar lista de clientes (CSV)
> - Exportar historial de reservas (CSV)
> - Rango de fechas: [Desde] [Hasta]
> - Boton: "Descargar CSV"
>
> Nota: "Disponible en plan Pro."

**Paso 6.** Valeria exporta la lista de clientes y el historial de reservas del mes. Se descargan dos archivos CSV.

> **SISTEMA:**
> - CSV generado con todos los campos del CRM.
> - Headers: nombre, email, telefono, visitas, ultima_visita, frecuencia, estado, fuente.
> - Datos anonimizados si el cliente no dio consentimiento (caso edge, no aplica aqui).

**Estado emocional:** "Tengo los datos, se los mando a la contadora. Esto antes era imposible con el cuaderno."

---

### Resultado final del Journey 9

Valeria reviso el CRM completo de su negocio: 47 clientes auto-generados a partir de reservas, con historial de visitas, frecuencia, estado de riesgo, y fuente de adquisicion. Identifico una cliente en riesgo (Martina). Vio metricas de retencion, crecimiento y reservas por recurso. Exporto datos en CSV para su contadora. Todo generado automaticamente sin carga manual.

---
---

## Journey 10: Usuario final — Cancelacion de reserva segun politica del negocio

**Protagonista:** Lucia (la misma del Journey 5, que habia reservado con Cami en Esencia Studio para el sabado a las 10:00)
**Contexto:** Es viernes a las 15:00. Lucia acaba de enterarse que tiene que ir a una boda el sabado a la manana. Necesita cancelar su turno con Cami.
**Hora:** Viernes 15:00 — Lucia esta en la oficina.

---

### Escenario A: Cancelacion dentro del plazo (exitosa)

**Paso 1.** Lucia abre RESERVA+ desde el link del email de confirmacion ("Ver o cancelar mi reserva") o entra a su cuenta.

> **Lo que Lucia ve al entrar a su cuenta:**
> Seccion "Mis reservas":
>
> **Reservas activas:**
> ```
> Esencia Studio
> Cami — Estilista Senior
> Sabado 4 de abril, 10:00 a 10:45
> Acevedo 550, Villa Crespo
> Estado: Confirmada
> ```
> Botones: **"Cancelar reserva"** | "Ver detalle"

**Paso 2.** Lucia toca "Cancelar reserva".

> **Lo que Lucia ve:**
> Modal de confirmacion:
> ```
> Estas segura de que queres cancelar?
>
> Esencia Studio — Cami, Sabado 4/4 10:00
>
> Politica de cancelacion de este negocio:
> Cancelacion gratuita hasta 24 horas antes del turno.
>
> Tu turno es manana a las 10:00.
> Ahora son las 15:00 del viernes.
> Tiempo restante para cancelar gratis: 19 horas.
>
> [Cancelar reserva]  [Volver]
> ```

**Paso 3.** Lucia toca "Cancelar reserva".

> **SISTEMA:**
> - La reserva pasa a estado `CANCELLED`.
> - El slot de Cami el sabado a las 10:00 se libera. Vuelve a estar disponible en el marketplace.
> - Se envia email de cancelacion a Lucia: "Tu reserva en Esencia Studio fue cancelada."
> - Se envia notificacion a Valeria (owner) y a Cami (staff): "Lucia G. cancelo su turno del sabado 4/4 10:00."
> - CRM: la reserva queda registrada como cancelada en el historial de Lucia.
> - Evento: `booking_cancelled`, reason: `user_cancelled`, within_policy: true.

**Paso 4.** Lucia ve la confirmacion.

> **Lo que Lucia ve:**
> "Tu reserva fue cancelada."
> "Si queres, podes reservar otro horario."
> Boton: "Reservar de nuevo en Esencia Studio"

**Estado emocional:** "Listo. Sin drama. No tuve que llamar ni dar explicaciones."

---

### Escenario B: Cancelacion fuera del plazo (bloqueada)

**Protagonista alternativo:** Roberto (el cliente que Facundo anoto manualmente en el Journey 7 para la cancha de padel). Roberto quiere cancelar su cancha pero es muy tarde.

**Contexto:** Roberto reservo Cancha Padel 2 en Arena Sports Nunez para hoy viernes a las 16:00. Son las 14:30. La politica de Arena Sports es: cancelacion gratuita hasta 2 horas antes.

**Paso 5.** Roberto entra a su cuenta y toca "Cancelar reserva" en su reserva de las 16:00.

> **Lo que Roberto ve:**
> Modal de aviso:
> ```
> No es posible cancelar esta reserva.
>
> Arena Sports Nunez — Cancha Padel 2, Viernes 3/4 16:00
>
> Politica de cancelacion de este negocio:
> Cancelacion gratuita hasta 2 horas antes del turno.
>
> Tu turno es hoy a las 16:00.
> Ahora son las 14:30.
> El plazo para cancelar vencio a las 14:00.
>
> Si necesitas ayuda, contacta al negocio directamente.
> Telefono: 11-3333-7777
>
> [Entendido]
> ```

**Paso 6.** Roberto no puede cancelar. El sistema lo bloquea.

> **SISTEMA:**
> - La cancelacion es rechazada: `within_policy: false`, `deadline_passed: true`.
> - La reserva sigue en estado `CONFIRMED`.
> - El slot NO se libera.
> - Roberto puede contactar al negocio directamente para resolver.
> - Evento: `cancellation_attempted`, blocked: true, reason: `past_deadline`.

**Estado emocional de Roberto:** "Bueno, llego tarde. Mi culpa. Voy a ir igual."

---

### Escenario C: Owner cancela desde el backoffice

**Contexto alternativo:** A veces el negocio necesita cancelar. Valeria tiene que cancelar todos los turnos del lunes porque hay un corte de agua.

**Paso 7.** Valeria va al Calendario, selecciona el lunes, ve 6 turnos de Cami y 4 de Sofi.

**Paso 8.** Valeria selecciona multiples turnos (checkbox) y toca "Cancelar seleccionados".

> **Lo que Valeria ve:**
> Modal de cancelacion masiva:
> ```
> Vas a cancelar 10 reservas del lunes 6 de abril.
>
> Clientes afectados: Maria L., Carolina P., Josefina R., Lucia G., Ana B.,
> Martina S., Sofia M., Paula D., Valentina R., Florencia G.
>
> Motivo (se envia a los clientes): [_______________]
> Valeria escribe: "Pedimos disculpas, cerramos el lunes por corte de agua.
> Contactanos para reprogramar."
>
> [Cancelar 10 reservas]  [Volver]
> ```

**Paso 9.** Valeria confirma.

> **SISTEMA:**
> - 10 reservas pasan a `CANCELLED`, `cancelled_by: BUSINESS`, motivo: corte de agua.
> - Se envia email a cada cliente: "Esencia Studio cancelo tu turno del lunes. Motivo: corte de agua. Podes reservar otro horario desde tu cuenta."
> - Los slots se liberan.
> - CRM: las cancelaciones se registran como "cancelado por negocio" (no afecta metricas del cliente).
> - Evento: `booking_cancelled_by_business`, count: 10.

---

### Resultado final del Journey 10

Se cubrieron tres escenarios de cancelacion: (A) usuario cancela dentro del plazo — exito, slot liberado, notificaciones enviadas; (B) usuario intenta cancelar fuera del plazo — bloqueado por politica del negocio; (C) owner cancela desde el backoffice con motivo que se envia a los clientes. El sistema respeta la politica configurada por cada negocio y mantiene trazabilidad completa en el CRM.

---
---

## Journey 11: Owner — Invitacion de miembros y asignacion de roles

**Protagonista:** Valeria (misma del Journey 1 y 9, ahora 6 semanas despues del onboarding)
**Contexto:** Valeria quiere profesionalizar la gestion. Decidio invitar a sus 3 estilistas como Staff para que vean sus agendas, y a su hermana Julieta como Manager para que pueda gestionar el calendario y las reservas cuando Valeria no esta.
**Hora:** Lunes 9:00 — Valeria llega al local antes que el equipo.

---

### Acceso a la seccion de miembros

**Paso 1.** Valeria entra al backoffice, va a "Miembros" en el sidebar.

> **Lo que Valeria ve:**
> Seccion Miembros.
> Tabla actual:
> | Nombre | Email | Rol | Estado | Desde |
> |---|---|---|---|---|
> | Valeria Esencia | valeria.esencia@gmail.com | Owner | Activo | 23/02 |
>
> Solo ella. Boton: **"+ Invitar miembro"**
>
> Indicador de plan: "Plan Pro: hasta 5 miembros (1/5 usados)"

---

### Invitacion de Manager

**Paso 2.** Valeria toca "+ Invitar miembro" para invitar a su hermana Julieta.

> **Lo que Valeria ve:**
> Modal de invitacion:
> - Email: [_______________]
> - Rol: [dropdown]
>   - **Manager** — "Gestiona calendario, crea reservas manuales, bloquea slots, ve CRM. No puede cambiar configuracion ni plan."
>   - **Staff** — "Ve unicamente su propia agenda. Solo lectura."
> - Alcance: [dropdown] (en modo sede unica, solo hay una opcion: "Esencia Studio")
>
> Campos adicionales para Manager:
> - Permisos especificos (toggles):
>   - [x] Ver y gestionar calendario
>   - [x] Crear reservas manuales
>   - [x] Bloquear slots
>   - [x] Ver CRM
>   - [ ] Exportar datos (desactivado por defecto)
>
> Boton: "Enviar invitacion"

**Paso 3.** Valeria llena: julieta.esencia@gmail.com, Rol: Manager, todos los permisos activos incluyendo exportar datos.

> **SISTEMA:**
> - Invitacion creada: `role: MANAGER`, `scope: ALL` (sede unica = acceso completo).
> - Email enviado a Julieta con link de aceptacion.
> - Estado en tabla: "Pendiente".
> - 2/5 miembros usados.

---

### Invitacion de Staff (las 3 estilistas)

**Paso 4.** Valeria invita a Cami, Sofi y Manu como Staff. Repite el proceso 3 veces.

**Invitacion 1:**
- Email: cami.estilista@gmail.com
- Rol: Staff

> **Lo que Valeria ve como paso adicional para Staff:**
> "Asociar a un recurso (opcional pero recomendado):"
> [dropdown] Cami — Estilista Senior / Sofi — Colorista / Manu — Barbero / Sillon 1 / Sillon 2 / Sin asignar
>
> "El miembro Staff vera unicamente las reservas del recurso asociado."

Valeria asocia a Cami con "Cami — Estilista Senior".

**Invitacion 2:**
- Email: sofi.colorista@gmail.com — Rol: Staff — Asociada a: "Sofi — Colorista"

**Invitacion 3:**
- Email: manu.barbero@gmail.com — Rol: Staff — Asociado a: "Manu — Barbero"

> **SISTEMA:**
> - 3 invitaciones enviadas con `role: STAFF`, cada una vinculada a un recurso.
> - Tabla de miembros actualizada:
>
> | Nombre | Email | Rol | Recurso | Estado | Desde |
> |---|---|---|---|---|---|
> | Valeria Esencia | valeria.esencia@gmail.com | Owner | — | Activo | 23/02 |
> | Julieta Esencia | julieta.esencia@gmail.com | Manager | — | Pendiente | 06/04 |
> | Cami | cami.estilista@gmail.com | Staff | Cami — Estilista Senior | Pendiente | 06/04 |
> | Sofi | sofi.colorista@gmail.com | Staff | Sofi — Colorista | Pendiente | 06/04 |
> | Manu | manu.barbero@gmail.com | Staff | Manu — Barbero | Pendiente | 06/04 |
>
> 5/5 miembros usados. Plan Pro al limite.

**Estado emocional:** "Listo. Los 4 invitados. Cuando lleguen les digo que acepten la invitacion."

---

### El equipo acepta durante la manana

**Paso 5.** A las 9:30 llega Cami. Valeria le dice: "Fijate el email, te llego una invitacion de RESERVA+. Aceptala y vas a poder ver todos tus turnos."

Cami acepta (como en el Journey 8). En 1 minuto ya esta adentro.

**Paso 6.** A las 9:45 llega Sofi. Mismo proceso. Acepta con Google.

**Paso 7.** A las 10:00 llega Manu. Acepta con email y contrasena.

**Paso 8.** Julieta acepta desde su casa a las 11:00. Entra como Manager.

> **Lo que Valeria ve en la tabla de miembros a las 12:00:**
>
> | Nombre | Email | Rol | Recurso | Estado | Desde |
> |---|---|---|---|---|---|
> | Valeria Esencia | valeria.esencia@gmail.com | Owner | — | Activo | 23/02 |
> | Julieta Esencia | julieta.esencia@gmail.com | Manager | — | **Activo** | 06/04 |
> | Camila Garcia | cami.estilista@gmail.com | Staff | Cami — Estilista Senior | **Activo** | 06/04 |
> | Sofia Morales | sofi.colorista@gmail.com | Staff | Sofi — Colorista | **Activo** | 06/04 |
> | Manuel Torres | manu.barbero@gmail.com | Staff | Manu — Barbero | **Activo** | 06/04 |

**Estado emocional:** "Todos adentro. Cami ya esta mirando sus turnos en el celular. Sofi tambien. Manu dice que esta buenisimo."

---

### Gestion de permisos

**Paso 9.** Valeria se da cuenta de que quiere que Julieta NO pueda exportar datos de CRM (lo habia activado por error). Toca "Editar" en la fila de Julieta.

> **Lo que Valeria ve:**
> Modal de edicion de miembro:
> - Rol: Manager (no editable sin reasignar)
> - Permisos:
>   - [x] Ver y gestionar calendario
>   - [x] Crear reservas manuales
>   - [x] Bloquear slots
>   - [x] Ver CRM
>   - **[ ] Exportar datos** — Valeria lo desactiva
>
> Boton: "Guardar cambios"

**Paso 10.** Valeria guarda. Julieta ya no puede exportar.

> **SISTEMA:**
> - Permisos actualizados en tiempo real.
> - Si Julieta intenta exportar, ve mensaje de "No tenes permisos para esta accion."

---

### Limites del plan

**Paso 11.** Valeria piensa: "Deberia invitar tambien a la chica de recepcion..." Toca "+ Invitar miembro".

> **Lo que Valeria ve:**
> Modal con aviso en amarillo:
> "Llegaste al limite de miembros de tu plan Pro (5/5). Para invitar mas miembros, actualiza al plan Business."
> Link: "Ver planes"
> El formulario esta deshabilitado.

**Estado emocional:** "Bueno, por ahora con 5 estamos bien. Si necesito mas, upgrade."

---

### Resultado final del Journey 11

Valeria invito a 4 miembros del equipo: 1 manager (su hermana, con permisos personalizados) y 3 staff (cada estilista vinculado a su recurso). Todos aceptaron en la manana. La tabla de miembros refleja el estado de cada uno. Valeria ajusto permisos de un manager post-invitacion. Llego al limite del plan Pro (5 miembros) y sabe que necesita Business si quiere agregar mas.

---
---

## Journey 12: Usuario final — Registro con Google OAuth y gestion de historial

**Protagonista:** Camila (33 anos, profesora de yoga, usa RESERVA+ para reservar en varios negocios: la peluqueria, el restaurante de los viernes, y sesiones con su nutricionista. Lleva 2 meses usando la plataforma)
**Contexto:** Camila quiere revisar su historial de reservas, ver sus proximos turnos, y gestionar su cuenta. Ademas, quiere contarle a su mama como registrarse.
**Hora:** Sabado 10:00 — Camila esta desayunando tranquila.

---

### Registro original de Camila (flashback)

**Paso 1.** Hace 2 meses, Camila entro por primera vez al marketplace buscando un nutricionista. Vio un perfil que le gusto y quiso reservar. Le pidio registrarse.

> **Lo que Camila vio en ese momento:**
> Modal de registro inline (sin salir del flujo de reserva):
> - **[G] Continuar con Google** — boton prominente
> - [Email] Registrate con email
>
> Nota debajo: "Usamos tu cuenta de Google solo para crear tu perfil. No publicamos nada ni accedemos a tus datos."

**Paso 2.** Camila toco "Continuar con Google".

> **Lo que Camila vio:**
> Popup de Google OAuth:
> "RESERVA+ quiere acceder a tu cuenta de Google"
> - Ver tu nombre y foto de perfil
> - Ver tu direccion de email
> Boton: "Permitir"

**Paso 3.** Camila toco "Permitir".

> **SISTEMA:**
> - OAuth completado. Se obtuvo: nombre (Camila Ruiz), email (camila.yoga@gmail.com), foto de perfil.
> - Cuenta creada: `type: END_USER`, `auth_provider: GOOGLE`, `status: ACTIVE`.
> - No se pidio contrasena (autenticacion via Google).
> - No se pidio verificar email (Google ya lo verifica).
> - Se retorno al flujo de reserva inmediatamente.
> - Tiempo total de registro: ~5 segundos.

**Estado emocional (en ese momento):** "Wow, ni tuve que escribir nada. Un boton y ya estoy adentro."

---

### Login habitual (presente)

**Paso 4.** Hoy sabado, Camila entra a reservaplus.com. Toca "Iniciar sesion".

> **Lo que Camila ve:**
> - [G] Continuar con Google
> - [Email] Iniciar sesion con email
>
> Camila toca Google. Como ya tiene sesion de Google activa en el navegador, entra en 1 segundo. Sin contrasena, sin nada.

> **SISTEMA:**
> - OAuth login. Se verifica el token con Google.
> - Session creada. Redirect al home de usuario.

---

### Home del usuario y reservas activas

**Paso 5.** Camila entra a su cuenta.

> **Lo que Camila ve:**
> **Home de usuario:**
> Header con foto de perfil (de Google) y "Hola, Camila"
>
> **Seccion "Tus proximas reservas":**
> ```
> 1. Lic. Martin Herrera — Sesion online (Videollamada)
>    Martes 7 de abril, 15:00 a 15:50
>    Link de Google Meet incluido
>    [Ver detalle] [Cancelar]
>
> 2. Trattoria Nonna — Mesa para 2
>    Viernes 10 de abril, 21:00 a 22:30
>    Defensa 1100, San Telmo
>    [Ver detalle] [Cancelar]
>
> 3. Esencia Studio — Sofi, Colorista
>    Sabado 18 de abril, 10:00 a 11:30
>    Acevedo 550, Villa Crespo
>    [Ver detalle] [Cancelar]
> ```
>
> **Navegacion inferior (mobile) o sidebar (desktop):**
> - Inicio (activo)
> - Mis reservas
> - Explorar (marketplace)
> - Mi perfil

**Estado emocional:** "Ahi estan todos mis turnos. El martes nutricionista online, viernes la trattoria, sabado que viene el color."

---

### Historial completo de reservas

**Paso 6.** Camila toca "Mis reservas" en la navegacion.

> **Lo que Camila ve:**
> Dos tabs:
> - **Proximas** (3 reservas — las que vio en el home)
> - **Pasadas** (historico completo)
>
> Camila toca "Pasadas".
>
> **Reservas pasadas (ultimos 2 meses):**
>
> | Fecha | Negocio | Servicio | Estado |
> |---|---|---|---|
> | 28/03 | Lic. Martin Herrera | Sesion online | Completada |
> | 21/03 | Esencia Studio | Cami — Corte | Completada |
> | 14/03 | Lic. Martin Herrera | Sesion online | Completada |
> | 13/03 | Trattoria Nonna | Mesa para 4 | Completada |
> | 07/03 | Esencia Studio | Sofi — Color | Completada |
> | 28/02 | Lic. Martin Herrera | Sesion online | Completada |
> | 22/02 | Trattoria Nonna | Mesa para 2 | **Cancelada** |
> | 14/02 | Lic. Martin Herrera | Sesion online | Completada |
> | 08/02 | Nutri Fit — Lic. Ana Torres | Consulta presencial | Completada |
>
> Cada fila es tocable para ver detalle.
>
> **Filtros:**
> - Filtrar por negocio: Todos / Esencia Studio / Trattoria Nonna / Lic. Martin Herrera / ...
> - Filtrar por estado: Todos / Completadas / Canceladas

**Paso 7.** Camila toca la reserva cancelada del 22/02 en Trattoria Nonna.

> **Lo que Camila ve:**
> **Detalle de reserva cancelada:**
> ```
> Trattoria Nonna — Mesa para 2
> Viernes 22 de febrero, 21:00 a 22:30
> Estado: Cancelada por vos (20/02 a las 16:00)
> Motivo: Cancelacion dentro del plazo (48 hs antes)
> ```

**Estado emocional:** "Ah si, esa vez cancele porque llovio y no queria salir. Se ve todo el historial."

---

### Gestion del perfil

**Paso 8.** Camila va a "Mi perfil".

> **Lo que Camila ve:**
> **Mi perfil:**
> - Foto de perfil: (foto de Google, no editable desde aca — "Cambiar en tu cuenta de Google")
> - Nombre: Camila Ruiz
> - Email: camila.yoga@gmail.com (no editable — vinculado a Google)
> - Telefono: 11-6666-3333 (editable)
> - Metodo de autenticacion: Google — icono de Google con check verde
>
> **Preferencias:**
> - Notificaciones por email: [toggle ON]
> - Recordatorio 24hs antes: [toggle ON]
> - Recordatorio 1 hora antes: [toggle OFF]
>
> **Cuenta:**
> - "Cerrar sesion"
> - "Eliminar mi cuenta" (link rojo discreto al final)

**Paso 9.** Camila activa "Recordatorio 1 hora antes" porque la ultima vez casi se olvida del nutricionista.

> **SISTEMA:**
> - Preferencia guardada. A partir de ahora, Camila recibe recordatorio por email 24hs antes Y 1 hora antes de cada reserva.

---

### Camila le explica a su mama como registrarse

**Paso 10.** La mama de Camila (Graciela, 58 anos) le pregunta por WhatsApp como reservar en Trattoria Nonna. Camila le manda:

> "Ma, entra aca: reservaplus.com/trattoria-nonna. Cuando quieras reservar te va a pedir que te hagas cuenta. Toca 'Continuar con Google', elegis tu email de Gmail, y listo. Es un boton y entras."

**Paso 11.** Graciela entra al link, toca "Reservar" en una mesa para 4, le pide registrarse, toca "Continuar con Google", selecciona su Gmail, y en 5 segundos tiene cuenta y esta en el flujo de reserva.

> **SISTEMA:**
> - Nueva cuenta: `type: END_USER`, `auth_provider: GOOGLE`, nombre: Graciela Ruiz.
> - Flujo identico al de cualquier usuario: registro inline → retorno a reserva → confirmacion.

**Estado emocional de Graciela:** "Ay, fue re facil! Solo toque el boton de Google."

**Estado emocional de Camila:** "Hasta mi mama pudo. Exito."

---

### Resultado final del Journey 12

Camila usa RESERVA+ con autenticacion de Google OAuth: registro en 5 segundos, login en 1 segundo (sin contrasena). Tiene cuenta activa con reservas en 3 negocios distintos (peluqueria, restaurante, nutricionista). Su historial muestra reservas completadas, canceladas, con filtros por negocio y estado. Gestiona su perfil y preferencias de notificacion. El registro con Google es tan simple que hasta su mama de 58 anos lo completo sin ayuda.

---
---

## Apendice: Matriz de permisos por rol

| Accion | Owner | Manager | Staff | Usuario final |
|---|---|---|---|---|
| Configurar negocio | Si | No | No | — |
| Cambiar plan | Si | No | No | — |
| Invitar miembros | Si | No | No | — |
| Ver calendario completo | Si | Si (su scope) | No | — |
| Crear reserva manual | Si | Si | No | — |
| Bloquear slots | Si | Si | No | — |
| Ver CRM completo | Si | Si (su scope) | No | — |
| Exportar datos | Si | Configurable | No | — |
| Ver su propia agenda | Si | Si | Si | — |
| Reservar | — | — | — | Si |
| Cancelar reserva propia | — | — | — | Si (segun politica) |
| Ver historial propio | — | — | — | Si |

---

## Apendice: Tipos de recurso

| Tipo | Descripcion | Ejemplo | Requiere ubicacion | Genera link virtual |
|---|---|---|---|---|
| Espacio fisico | Un lugar o infraestructura reservable | Sillon, mesa, cancha, sala | Si (hereda del negocio) | No |
| Persona | Un profesional o prestador de servicio | Estilista, barbero, profesor | Si (hereda del negocio) | No |
| Remoto | Servicio que se presta a distancia | Sesion online, consulta virtual | No | Si (Google Meet / Zoom / custom) |

---

## Apendice: Estados de reserva

| Estado | Color en calendario | Significado |
|---|---|---|
| Confirmed | Verde | Reserva activa y confirmada |
| Pending | Amarillo | Reserva creada, esperando confirmacion |
| Cancelled | Rojo (transparente) | Cancelada por usuario o negocio |
| Completed | Verde oscuro | Turno ya realizado |
| Blocked | Gris | Slot bloqueado por el negocio (no es reserva) |

---

## Apendice: Fuentes de adquisicion en CRM

| Fuente | Descripcion | Ejemplo |
|---|---|---|
| marketplace | Cliente descubrio el negocio buscando en RESERVA+ | Lucia en Journey 5 |
| direct_link | Cliente accedio via link compartido por el negocio | Tomas en Journey 6 |
| manual | Reserva creada manualmente por owner/manager | Roberto en Journey 7 |

---

## Apendice: Modos de operacion

| Modo | Sucursales | Caso de uso | Managers |
|---|---|---|---|
| Sin sucursales | 0 | Profesional independiente, freelancer | No aplica |
| Sede unica | 1 (auto-creada) | Peluqueria, restaurante, consultorio | Opcionales (mismo scope) |
| Multi-sucursal | 2+ | Cadena, franquicia, complejo deportivo | Recomendados (scope por sucursal) |

---

> **Nota final:** Estos journeys cubren los flujos principales de RESERVA+ v3. Cada escena tiene suficiente detalle para que un disenador pueda prototipar la pantalla, un developer pueda entender los estados del sistema, y un QA pueda disenar test cases. Si leiste un journey y no te pudiste imaginar sentado en el lugar del protagonista, necesita mas detalle.
