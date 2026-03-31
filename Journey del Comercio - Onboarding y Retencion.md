# Journey del Comercio: Onboarding y Retención — RESERVA+ v3

> Documento operativo para el equipo de Customer Success, Ventas y Producto. Este es el playbook completo para captar un negocio de servicios (peluquería, restaurante, cancha deportiva, gimnasio, profesional independiente, centro de salud), onboardearlo en la plataforma RESERVA+, activarlo, convertirlo a un plan pago y retenerlo a largo plazo. Un nuevo integrante del equipo debería poder seguir este documento desde el día 1.

**Última actualización:** Marzo 2026
**Versión:** 3.0 — Plataforma generalizada multi-industria
**Objetivo MVP:** 10 negocios pagos activos en 3+ industrias distintas

---

## Tabla de Contenidos

1. [Visión general del journey](#1-visión-general-del-journey)
2. [Fase 1: Descubrimiento y captación](#2-fase-1-descubrimiento-y-captación)
3. [Fase 2: Registro y onboarding](#3-fase-2-registro-y-onboarding)
4. [Fase 3: Activación](#4-fase-3-activación)
5. [Fase 4: Conversión a plan pago](#5-fase-4-conversión-a-plan-pago)
6. [Fase 5: Retención](#6-fase-5-retención)
7. [Fase 6: Expansión](#7-fase-6-expansión)
8. [Onboarding diferenciado por tipo de negocio](#8-onboarding-diferenciado-por-tipo-de-negocio)
9. [Momentos de activación clave](#9-momentos-de-activación-clave)
10. [Estrategia de retención y valor del CRM](#10-estrategia-de-retención-y-valor-del-crm)
11. [Playbook de Customer Success para los primeros 10 negocios](#11-playbook-de-customer-success-para-los-primeros-10-negocios)
12. [Scripts y templates de comunicación](#12-scripts-y-templates-de-comunicación)
13. [Métricas de salud del comercio](#13-métricas-de-salud-del-comercio)
14. [Apéndices](#14-apéndices)

---

## 1. Visión general del journey

### 1.1 El journey en una página

```
DESCUBRIMIENTO → REGISTRO → ONBOARDING → ACTIVACIÓN → RETENCIÓN → EXPANSIÓN
     |               |            |             |            |            |
  Nos conoce     Crea cuenta   Configura     Primera      Uso         Más
  por algún      y elige       recursos,     reserva      regular,    sedes,
  canal          modo de       horarios,     recibida     CRM,        más
                 operación     miembros      desde link   métricas    miembros
                                             público
```

### 1.2 Definiciones fundamentales de RESERVA+ v3

RESERVA+ es una plataforma SaaS B2B2C de reservas generalizada para **cualquier negocio de servicios**. No somos un vertical de canchas deportivas: somos la infraestructura de reservas para peluquerías, restaurantes, gimnasios, canchas, consultorios, estudios de yoga, espacios de coworking, y cualquier negocio que necesite gestionar turnos, citas o reservas.

**Modelo de operación del negocio:**

| Modo | Descripción | Ejemplo típico |
|------|-------------|----------------|
| **Sin sucursales** | Negocio único, sin concepto de sede | Peluquero independiente, nutricionista |
| **Sede única (HQ)** | Un solo local con estructura organizativa | Restaurante, barbería, estudio de pilates |
| **Multi-sucursal** | Varias sedes bajo una misma marca | Cadena de gimnasios, franquicia de peluquerías |

**Tipos de recurso reservable:**

| Tipo | Descripción | Ejemplos |
|------|-------------|----------|
| **Espacio físico** | Un lugar concreto que se reserva por bloque de tiempo | Cancha de pádel, mesa de restaurante, sala de reuniones |
| **Persona** | Un profesional cuya agenda se reserva | Peluquero, nutricionista, entrenador personal |
| **Remoto** | Servicio que no requiere presencia física | Consulta online, clase virtual, sesión de coaching |

**Planes de suscripción:**

| Plan | Precio | Características principales |
|------|--------|---------------------------|
| **Starter** | Gratis (trial 14 días) | 1 sede, hasta 3 recursos, calendario básico, link público |
| **Pro** | $15/mes | Hasta 10 recursos, múltiples miembros, CRM básico, estadísticas |
| **Business** | $40/mes | Multi-sucursal, recursos ilimitados, CRM avanzado, API, marca blanca |

**Roles de equipo:**

| Rol | Permisos | Caso de uso |
|-----|----------|-------------|
| **Owner** | Control total, facturación, eliminar negocio | Dueño del negocio |
| **Manager** | Gestión completa excepto facturación y eliminación | Encargado de sede |
| **Staff** | Ver calendario, gestionar sus propias reservas, marcar asistencia | Empleado, profesional |
| **Readonly** | Solo visualización de calendario y estadísticas | Socio inversor, contador |

### 1.3 Principios del journey

1. **Time to value mínimo.** El negocio debe poder recibir su primera reserva en menos de 15 minutos desde que crea la cuenta.
2. **Onboarding contextual, no genérico.** Cada tipo de negocio tiene su propia configuración guiada con defaults inteligentes.
3. **Self-service primero, high-touch cuando escale.** El producto debe funcionar sin asistencia humana, pero los primeros 10 negocios reciben atención 1:1.
4. **El CRM se construye solo.** Cada reserva alimenta automáticamente la base de clientes. El negocio no tiene que cargar datos manualmente.
5. **Multi-tenant con aislamiento estricto.** Los datos de cada negocio están completamente separados. Nunca un negocio puede ver datos de otro.

---

## 2. Fase 1: Descubrimiento y captación

### 2.1 Canales de captación por industria

| Canal | Peluquerías/Barberías | Canchas deportivas | Restaurantes | Profesionales independientes | Gimnasios/Estudios |
|-------|----------------------|-------------------|-------------|-----------------------------|--------------------|
| **Google Ads** | Alto | Medio | Alto | Medio | Medio |
| **Instagram Ads** | Muy alto | Alto | Alto | Alto | Alto |
| **Door-to-door** | Alto | Muy alto | Medio | Bajo | Alto |
| **Referidos** | Alto | Alto | Medio | Muy alto | Medio |
| **Partnerships** | Medio (proveedores de productos) | Alto (ligas, torneos) | Medio (apps de delivery) | Alto (coworkings, asociaciones) | Alto (marcas fitness) |
| **Content marketing** | Alto (tips de belleza) | Medio | Medio | Alto (contenido educativo) | Alto (rutinas, tips) |
| **WhatsApp groups** | Medio | Muy alto | Bajo | Medio | Alto |
| **Cold email** | Bajo | Bajo | Medio | Alto | Medio |

### 2.2 Segmentación de prospects

**Tier 1 — High priority (atacar primero):**
- Negocios que ya tienen presencia digital (Instagram activo, Google My Business)
- Que gestionan reservas por WhatsApp o teléfono (dolor evidente)
- Con 2+ empleados (necesitan coordinación)
- Que ya probaron alguna herramienta digital y la abandonaron

**Tier 2 — Medium priority:**
- Negocios con presencia digital básica
- Gestionan reservas de forma informal
- Unipersonales pero con volumen alto de turnos

**Tier 3 — Low priority (para después del MVP):**
- Sin presencia digital
- Volumen muy bajo de reservas
- Resistencia alta al cambio tecnológico

### 2.3 Investigación previa al contacto

Antes de contactar a cualquier prospect, completar esta ficha:

```
FICHA DE PROSPECT
─────────────────
Nombre del negocio: _______________
Industria: _______________
Dirección: _______________
Instagram: _______________
Google Maps rating: _____ (_____ reseñas)
Cómo gestiona reservas hoy: [ ] WhatsApp [ ] Teléfono [ ] App propia [ ] Otra plataforma [ ] No gestiona
Cantidad estimada de empleados: _____
Horario de atención: _____
Señales de dolor detectadas:
  [ ] Pide "mandar WhatsApp para reservar" en su Instagram
  [ ] Tiene reseñas negativas sobre "no atienden el teléfono" o "no conseguí turno"
  [ ] Publica disponibilidad manualmente en stories
  [ ] Tiene un link de reservas roto o desactualizado
Persona de contacto ideal: _______________
Mejor momento para contactar: _______________
```

### 2.4 El pitch central v3

> "RESERVA+ te arma tu agenda online profesional en 15 minutos. Tus clientes reservan solos desde un link, vos gestionás todo desde el calendario. Probalo gratis 14 días, sin tarjeta."

**Variantes por industria:**

**Para peluquerías/barberías:**
> "Tus clientes eligen el profesional, el servicio y el horario que les queda bien, y reservan solos. Se acabó el WhatsApp ida y vuelta para agendar un corte."

**Para canchas deportivas:**
> "Cada cancha tiene su propia agenda online. Tus jugadores ven qué horario está libre y reservan al toque. Vos te olvidás de anotar en el cuaderno."

**Para restaurantes:**
> "Tus mesas se reservan online. El cliente elige fecha, horario y cantidad de personas. Vos tenés la foto completa de la noche antes de que empiece."

**Para profesionales independientes:**
> "Tu agenda profesional online en 2 minutos. Compartís un link, tus clientes eligen día y hora, y listo. Sin idas y vueltas por WhatsApp."

**Para gimnasios/estudios:**
> "Cada clase, cada profe, cada sala con su propia agenda. Tus alumnos reservan su lugar y vos controlás la capacidad en tiempo real."

### 2.5 Proceso door-to-door adaptado

**Preparación:**
- Seleccionar 8-12 negocios del barrio target de la misma industria (concentrar por vertical en cada salida)
- Verificar fichas de prospect completadas
- Llevar: celular con demo cargada de un negocio similar ya activo, tarjetas personales, QR del link de registro

**En la visita (máximo 5 minutos):**

1. Identificarse y preguntar por el dueño/encargado
2. Pitch de 30 segundos (versión industria)
3. Mostrar en celular: "Mirá, así se ve [negocio similar] — este es su link público, así lo ven sus clientes"
4. Mostrar el calendario: "Y acá adentro, así gestiona las reservas"
5. Cierre: "¿Querés que te ayude a configurar el tuyo ahora? Son 15 minutos"
6. Si dice que sí: agendar onboarding call o hacerlo in situ
7. Si tiene dudas: dejar QR + tarjeta, mandar WhatsApp en 24hs

**Frecuencia:** 3 salidas por semana, enfocadas por industria. Objetivo: 2 registros por salida.

### 2.6 Outreach digital

#### Instagram DM — Template primer contacto

```
Hola! Soy [nombre] de RESERVA+.

Estamos armando la red de [peluquerías/canchas/restaurantes]
de [zona] que reciben reservas online.

Vi que ustedes gestionan los turnos por WhatsApp —
con RESERVA+ sus clientes reservan solos desde un link
y ustedes ven todo en un calendario.

¿Les copa probarlo? Son 14 días gratis, sin tarjeta.
Les paso el link para que lo vean en 2 minutos.
```

#### WhatsApp — Template follow-up post visita

```
Hola [nombre]! Soy [tu nombre] de RESERVA+,
pasé hoy por [nombre del negocio].

Como te comenté, les armamos su agenda de reservas online
gratis por 14 días. Acá te dejo el link para registrarse:
[link de registro]

Si querés que lo hagamos juntos, me avisás y en 15 minutos
lo tenemos andando. Cuando te queda bien?
```

#### Email — Template para profesionales independientes

```
Asunto: Tu agenda online profesional en 15 minutos

Hola [nombre],

Soy [tu nombre] de RESERVA+. Ayudamos a [tipo de profesional]
a recibir reservas online sin depender de WhatsApp.

Funciona así:
1. Creás tu perfil en 2 minutos
2. Configurás tus servicios y horarios
3. Compartís tu link (reservaplus.com/p/tu-nombre)
4. Tus clientes reservan solos

14 días gratis, sin tarjeta. Después el plan Pro
sale $15/mes si te sirve.

¿Querés probarlo? Te dejo el link: [link]

Saludos,
[nombre]
RESERVA+
```

### 2.7 Programa de referidos

**Mecánica:**
- Un negocio activo con 30+ días refiere a otro negocio
- El referido se registra con un código o link único del referidor
- Cuando el referido completa su primera semana activa (al menos 5 reservas), el referidor recibe 1 mes gratis de su plan actual
- El referido recibe 7 días extra de trial (21 días en total)

**Condiciones:**
- Máximo 3 referidos bonificados por negocio por trimestre
- El referido debe ser un negocio nuevo (nunca registrado en RESERVA+)
- Se trackea automáticamente vía código de referido en el sistema

---

## 3. Fase 2: Registro y onboarding

### 3.1 Flujo de registro en la plataforma

El registro sigue un wizard de 4 pasos diseñado para minimizar la fricción y maximizar la configuración inicial:

```
PASO 1              PASO 2                PASO 3              PASO 4
Datos del           Modo de               Plan de             Configurar
negocio             operación             suscripción         recursos

- Nombre            - Sin sucursales      - Starter (trial)   - Crear recursos
- Industria         - Sede única (HQ)     - Pro               - Definir horarios
- Email             - Multi-sucursal      - Business          - Preview link
- Password                                                      público
- País/Ciudad
```

**Paso 1 — Datos del negocio:**
- Nombre del negocio (se usa para generar el slug del link público: `reservaplus.com/p/nombre-negocio`)
- Industria (selector con categorías: Belleza y cuidado personal, Deportes y recreación, Gastronomía, Salud y bienestar, Educación y formación, Servicios profesionales, Otro)
- Email del owner
- Contraseña
- País y ciudad

**Paso 2 — Modo de operación:**

El sistema presenta las 3 opciones con ejemplos claros:

| Opción | Descripción mostrada | Cuándo elegir |
|--------|---------------------|---------------|
| Sin sucursales | "Soy un profesional independiente o tengo un negocio sin local fijo" | Freelancers, consultores, servicios a domicilio |
| Sede única | "Tengo un solo local o establecimiento" | La mayoría de negocios pequeños/medianos |
| Multi-sucursal | "Tengo varios locales o sedes" | Cadenas, franquicias |

**Paso 3 — Plan de suscripción:**

Se muestra la comparativa de planes con el Starter pre-seleccionado. El trial de 14 días no requiere tarjeta de crédito. Se destaca claramente qué incluye cada plan.

**Paso 4 — Configurar recursos:**

Según la industria seleccionada en el paso 1, se presentan templates pre-cargados con recursos típicos. El usuario puede aceptar los defaults o customizar.

### 3.2 Templates de recursos por industria

Al seleccionar la industria, el sistema pre-carga una configuración sugerida:

**Belleza y cuidado personal (peluquería, barbería, spa):**
```
Tipo de recurso sugerido: PERSONA
Recursos ejemplo:
  - "Profesional 1" (editable para poner el nombre real)
  - "Profesional 2"
Servicios ejemplo:
  - Corte de pelo (45 min)
  - Coloración (90 min)
  - Barba (30 min)
Horario default: Lun-Sáb 9:00-20:00
```

**Deportes y recreación (canchas, clubes):**
```
Tipo de recurso sugerido: ESPACIO FÍSICO
Recursos ejemplo:
  - "Cancha 1"
  - "Cancha 2"
Servicios ejemplo:
  - Turno (60 min)
  - Turno doble (120 min)
Horario default: Lun-Dom 8:00-23:00
```

**Gastronomía (restaurantes, bares):**
```
Tipo de recurso sugerido: ESPACIO FÍSICO
Recursos ejemplo:
  - "Mesa 1 (2 personas)"
  - "Mesa 2 (4 personas)"
  - "Mesa 3 (6 personas)"
Servicios ejemplo:
  - Reserva almuerzo (90 min)
  - Reserva cena (120 min)
Horario default: Lun-Dom 12:00-15:00, 20:00-00:00
```

**Salud y bienestar (consultorios, nutricionistas, psicólogos):**
```
Tipo de recurso sugerido: PERSONA
Recursos ejemplo:
  - "Dr./Lic. [Nombre]"
Servicios ejemplo:
  - Consulta inicial (60 min)
  - Consulta seguimiento (30 min)
Horario default: Lun-Vie 9:00-18:00
```

**Educación y formación (academias, clases particulares):**
```
Tipo de recurso sugerido: PERSONA o ESPACIO FÍSICO
Recursos ejemplo:
  - "Sala 1" o "Profesor 1"
Servicios ejemplo:
  - Clase individual (60 min)
  - Clase grupal (90 min)
Horario default: Lun-Vie 8:00-21:00, Sáb 9:00-13:00
```

**Servicios profesionales (abogados, contadores, coaches):**
```
Tipo de recurso sugerido: REMOTO o PERSONA
Recursos ejemplo:
  - "[Nombre del profesional]"
Servicios ejemplo:
  - Consulta presencial (60 min)
  - Consulta online (45 min)
Horario default: Lun-Vie 9:00-18:00
```

### 3.3 Configuración del perfil público

Al completar el wizard, el negocio tiene inmediatamente disponible su link público:

```
reservaplus.com/p/nombre-del-negocio
```

El perfil público muestra:
- Nombre del negocio y logo (si lo subió)
- Descripción breve
- Dirección y mapa (si aplica)
- Servicios disponibles con duración y precio
- Recursos disponibles con foto (si la subió)
- Selector de fecha y hora para reservar
- Botón de "Reservar ahora"

**El perfil público es el activo más importante para la activación.** Es lo que el negocio va a compartir con sus clientes. Debe verse profesional desde el minuto cero.

### 3.4 Invitación de miembros del equipo

Desde el panel de administración, el Owner puede invitar miembros:

1. Ir a Configuración → Equipo → Invitar miembro
2. Ingresar email del invitado
3. Seleccionar rol (Manager, Staff, Readonly)
4. Si es multi-sucursal: seleccionar a qué sucursal(es) tiene acceso
5. El invitado recibe un email con link para crear su cuenta y unirse al negocio

**Reglas de scoping por sucursal:**
- Un miembro con rol Staff en "Sucursal A" solo ve el calendario y reservas de Sucursal A
- Un Manager puede ver todas las sucursales a las que fue asignado
- El Owner siempre ve todo

### 3.5 Checklist de onboarding completado

El sistema muestra un checklist de progreso visible en el dashboard:

```
[ ] Datos del negocio completados
[ ] Al menos 1 recurso configurado
[ ] Al menos 1 servicio configurado
[ ] Horarios de atención definidos
[ ] Link público compartido por primera vez
[ ] Primera reserva recibida
[ ] Primer miembro del equipo invitado (si aplica)
[ ] Foto de perfil o logo subido
```

**Meta:** Al menos 5 de 8 items completados en las primeras 48 horas.

---

## 4. Fase 3: Activación

### 4.1 Definición de "negocio activado"

Un negocio se considera **activado** cuando cumple TODOS estos criterios:

| Criterio | Descripción | Plazo máximo |
|----------|-------------|-------------|
| Perfil configurado | Al menos 1 recurso + 1 servicio + horarios definidos | Día 1 |
| Link compartido | El link público fue copiado o compartido al menos 1 vez | Día 3 |
| Primera reserva | Al menos 1 reserva recibida (puede ser manual o desde el link) | Día 7 |
| Uso recurrente | Al menos 3 reservas en la primera semana | Día 7 |

### 4.2 Acciones para acelerar la activación

**Automáticas (producto):**

| Trigger | Acción | Timing |
|---------|--------|--------|
| Registro completado, 0 reservas en 24hs | Email: "Tu link público está listo — compartilo con tus clientes" | +24hs |
| 0 reservas en 48hs | Push notification: "Tip: copiá tu link y pegalo en tu bio de Instagram" | +48hs |
| 0 reservas en 72hs | Email: "¿Necesitás ayuda? Agendá una llamada con nosotros" | +72hs |
| Primera reserva recibida | Email de celebración: "Tu primera reserva online está confirmada" | Inmediato |
| 5 reservas alcanzadas | Email: "Estás en racha — mirá tus estadísticas" | Inmediato |
| Trial al 50% (día 7) | Email: "Te quedan 7 días de trial — mirá todo lo que lograste" | Día 7 |
| Trial al 80% (día 11) | Email: "Tu trial termina en 3 días — elegí tu plan" | Día 11 |

**Manuales (Customer Success) — Solo primeros 10 negocios:**

| Día | Acción CS | Canal |
|-----|-----------|-------|
| Día 0 | Mensaje de bienvenida personalizado | WhatsApp |
| Día 1 | Verificar que completó el setup. Si no, ofrecer llamada de ayuda | WhatsApp |
| Día 2 | Enviar guía de "cómo compartir tu link" adaptada a su industria | WhatsApp |
| Día 3 | Preguntar si recibió su primera reserva. Si no, ofrecer hacer una reserva demo | WhatsApp |
| Día 5 | Check-in rápido: "¿Cómo viene? ¿Alguna duda?" | WhatsApp |
| Día 7 | Revisión de métricas de la primera semana. Compartir insights | WhatsApp/Call |
| Día 10 | Conversación de conversión: presentar plan Pro/Business | Call |
| Día 13 | Último push antes de fin de trial | WhatsApp |

### 4.3 La primera reserva: el momento crítico

La primera reserva es el **momento de mayor impacto emocional** para el negocio. Es cuando el dueño siente que la plataforma "funciona de verdad".

**Estrategias para acelerar la primera reserva:**

1. **Reserva manual del propio dueño.** En la llamada de onboarding, guiar al dueño para que haga una reserva desde su propio celular como si fuera un cliente. Esto le muestra el flujo completo y genera su primera reserva inmediatamente.

2. **Reserva de prueba del equipo CS.** Si el negocio no consigue su primera reserva orgánica en 48hs, el equipo CS hace una reserva real desde el link público (y la cancela después si es necesario). El objetivo es que el negocio vea la notificación.

3. **"Pedile a 3 clientes de confianza."** Sugerirle al dueño que le mande el link a 3 clientes regulares y les pida que reserven por ahí la próxima vez. Los clientes de confianza perdonan la fricción inicial.

4. **QR en el local.** Generar un QR que apunte al link público del negocio y sugerir que lo imprima y pegue en el mostrador/recepción.

### 4.4 Compartir el link público: tácticas por canal

| Canal del negocio | Táctica sugerida | Instrucciones para el dueño |
|-------------------|------------------|-----------------------------|
| Instagram bio | Poner el link en la bio | "Andá a Editar perfil → Sitio web → pegá tu link" |
| Instagram stories | Compartir story con link | "Hacé un story diciendo 'Ahora pueden reservar online' y poné el link con el sticker de enlace" |
| WhatsApp status | Publicar link como estado | "Poné tu link en tu estado de WhatsApp Business" |
| WhatsApp grupos | Compartir en grupos relevantes | "Mandalo a tus grupos de clientes habituales" |
| Google My Business | Agregar como link de reservas | "Entrá a tu perfil de Google y agregá el link como botón de reservas" |
| Local físico | QR impreso | "Imprimí el QR y pegalo en el mostrador y en la puerta" |
| Tarjetas personales | Agregar link/QR | "Ponelo en tus tarjetas personales nuevas" |
| Facebook | Publicar post con link | "Hacé un post contando que ahora se puede reservar online" |

---

## 5. Fase 4: Conversión a plan pago

### 5.1 Timing de la conversión

```
Día 1-7:    ACTIVACIÓN  → No hablar de precio, solo de valor
Día 7-10:   EDUCACIÓN   → Mostrar métricas de lo que logró en el trial
Día 10-12:  PROPUESTA   → Presentar plan recomendado con justificación
Día 12-14:  CIERRE      → Urgencia natural del fin de trial
Día 14+:    GRACE       → 3 días de gracia con funcionalidad limitada
```

### 5.2 Criterios para recomendar cada plan

**Recomendar Starter (free, funcionalidad limitada post-trial):**
- Profesional independiente con menos de 10 reservas por semana
- No necesita múltiples miembros de equipo
- No necesita CRM ni estadísticas avanzadas

**Recomendar Pro ($15/mes):**
- Negocio con 2-5 empleados
- 10-50 reservas por semana
- Necesita invitar al menos 1-2 miembros del equipo
- Quiere acceso al CRM básico y estadísticas
- **Este es el plan por defecto para la mayoría de los negocios**

**Recomendar Business ($40/mes):**
- Negocio con 5+ empleados o múltiples sedes
- 50+ reservas por semana
- Necesita roles granulares y scoping por sucursal
- Quiere CRM avanzado, integraciones, API
- Tiene o planea tener más de una sucursal

### 5.3 Script de conversión (Día 10)

```
Hola [nombre]!

Quería hacer un repaso de tu primera semana en RESERVA+.
Los números hablan:

- Recibiste [X] reservas online
- [Y] clientes nuevos te encontraron por tu link
- Te ahorraste aproximadamente [Z] horas de gestión manual

Tu trial termina en [N] días. Para seguir con todo esto
funcionando, el plan que mejor te queda es el [Pro/Business]
a [$15/$40] por mes.

Para que te des una idea: $15 por mes es menos de lo que
cuesta un turno. Con una sola reserva nueva por mes que
te traiga la plataforma, ya se paga solo.

¿Te copa seguir? Te ayudo a activar el plan ahora mismo.
```

### 5.4 Manejo de objeciones en la conversión

**"Es caro"**
```
Entiendo. Hacé esta cuenta: ¿cuánto cobrás un [servicio]?
[$X]. El plan Pro sale $15. Es decir, con UNA reserva
nueva por mes que consigas por el link, ya ganaste.
Y este mes recibiste [Y] reservas.
```

**"Puedo seguir con WhatsApp"**
```
Claro que podés. Pero pensá: cada vez que un cliente
te manda un WhatsApp para reservar, tenés que contestar,
ver la agenda, confirmar, y anotar. Con RESERVA+ eso
pasa solo. El WhatsApp lo seguís usando para lo importante:
la relación con el cliente.
```

**"Necesito pensarlo"**
```
Perfecto, pensalo. Te quedan [N] días de trial.
Si se te vence y después querés activarlo, perdés
la configuración actual y hay que arrancar de cero
[nota: esto solo aplica si realmente es así en el producto].

Te parece si hablamos el [día]? Así no se te pasa.
```

**"No tengo tarjeta de crédito / no puedo pagar online"**
```
No hay drama. Aceptamos transferencia bancaria
y Mercado Pago. ¿Cuál te queda más cómodo?
```

### 5.5 Descuentos y promociones permitidas (fase MVP)

| Promoción | Condición | Aprobación |
|-----------|-----------|------------|
| Trial extendido (+7 días) | Negocio que está configurando activamente pero necesita más tiempo | CS sin aprobación |
| Trial extendido (+14 días) | Negocio de alta prioridad estratégica (nueva industria, referente en su zona) | CS con aprobación de Lead |
| 20% off primer mes | Negocio que convierte en los primeros 10 días del trial | Automático |
| 1 mes gratis | Referido que se activa | Automático |
| Plan Business al precio de Pro (1 mes) | Negocio multi-sucursal que está evaluando | CS con aprobación de Lead |

---

## 6. Fase 5: Retención

### 6.1 Modelo de retención de RESERVA+

La retención se construye sobre 3 pilares:

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   VALOR          │     │   HÁBITO         │     │   SWITCHING      │
│   CRECIENTE      │     │   OPERATIVO      │     │   COST           │
│                  │     │                  │     │                  │
│ CRM que crece    │     │ El negocio usa   │     │ Cuanto más usa,  │
│ con cada reserva │     │ RESERVA+ como    │     │ más datos tiene   │
│ Métricas que     │     │ su herramienta   │     │ en la plataforma │
│ mejoran con el   │     │ diaria de        │     │ que no quiere    │
│ tiempo           │     │ gestión          │     │ perder           │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### 6.2 El CRM como herramienta de retención

El CRM de RESERVA+ se construye automáticamente a partir de cada reserva. El negocio no tiene que cargar datos manualmente. Este es un diferencial clave y un pilar de retención.

**Datos que se capturan automáticamente con cada reserva:**
- Nombre y contacto del cliente
- Fecha y hora de cada visita
- Servicio reservado
- Recurso/profesional utilizado
- Frecuencia de visita
- Cancelaciones y no-shows
- Valor lifetime estimado

**Insights que el CRM genera:**

| Insight | Descripción | Valor para el negocio |
|---------|-------------|----------------------|
| **Clientes recurrentes** | Top 10 clientes por frecuencia | Saber a quién premiar/fidelizar |
| **Clientes en riesgo** | No reservaron en X semanas cuando su promedio es Y | Oportunidad de re-engagement |
| **Horarios más demandados** | Heatmap de reservas por día y hora | Optimizar precios y disponibilidad |
| **Servicios más populares** | Ranking de servicios por cantidad de reservas | Entender qué ofrecer más |
| **Tasa de no-show** | Porcentaje de reservas que no se presentan | Implementar políticas de cancelación |
| **Ticket promedio** | Valor promedio por reserva | Entender la rentabilidad |
| **Nuevos vs. recurrentes** | Ratio de clientes nuevos sobre recurrentes | Medir crecimiento de la base |

**Nota:** El CRM completo es post-MVP, pero la captura de datos se diseña desde el día 1. En MVP se muestra una vista simplificada de "Mis clientes" con historial de reservas.

### 6.3 Engagement loops

**Loop diario:**
- El negocio abre RESERVA+ para ver las reservas del día
- Recibe notificaciones push de nuevas reservas
- Marca asistencia/no-show al final del día

**Loop semanal:**
- Recibe resumen semanal por email: total de reservas, nuevos clientes, comparativa con semana anterior
- Revisa disponibilidad de la semana siguiente y bloquea slots si es necesario

**Loop mensual:**
- Recibe reporte mensual: métricas de crecimiento, clientes nuevos, revenue estimado
- Comparativa mes a mes
- Sugerencias de acciones basadas en datos

### 6.4 Comunicaciones de retención automatizadas

| Trigger | Mensaje | Canal | Objetivo |
|---------|---------|-------|----------|
| 7 días sin login | "Tu agenda de hoy: [N] reservas. ¿Todo bien?" | Push + Email | Re-engagement |
| 14 días sin login | "Tus clientes te están buscando. Entrá a ver las reservas pendientes" | Email | Alerta |
| 21 días sin login | Alerta a CS: "Negocio [X] no entra hace 3 semanas" | Internal | Intervención |
| Reservas cayeron 50%+ semana a semana | "Notamos que tus reservas bajaron. ¿Podemos ayudarte?" | Email/WhatsApp | Soporte |
| Primer mes completado | "Felicitaciones por tu primer mes. Mirá lo que lograste: [métricas]" | Email | Celebración |
| Cada 100 reservas | "Llegaste a [N] reservas en RESERVA+. ¡Seguí así!" | Push | Celebración |
| Renovación mensual | "Tu plan [X] se renovó. Este mes: [resumen de valor]" | Email | Justificación de valor |
| Tarjeta por vencer | "Tu medio de pago vence pronto. Actualizalo para no perder tu agenda" | Email + Push | Prevención de churn |

### 6.5 Intervención de CS por riesgo de churn

**Señales de alerta temprana:**

| Señal | Severidad | Acción |
|-------|-----------|--------|
| No entró en 7 días | Baja | Email automático |
| No entró en 14 días | Media | WhatsApp de CS |
| No entró en 21 días | Alta | Llamada de CS |
| Reservas cayeron 50%+ | Media | WhatsApp de CS |
| Reservas cayeron a 0 | Alta | Llamada de CS |
| Falló el pago | Alta | Email + WhatsApp inmediato |
| Eliminó recursos | Media | WhatsApp de CS |
| Cambió a plan menor | Media | Encuesta de satisfacción |

**Script de retención para negocio en riesgo:**

```
Hola [nombre]! Soy [tu nombre] de RESERVA+.

Noté que hace unos días que no entrás a la plataforma.
¿Está todo bien? ¿Tuviste algún problema?

Si hay algo que no te está funcionando como esperabas,
me encantaría escucharlo. Tu feedback nos ayuda a mejorar
la plataforma para todos.

¿Te va bien una llamada rápida de 5 minutos esta semana?
```

---

## 7. Fase 6: Expansión

### 7.1 Caminos de expansión

```
                    ┌──────────────────┐
                    │  NEGOCIO ACTIVO   │
                    │  PLAN ACTUAL      │
                    └────────┬─────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
     ┌────────────┐  ┌────────────┐  ┌────────────┐
     │  UPGRADE    │  │  MÁS        │  │  REFERIDOS  │
     │  DE PLAN    │  │  SUCURSALES  │  │             │
     │             │  │             │  │             │
     │ Starter→Pro │  │ HQ→Multi   │  │ Trae otros  │
     │ Pro→Business│  │ +sedes     │  │ negocios    │
     └────────────┘  └────────────┘  └────────────┘
```

### 7.2 Triggers de upgrade

| Trigger | Plan sugerido | Mensaje |
|---------|--------------|---------|
| Intenta crear recurso #4 (límite Starter) | Pro | "Necesitás más recursos? Con el plan Pro tenés hasta 10" |
| Intenta invitar miembro (Starter no tiene) | Pro | "Invitá a tu equipo con el plan Pro" |
| Consulta por CRM/estadísticas | Pro | "Mirá lo que tus datos te dicen con el plan Pro" |
| Intenta crear segunda sede | Business | "Gestioná todas tus sedes desde un solo lugar con el plan Business" |
| Tiene 10+ recursos y crece | Business | "Sin límites de recursos con el plan Business" |
| Pide API o integraciones | Business | "Conectá RESERVA+ con tus otras herramientas con el plan Business" |

### 7.3 Playbook de expansión a multi-sucursal

Cuando un negocio en plan Pro muestra señales de querer expandir:

1. **Detectar la señal:** el dueño menciona "otra sede", "segundo local", "franquicia"
2. **Presentar el plan Business:** enfocarse en el valor de gestión centralizada
3. **Migración asistida:** CS ayuda a configurar la nueva sede con los mismos templates
4. **Scoping de equipo:** ayudar a definir qué roles necesita cada sede
5. **Follow-up a 14 días:** verificar que ambas sedes están activas

---

## 8. Onboarding diferenciado por tipo de negocio

### 8.1 Peluquería / Barbería / Spa

**Perfil del negocio:**
- Recurso principal: PERSONA (cada profesional es un recurso)
- Servicios variados con diferentes duraciones
- Alta frecuencia de reservas (varios turnos por día por profesional)
- Los clientes suelen tener un profesional preferido
- Importancia alta de la gestión de agenda (evitar superposiciones)

**Configuración recomendada:**

```
Modo de operación: Sede única (o multi-sucursal si es cadena)
Recursos: 1 recurso por cada profesional
Tipo de recurso: PERSONA
Servicios típicos:
  - Corte de pelo       | 30-45 min  | $X
  - Coloración          | 60-120 min | $X
  - Barba               | 15-30 min  | $X
  - Brushing            | 30-45 min  | $X
  - Tratamiento capilar | 45-60 min  | $X
  - Manicura            | 45 min     | $X
  - Depilación          | 30-60 min  | $X
Horarios: Lun-Sáb 9:00-20:00 (varía por profesional)
```

**Puntos clave del onboarding:**
1. Cada profesional debe ser un recurso separado (no crear un solo recurso "Peluquería")
2. Los servicios deben tener duraciones precisas para evitar superposiciones
3. Si el profesional tiene almuerzo o break, marcarlo como slot bloqueado
4. Sugerir que cada profesional tenga su propia foto de perfil
5. Invitar a los profesionales como miembros con rol Staff para que gestionen su propia agenda

**Momento "aha" típico:** Cuando un cliente nuevo que encontró el link en Instagram reserva un turno con un profesional específico sin que nadie tenga que contestar un WhatsApp.

**Métricas clave para esta industria:**
- Ocupación por profesional (% de slots reservados sobre disponibles)
- Ticket promedio por servicio
- Tasa de recurrencia de clientes
- No-shows por profesional

**Obstáculos frecuentes:**
- "Mis profesionales no quieren usar una app" → Mostrar que solo necesitan ver su agenda, no hacer nada complejo. Con rol Staff, solo ven lo suyo
- "Mis clientes son mayores y no van a reservar online" → Aclararles que pueden seguir reservando por teléfono/WhatsApp y el dueño carga la reserva manualmente en el calendario
- "Tengo servicios combinados (corte + color)" → Se pueden crear servicios combinados con la duración total

### 8.2 Cancha deportiva / Club / Centro deportivo

**Perfil del negocio:**
- Recurso principal: ESPACIO FÍSICO (cada cancha es un recurso)
- Servicios simples pero con alta variabilidad de horarios
- Picos de demanda evidentes (after-office, fines de semana)
- Los clientes reservan para grupos, no individuales
- Importancia alta de evitar no-shows (cancha vacía = ingreso perdido)

**Configuración recomendada:**

```
Modo de operación: Sede única (o multi-sucursal si tiene varios predios)
Recursos: 1 recurso por cada cancha/espacio
Tipo de recurso: ESPACIO FÍSICO
Servicios típicos:
  - Turno pádel         | 60 min  | $X
  - Turno pádel doble   | 120 min | $X
  - Turno fútbol 5      | 60 min  | $X
  - Turno fútbol 7      | 60 min  | $X
  - Turno tenis          | 60 min  | $X
  - Alquiler con equipo  | 60 min  | $X (incluye paletas, pelotas)
Horarios: Lun-Dom 8:00-23:00
```

**Puntos clave del onboarding:**
1. Cada cancha es un recurso. "Cancha 1 (Pádel)", "Cancha 2 (Pádel)", "Cancha 3 (Fútbol 5)"
2. Definir bien los bloques horarios (generalmente bloques fijos de 60 o 90 min)
3. Si hay horarios con precio diferente (prime time vs. off-peak), crear servicios separados o aclarar en la descripción
4. Marcar como bloqueados los horarios de mantenimiento o clases fijas (escuelita, torneo interno)
5. Si tiene pro-shop o servicios adicionales, mencionarlos en la descripción del perfil

**Momento "aha" típico:** Cuando un grupo de jugadores reserva online a las 11pm del domingo para jugar el martes a la noche, algo que no podía pasar con "llamar al club en horario de atención".

**Métricas clave para esta industria:**
- Ocupación por cancha y por franja horaria
- Revenue por cancha por semana
- Ratio de reservas online vs. manuales
- Tasa de no-show por franja horaria

**Obstáculos frecuentes:**
- "Ya tengo un cuaderno que funciona" → "El cuaderno no recibe reservas a las 11 de la noche. Tu link sí"
- "Los chicos del pádel me mandan WhatsApp siempre" → "Perfecto, seguí atendiéndolos por WhatsApp y cargá la reserva en RESERVA+. Lo importante es que tengas la agenda en un solo lugar"
- "Tengo torneos y clases fijas que ocupan canchas" → "Bloqueá esos horarios en el calendario y listo. Los clientes solo ven lo disponible"

### 8.3 Restaurante / Bar / Cafetería

**Perfil del negocio:**
- Recurso principal: ESPACIO FÍSICO (mesas o zonas)
- Demanda concentrada en franjas específicas (almuerzo, cena)
- Variable de "capacidad" es clave (cantidad de personas por mesa)
- Los clientes esperan confirmación inmediata
- Importancia alta de gestión de sobreventas y waiting lists

**Configuración recomendada:**

```
Modo de operación: Sede única (o multi-sucursal si es cadena)
Recursos: 1 recurso por mesa o por zona
Tipo de recurso: ESPACIO FÍSICO
Servicios típicos:
  - Reserva almuerzo (2 personas)   | 90 min  | Sin cargo
  - Reserva almuerzo (4 personas)   | 90 min  | Sin cargo
  - Reserva cena (2 personas)       | 120 min | Sin cargo
  - Reserva cena (4 personas)       | 120 min | Sin cargo
  - Reserva cena (6+ personas)      | 150 min | Sin cargo
  - Evento privado                    | 180 min | $X
Horarios:
  Almuerzo: 12:00-15:30
  Cena: 20:00-00:00
  (Cerrado: Lunes, o según el negocio)
```

**Puntos clave del onboarding:**
1. Decidir si se modelan mesas individuales o zonas (patio, salón, terraza). Para restaurantes chicos, mesas individuales. Para grandes, zonas.
2. La duración del turno es crítica: tiene que reflejar el tiempo real que ocupa una mesa para permitir la rotación
3. Si el restaurante no cobra por reservar, igualmente usar el sistema para gestionar la capacidad
4. Configurar horarios split (almuerzo y cena como dos bloques separados)
5. Sugerir poner el link de reservas en Google Maps, TripAdvisor e Instagram bio

**Momento "aha" típico:** Cuando el dueño ve la grilla del viernes a la noche con todas las mesas asignadas y sabe exactamente cómo va a ser la noche antes de que arranque.

**Métricas clave para esta industria:**
- Ocupación por franja (almuerzo vs. cena)
- Reservas por persona promedio
- Tasa de no-show (crítica en gastronomía)
- Rotación de mesas (cuántas veces se ocupa una mesa por servicio)

**Obstáculos frecuentes:**
- "Mis clientes llaman para reservar y listo" → "Muchos restaurantes están perdiendo clientes que buscan reservar online a la noche o en el fin de semana cuando nadie atiende el teléfono"
- "No quiero que reserven online porque necesito hablar con el cliente para eventos grandes" → "Configurá los eventos como servicio que requiere confirmación manual. Las reservas normales se confirman solas"
- "Tenemos mesas que se unen para grupos grandes" → "Creá un recurso extra tipo 'Salón privado' o 'Mesa grande (8+)' para esos casos"

### 8.4 Profesional independiente (consultor, coach, nutricionista, psicólogo)

**Perfil del negocio:**
- Recurso principal: PERSONA (el propio profesional) o REMOTO (para consultas online)
- Generalmente unipersonal o con 1 asistente
- Servicios con duraciones bien definidas
- Alta recurrencia de clientes (seguimientos periódicos)
- Necesita proyectar profesionalismo en su presencia digital

**Configuración recomendada:**

```
Modo de operación: Sin sucursales
Recursos: 1 recurso (el profesional mismo)
Tipo de recurso: PERSONA (presencial) o REMOTO (online) o ambos
Servicios típicos:
  - Consulta inicial        | 60 min  | $X
  - Consulta de seguimiento | 30 min  | $X
  - Sesión online           | 45 min  | $X
  - Evaluación completa     | 90 min  | $X
Horarios: Lun-Vie 9:00-18:00 (personalizable)
```

**Puntos clave del onboarding:**
1. El link público ES su tarjeta de presentación profesional. Debe verse impecable
2. Sugerir subir foto profesional y una descripción clara de cada servicio
3. Si ofrece consultas presenciales y online, crear ambos tipos de servicio con el recurso apropiado
4. Configurar buffers entre turnos (10-15 min) si necesita tiempo de preparación
5. El slug del link debería ser su nombre profesional: `reservaplus.com/p/dra-garcia`

**Momento "aha" típico:** Cuando el profesional comparte su link en LinkedIn y recibe una reserva de un cliente nuevo que nunca lo hubiera contactado por otro canal.

**Métricas clave para esta industria:**
- Tasa de ocupación (% de agenda utilizada)
- Recurrencia de pacientes/clientes
- Ratio presencial vs. online
- Revenue mensual estimado

**Obstáculos frecuentes:**
- "Mis pacientes me mandan WhatsApp y está bien así" → "RESERVA+ no reemplaza WhatsApp. Lo que hace es que los nuevos pacientes te encuentren y reserven sin que vos tengas que contestar en el momento"
- "No quiero que cualquiera me reserve" → "Podés configurar que las reservas requieran confirmación manual antes de confirmarse"
- "Necesito hacer videollamada" → "RESERVA+ genera la reserva con fecha y hora. La videollamada la hacés por tu plataforma habitual (Zoom, Meet). Podés incluir el link en la confirmación"

### 8.5 Gimnasio / Estudio de fitness / Centro de yoga

**Perfil del negocio:**
- Recurso principal: PERSONA (instructor) o ESPACIO FÍSICO (sala) o combinación
- Clases grupales con cupo limitado
- Abonos y membresías como modelo principal
- Alta estacionalidad (enero pico, julio bajo)
- Los alumnos necesitan ver disponibilidad en tiempo real

**Configuración recomendada:**

```
Modo de operación: Sede única (o multi-sucursal si es cadena)
Recursos: 1 recurso por sala o por instructor
Tipo de recurso: PERSONA (instructor) o ESPACIO FÍSICO (sala)
Servicios típicos:
  - Clase de yoga          | 60 min  | $X o incluido en membresía
  - Clase de spinning      | 45 min  | $X
  - Entrenamiento personal | 60 min  | $X
  - Clase de pilates       | 50 min  | $X
  - Evaluación física      | 90 min  | $X
  - Open gym               | 120 min | $X
Horarios: Lun-Sáb 7:00-22:00
```

**Puntos clave del onboarding:**
1. Decidir si se modelan por sala o por instructor. Generalmente por sala si hay muchas clases diferentes, por instructor si es estudio boutique
2. Definir capacidad máxima por clase/recurso
3. Si las clases son fijas (spinning todos los martes y jueves a las 19h), configurar como bloques recurrentes
4. Los slots de "open gym" (sin clase) se pueden manejar como recursos de tipo espacio con alta capacidad
5. Invitar instructores como Staff para que vean quién reservó su clase

**Momento "aha" típico:** Cuando el dueño ve que las clases del after-office se llenan 48hs antes y puede planificar instructores en consecuencia.

**Métricas clave para esta industria:**
- Ocupación por clase y por franja horaria
- Tasa de asistencia vs. reservas
- Clases más populares
- Retención de alumnos mes a mes

**Obstáculos frecuentes:**
- "Mis alumnos tienen membresía, no reservan por turno" → "La reserva no reemplaza la membresía. Es la forma de que reserven su lugar en la clase. Así vos sabés cuántos van a venir y ellos se aseguran su lugar"
- "Tengo una pizarra con los anotados" → "RESERVA+ es tu pizarra digital. Los alumnos se anotan solos y vos ves el listado actualizado en tiempo real"
- "Las clases son fijas, no necesito reservas" → "Justamente: si el cupo es fijo, necesitás un sistema que controle que no se anoten más de los permitidos"

### 8.6 Tabla comparativa de onboarding por industria

| Aspecto | Peluquería | Cancha | Restaurante | Profesional | Gimnasio |
|---------|-----------|--------|-------------|-------------|----------|
| **Recurso principal** | Persona | Espacio | Espacio | Persona/Remoto | Persona/Espacio |
| **Servicios promedio** | 5-10 | 2-4 | 3-6 | 2-4 | 4-8 |
| **Duraciones típicas** | 30-120 min | 60-120 min | 90-150 min | 30-90 min | 45-120 min |
| **Setup time estimado** | 20 min | 10 min | 15 min | 10 min | 20 min |
| **Miembros típicos** | 3-8 | 1-3 | 2-5 | 0-1 | 3-10 |
| **Canal de sharing principal** | Instagram | WhatsApp groups | Google/Instagram | LinkedIn/Instagram | Instagram/WhatsApp |
| **Urgencia de primera reserva** | Media | Alta | Media | Baja | Media |
| **Complejidad de config** | Media | Baja | Media | Baja | Alta |

---

## 9. Momentos de activación clave

### 9.1 Framework de momentos de activación

Los momentos de activación son eventos discretos que, al ocurrir, incrementan significativamente la probabilidad de que el negocio se convierta en usuario pago y de largo plazo. Están ordenados por impacto:

```
IMPACTO EN RETENCIÓN
        ▲
        │
   95%  │                                          ● CRM con 50+ clientes
        │
   85%  │                              ● 20 reservas en una semana
        │
   75%  │                    ● Primer miembro invitado
        │
   65%  │          ● Link compartido en canal público
        │
   50%  │  ● Primera reserva recibida
        │
        └──────────────────────────────────────────────────────► TIEMPO
           Día 1    Día 3    Día 7    Día 14    Día 30
```

### 9.2 Momento 1: Primera reserva recibida

**Por qué importa:** Es la prueba tangible de que la plataforma funciona. Antes de este momento, todo es abstracto. Después, es real.

**Cuándo debería ocurrir:** Dentro de las primeras 72 horas, idealmente en las primeras 24.

**Cómo acelerarlo:**
- En la llamada/visita de onboarding, hacer una reserva demo en vivo con el dueño
- Enviar guía de "compartí tu link con tus primeros 3 clientes" inmediatamente después del setup
- Si no ocurre en 48hs, CS interviene con un WhatsApp ofreciendo ayuda
- Último recurso: CS hace una reserva real desde el link para que el negocio vea el flujo completo

**Qué pasa en la plataforma:**
- Notificación push y email al negocio: "Tu primera reserva online ya está confirmada"
- Confetti animation en el dashboard (sutil, no intrusivo)
- El checklist de onboarding marca este item como completado
- Se habilitan los tips de "cómo conseguir más reservas"

**Qué hace CS (primeros 10 negocios):**
- Mandar WhatsApp de felicitación: "Vi que recibiste tu primera reserva! ¿Cómo fue la experiencia?"
- Preguntar si el flujo fue claro para el cliente que reservó
- Aprovechar para reforzar las tácticas de sharing del link

### 9.3 Momento 2: Link público compartido en canal público

**Por qué importa:** Cuando el negocio pone su link en Instagram bio, Google My Business o en un QR en su local, está "apostando" públicamente por la plataforma. Es un commitment significativo.

**Cuándo debería ocurrir:** Dentro de los primeros 5 días.

**Cómo acelerarlo:**
- Email automático (día 2): "Tu link está listo. Poné reservaplus.com/p/tu-negocio en tu bio de Instagram"
- CS envía instrucciones paso a paso según el canal principal del negocio
- Para negocios con local físico: ofrecerse a generar y enviar el QR imprimible

**Impacto medido:**
- Negocios que comparten su link en un canal público tienen 3x más probabilidad de convertir a pago vs. los que no lo comparten

### 9.4 Momento 3: Primer miembro del equipo invitado

**Por qué importa:** Cuando el dueño invita a otro miembro (empleado, encargado, profesional), la plataforma pasa de ser "la herramienta del dueño" a ser "la herramienta del negocio". Esto incrementa dramáticamente el switching cost y la probabilidad de retención.

**Cuándo debería ocurrir:** Dentro de los primeros 7 días (solo aplica a negocios con equipo).

**Cómo acelerarlo:**
- Si en el onboarding se detectaron 2+ profesionales/empleados, sugerir inmediatamente la invitación
- Mostrar el beneficio concreto: "Si invitás a [nombre del profesional], cada uno ve su propia agenda y vos ves la de todos"
- Email automático (día 3): "¿Sabías que podés invitar a tu equipo? Cada uno gestiona su propia agenda"

**Qué pasa en la plataforma:**
- El dueño envía invitación desde Configuración → Equipo
- El invitado recibe email con link para crear cuenta
- Al aceptar, se le asigna el rol y scope de sucursal correspondiente
- El dueño recibe notificación: "[Nombre] se unió a tu equipo en RESERVA+"

### 9.5 Momento 4: 20 reservas en una semana

**Por qué importa:** Es el punto donde el negocio ya tiene suficiente volumen para que el CRM empiece a generar insights útiles. También es cuando el valor de la plataforma se vuelve cuantificable ("me ahorré X horas esta semana").

**Cuándo debería ocurrir:** Entre la semana 2 y la semana 4.

**Cómo acelerarlo:**
- Después de la primera reserva, enfocarse en que el negocio promueva activamente su link
- Sugerir tácticas de sharing más agresivas: stories, QR en local, mensaje en grupos de WhatsApp
- Si tiene miembros, asegurarse de que cada uno también promueva su link individual

**Qué pasa en la plataforma:**
- Desbloqueo de dashboard de estadísticas básicas
- Primer reporte de insights: "Tus horarios más demandados son [X] y [Y]"
- Email de celebración con métricas

### 9.6 Momento 5: CRM con 50+ clientes únicos

**Por qué importa:** Con 50+ clientes en el CRM, el negocio tiene una base de datos valiosa que no quiere perder. Este es el momento donde el switching cost se vuelve prohibitivo.

**Cuándo debería ocurrir:** Entre el mes 1 y el mes 3.

**Impacto en retención:** Negocios que alcanzan 50 clientes en el CRM tienen una retención >90% a 6 meses.

### 9.7 Tabla resumen de momentos de activación

| Momento | Métrica | Meta temporal | Impacto en retención | Responsable |
|---------|---------|-------------|---------------------|-------------|
| Primera reserva | `first_booking_at` | <72hs | +15pp | Producto + CS |
| Link compartido | `first_link_share_at` | <5 días | +20pp | CS + Producto |
| Primer miembro | `first_member_invited_at` | <7 días | +25pp | CS |
| 20 reservas/semana | `weekly_bookings >= 20` | <4 semanas | +15pp | Orgánico |
| 50 clientes CRM | `unique_customers >= 50` | <3 meses | +20pp | Orgánico |

---

## 10. Estrategia de retención y valor del CRM

### 10.1 El CRM como motor de retención

El CRM de RESERVA+ no es un feature más: es el mecanismo principal de retención a largo plazo. Cada reserva que pasa por la plataforma alimenta una base de datos de clientes que el negocio no tenía antes.

**Progresión del valor del CRM:**

```
Mes 1 (MVP):
├── Lista de clientes con nombre y contacto
├── Historial de reservas por cliente
└── Conteo de visitas

Mes 3 (Post-MVP):
├── Todo lo anterior +
├── Clientes recurrentes vs. nuevos
├── Clientes en riesgo de churn (no reservaron en X tiempo)
├── Horarios y servicios preferidos por cliente
└── Valor lifetime estimado por cliente

Mes 6 (Futuro):
├── Todo lo anterior +
├── Segmentación automática de clientes
├── Campañas de re-engagement por email/WhatsApp
├── Predicción de demanda por franja horaria
└── Sugerencias de pricing dinámico
```

### 10.2 Métricas de uso que predicen retención

Basado en patrones de plataformas SaaS B2B similares, estas son las métricas que más predicen retención:

| Métrica | Fórmula | Umbral saludable | Umbral de riesgo |
|---------|---------|-------------------|------------------|
| **Frecuencia de login** | Días con login / días totales | >60% | <30% |
| **Reservas semanales** | Reservas recibidas por semana | >10 | <3 |
| **Tasa de adopción del equipo** | Miembros activos / miembros invitados | >70% | <40% |
| **Ratio online/manual** | Reservas desde link / total reservas | >40% | <15% |
| **Utilización de calendario** | Slots reservados / slots disponibles | >30% | <10% |
| **Engagement con CRM** | Vistas a la sección CRM por semana | >1 | 0 |

### 10.3 Engagement score del negocio

Cada negocio tiene un **Health Score** compuesto de 0-100 calculado semanalmente:

```
HEALTH SCORE =
    Login frequency (0-20)     → ¿Entra regularmente?
  + Booking volume (0-25)      → ¿Recibe reservas?
  + Team adoption (0-15)       → ¿Su equipo usa la plataforma?
  + Online ratio (0-15)        → ¿Las reservas vienen del link o son manuales?
  + Feature adoption (0-15)    → ¿Usa funciones avanzadas?
  + Customer growth (0-10)     → ¿Crece su base de clientes?
```

**Clasificación:**

| Score | Estado | Color | Acción |
|-------|--------|-------|--------|
| 80-100 | Saludable | Verde | Monitoreo estándar, candidato a referidos y caso de éxito |
| 60-79 | Estable | Amarillo | Monitoreo normal, buscar oportunidades de upgrade |
| 40-59 | En riesgo | Naranja | CS proactivo: WhatsApp + tips de mejora |
| 0-39 | Crítico | Rojo | Intervención inmediata: llamada de CS |

### 10.4 Estrategia de retención por etapa del ciclo de vida

**Mes 1 (Honeymoon):**
- Foco: completar activación, llegar a los 5 momentos clave
- Comunicación: alta frecuencia, personalizada
- Riesgo principal: no ver valor rápido (abandono post-trial)

**Mes 2-3 (Adopción):**
- Foco: instalar el hábito operativo (que el negocio use RESERVA+ como herramienta diaria)
- Comunicación: semanal, enfocada en tips y métricas
- Riesgo principal: uso superficial (solo agenda, no CRM ni equipo)

**Mes 4-6 (Maduración):**
- Foco: profundizar el uso (CRM, estadísticas, miembros)
- Comunicación: quincenal, enfocada en insights de negocio
- Riesgo principal: estancamiento (usa lo básico y no ve valor en pagar más)

**Mes 7-12 (Retención):**
- Foco: expansión (upgrade de plan, más sedes, referidos)
- Comunicación: mensual, enfocada en crecimiento y ROI
- Riesgo principal: competencia o cambio de circunstancias

**Mes 12+ (Loyalty):**
- Foco: advocacy (caso de éxito, referidos, testimonials)
- Comunicación: según necesidad, proactiva ante problemas
- Riesgo principal: fatiga o cambio tecnológico

### 10.5 Contenido de retención

**Email semanal (automático):**
```
Asunto: Tu semana en RESERVA+ — [fecha]

Hola [nombre],

Así fue tu semana en RESERVA+:

  Reservas recibidas: [X] ([+/-Y]% vs semana anterior)
  Clientes nuevos: [N]
  Horario más demandado: [día] [hora]
  Ocupación promedio: [Z]%

[Si hay un insight relevante:]
  Dato: [Nombre del cliente] te visitó [N] veces este mes.
  Es uno de tus mejores clientes.

[CTA según contexto:]
  Todavía tenés slots libres los [día] a la [hora].
  ¿Publicaste tu link esta semana?

Saludos,
El equipo de RESERVA+
```

**Email mensual (automático):**
```
Asunto: Tu mes en RESERVA+ — [mes]

Hola [nombre],

Resumen de [mes]:

  Total reservas: [X]
  Clientes únicos: [Y]
  Clientes nuevos: [N]
  Clientes recurrentes: [M]
  Ingreso estimado: $[Z]
  Comparativa con [mes anterior]: [+/-]%

Tus números crecen. RESERVA+ está trabajando para vos.

[CTA según plan:]
  [Si Starter:] Con el plan Pro podés ver quién son tus mejores clientes.
  [Si Pro:] ¿Pensaste en sumar otra sede?
  [Si Business:] Descubrí las nuevas funciones de este mes.
```

---

## 11. Playbook de Customer Success para los primeros 10 negocios

### 11.1 Contexto y objetivo

Los primeros 10 negocios pagos son los más importantes de la historia de RESERVA+. No solo porque generan revenue, sino porque:
- Validan product-market fit en múltiples industrias
- Generan los primeros testimonials y casos de éxito
- Alimentan el roadmap de producto con feedback real
- Establecen los procesos de CS que se escalarán después

**Objetivo:** 10 negocios pagos activos en al menos 3 industrias diferentes dentro de los primeros 3 meses de lanzamiento.

**Distribución target:**
- 3-4 peluquerías/barberías
- 2-3 canchas deportivas
- 2-3 profesionales independientes
- 1-2 restaurantes o gimnasios

### 11.2 Criterios de selección de los primeros 10

No todos los negocios son iguales. Para los primeros 10, priorizar:

**Must have:**
- Dueño o encargado con acceso a smartphone y WhatsApp
- Al menos 10 clientes por semana (volumen mínimo para generar valor)
- Disposición a probar cosas nuevas
- Disponibilidad para dar feedback honesto

**Nice to have:**
- Presencia activa en Instagram (amplifica el link público)
- Más de 1 empleado (valida la funcionalidad de equipo)
- En zona geográfica con otros prospects (efecto red)
- Buen rating en Google Maps (señal de calidad)

**Red flags (evitar para los primeros 10):**
- No tiene smartphone
- Dice que "no cree en la tecnología"
- Quiere que le hagamos todo y no participar
- Tiene menos de 5 clientes por semana
- Está en una crisis de negocio (necesita clientes, no una herramienta)

### 11.3 Proceso CS para cada uno de los 10

**Semana -1 (Pre-onboarding):**

| Día | Acción | Resultado esperado |
|-----|--------|--------------------|
| -7 | Primer contacto (door-to-door, Instagram, referido) | Interés confirmado |
| -5 | WhatsApp de follow-up con link de demo | Entiende qué es RESERVA+ |
| -3 | Llamada/videocall de 15 min para mostrar la plataforma | Compromiso de prueba |
| -1 | Confirmar fecha/hora de sesión de setup | Todo listo para arrancar |

**Semana 1 (Onboarding):**

| Día | Acción | Resultado esperado |
|-----|--------|--------------------|
| 1 | Sesión de setup asistido (30 min call/presencial) | Perfil configurado, recursos creados, link activo |
| 1 | Enviar WhatsApp con resumen de lo configurado + link público | Negocio tiene todo claro |
| 2 | WhatsApp: "¿Compartiste tu link? Te paso unas ideas de dónde ponerlo" | Link compartido en al menos 1 canal |
| 3 | WhatsApp: "¿Ya recibiste tu primera reserva? Si querés, hacemos una de prueba juntos" | Primera reserva registrada |
| 5 | Check-in: "¿Cómo viene todo? ¿Algún feedback?" | Feedback capturado |
| 7 | Revisión de primera semana: compartir métricas, reforzar valor | Negocio motivado a seguir |

**Semana 2 (Activación profunda):**

| Día | Acción | Resultado esperado |
|-----|--------|--------------------|
| 8 | Si tiene equipo: guiar invitación de primer miembro | Miembro invitado |
| 10 | Compartir tip específico de su industria | Adopta una funcionalidad nueva |
| 12 | Revisión de métricas: "Mirá cuántas reservas recibiste esta semana" | Percibe valor cuantificable |
| 14 | Conversación de conversión (trial termina o está por terminar) | Elige plan pago |

**Semana 3-4 (Post-conversión):**

| Día | Acción | Resultado esperado |
|-----|--------|--------------------|
| 15 | Si convirtió: bienvenida al plan pago, tour de features nuevos | Usa features del plan pago |
| 20 | Si no convirtió: entender por qué, ofrecer extensión si tiene sentido | Decisión clara |
| 21 | Pedir primer testimonio/feedback formal | Testimonial capturado |
| 28 | Revisión de primer mes completo: compartir reporte | Negocio ve ROI |

**Mes 2-3 (Estabilización):**

| Semana | Acción | Resultado esperado |
|--------|--------|--------------------|
| Semana 5 | Check-in quincenal + compartir insights del CRM | Usa CRM activamente |
| Semana 6 | Pedir referido: "¿Conocés algún negocio similar que le pueda servir?" | Referido generado |
| Semana 8 | Evaluar candidatura para caso de éxito | Permiso para publicar |
| Semana 10 | Revisión trimestral: métricas, satisfacción, oportunidades de upgrade | Plan de crecimiento |
| Semana 12 | Cerrar ciclo de onboarding: pasar a modo "mantenimiento" | Negocio autónomo |

### 11.4 Herramientas de CS

**CRM interno (puede ser un spreadsheet al inicio):**

```
FICHA DE NEGOCIO — CS
─────────────────────
Nombre: _______________
Industria: _______________
Owner: _______________ (nombre, WhatsApp, email)
Fecha de primer contacto: _______________
Fecha de registro: _______________
Fecha de primera reserva: _______________
Plan actual: _______________
Health Score: _____ / 100
Próxima acción CS: _______________
Fecha próxima acción: _______________
Notas: _______________
```

**Template de seguimiento semanal (para reportar internamente):**

```
REPORTE SEMANAL CS — [fecha]
────────────────────────────

Negocios activos: [X] / 10
Negocios en trial: [Y]
Negocios pagos: [Z]

Por negocio:
  1. [Nombre] — [industria] — Score: [X] — Estado: [verde/amarillo/naranja/rojo]
     Reservas semana: [N] | Acción: [próximo paso]
  2. [Nombre] — ...
  ...

Conversiones esta semana: [N]
Churns esta semana: [N]
Referidos generados: [N]

Alertas:
  - [Negocio X] no entró en 10 días → agendar llamada
  - [Negocio Y] pidió feature que no tenemos → reportar a producto

Aprendizajes de la semana:
  - [Insight 1]
  - [Insight 2]
```

### 11.5 Documentación de aprendizajes

Para cada uno de los primeros 10 negocios, documentar:

```
CASO: [Nombre del negocio]
─────────────────────────

Industria: _______________
Tamaño: ___ empleados, ___ recursos
Plan: _______________

¿Cómo nos conoció? _______________
¿Cuánto tardó en activarse? ___ días
¿Qué lo convenció de pagar? _______________
¿Qué casi lo hace abandonar? _______________
¿Qué feature pidió que no tenemos? _______________
¿Qué le sorprendió positivamente? _______________
¿Nos recomendaría? [ ] Sí [ ] No [ ] Tal vez
NPS (1-10): ___

Quotes textuales del dueño:
  - "_______________"
  - "_______________"

Aprendizajes para producto:
  - _______________

Aprendizajes para CS:
  - _______________

Aprendizajes para ventas:
  - _______________
```

### 11.6 Escalamiento post-10

Una vez conseguidos los primeros 10 negocios pagos, el proceso de CS evoluciona:

| Aspecto | Primeros 10 | 11-50 | 50+ |
|---------|-------------|-------|-----|
| **Modalidad** | 1:1 high-touch | 1:many con segmentación | Self-service + automático |
| **Canal principal** | WhatsApp personal | WhatsApp + email | Email + in-app |
| **Frecuencia de contacto** | 2-3 veces por semana | 1 vez por semana | Según triggers |
| **Responsable** | Founder/CS lead | CS team | Automación + CS para escalaciones |
| **Objetivo** | Aprender y retener | Escalar procesos | Eficiencia operativa |
| **Ratio CS:negocio** | 1:10 | 1:25 | 1:100+ |

---

## 12. Scripts y templates de comunicación

### 12.1 Scripts de venta

#### Script de primer contacto — Presencial (30 segundos)

```
Hola, ¿cómo andás? Soy [nombre] de RESERVA+. Somos
una plataforma de reservas online para [peluquerías /
canchas / restaurantes / etc.].

La propuesta es simple: te armamos tu agenda online
en 15 minutos. Tus clientes reservan solos desde un link
y vos gestionás todo desde el celular.

Lo probás gratis 14 días, sin tarjeta. Si no te sirve,
no pasa nada.

¿Quién maneja las reservas acá? ¿El dueño está?
```

#### Script de primer contacto — Teléfono/WhatsApp

```
Hola [nombre], soy [tu nombre] de RESERVA+.

Vi [su Instagram / su Google Maps / que un colega
lo recomendó] y se me ocurrió que les podría servir
lo que hacemos.

RESERVA+ es una agenda de reservas online. Tus clientes
entran a un link, eligen día y hora, y reservan solos.
Vos ves todo en un calendario.

Lo armamos en 15 minutos y son 14 días gratis para probar.
¿Te copa que te muestre cómo funciona?
```

#### Script de primer contacto — Email frío

```
Asunto: Reservas online para [nombre del negocio]

Hola [nombre],

Vi [nombre del negocio] en [Instagram/Google Maps] y
me pareció que les podría servir RESERVA+.

Somos una plataforma de reservas online. Funciona así:
1. Armamos tu perfil en 15 minutos
2. Te damos un link: reservaplus.com/p/tu-negocio
3. Tus clientes entran y reservan solos
4. Vos ves todo en un calendario

14 días gratis, sin tarjeta. ¿Te interesa probarlo?

Te dejo el link para que veas cómo se ve:
[link a un negocio demo de la misma industria]

Saludos,
[nombre]
RESERVA+
```

### 12.2 Scripts de manejo de objeciones

#### "Ya uso WhatsApp para las reservas"

```
Claro, WhatsApp es genial para hablar con tus clientes.
El tema es que para reservas termina siendo un ida y
vuelta: el cliente pregunta, vos mirás la agenda,
contestás, él confirma, vos anotás...

Con RESERVA+ el cliente ve directo qué hay disponible
y reserva solo. Y si preferís, podés seguir recibiendo
por WhatsApp y cargar las reservas vos en el calendario.

Lo que cambia es que tenés todo en un solo lugar,
y a las 11 de la noche cuando alguien quiere reservar,
tu link sigue funcionando.
```

#### "Ya tengo un sistema"

```
¿Qué sistema usás? [escuchar]

Ah, entiendo. ¿Y estás contento con cómo funciona?

[Si no está 100% contento:]
Mirá, RESERVA+ se diferencia en que [mencionar
diferencial relevante: link público shareable, CRM
automático, gestión de equipo, multi-sucursal].

Podés probarlo 14 días sin compromiso y comparar.
Si tu sistema actual te convence más, no pasa nada.

[Si está contento:]
Perfecto, si te funciona no tiene sentido cambiar.
Pero dejame tu contacto por si en algún momento
necesitás algo diferente. ¿Te parece?
```

#### "No tengo tiempo"

```
Justamente, RESERVA+ te ahorra tiempo. El setup
son 15 minutos y después funciona solo.

Pero entiendo que ahora no es el momento.
¿Te parece si te mando un link y lo ves cuando
puedas? Son 2 minutos verlo en acción.

[Enviar link a demo/negocio similar]
```

#### "Mis clientes no van a usar eso"

```
Tus clientes ya reservan online en otros lados:
piden delivery, sacan turnos médicos, compran
entradas. Reservar un [turno/cancha/mesa] es
exactamente lo mismo.

Además, no les estás pidiendo que instalen nada.
Es un link web que abre en cualquier celular.
Tocan día, hora, y listo.

¿Querés que hagamos una prueba con 5 clientes
de confianza y vemos qué pasa?
```

#### "Es caro"

```
El plan Pro sale $15 por mes. ¿Cuánto cobrás
un [turno/servicio]? [$X]. Es decir, con UNA
reserva nueva por mes que consigas por el link,
ya se pagó solo.

Y pensá en el tiempo que te ahorrás: si atendés
20 reservas por semana por WhatsApp y cada una
te lleva 3 minutos de ida y vuelta, son 60 minutos
por semana. 4 horas por mes. ¿Cuánto vale tu hora?
```

#### "Dejame pensarlo"

```
Dale, pensalo tranquilo. Te dejo mi WhatsApp
por si te surge alguna duda.

El trial son 14 días gratis, así que si te registrás
hoy ya empezás a probarlo sin compromiso.
Y si al día 14 no te convenció, lo dejás y fue.

¿Te mando el link de registro?
```

### 12.3 Templates de WhatsApp para CS

#### Bienvenida post-registro

```
Hola [nombre]! Soy [tu nombre] de RESERVA+.
Bienvenido/a!

Vi que te registraste recién. Tu link público es:
reservaplus.com/p/[slug]

¿Necesitás una mano para terminar de configurar
los [servicios/canchas/mesas]? Puedo guiarte
por acá o por llamada, como te quede más cómodo.
```

#### Recordatorio de compartir link (día 2)

```
Hola [nombre]! ¿Cómo vas con RESERVA+?

Tu link está listo: reservaplus.com/p/[slug]

Te tiro unas ideas de dónde ponerlo:
- En tu bio de Instagram
- En tu estado de WhatsApp Business
- Imprimí el QR y pegalo en [el mostrador/la recepción/la entrada]

¿Ya lo compartiste con algún cliente?
```

#### Check-in día 5

```
Hola [nombre]! ¿Cómo viene la primera semana?

Hasta ahora recibiste [N] reservas. [Si N > 0: "Genial!" / Si N = 0: "¿Necesitás una mano para conseguir las primeras?"]

¿Alguna duda o algo que te gustaría que funcione diferente?
```

#### Conversación de conversión (día 10-12)

```
Hola [nombre]! Tu trial de RESERVA+ termina en [N] días.

Hasta ahora:
- Recibiste [X] reservas online
- [Y] clientes usaron tu link
- Te ahorraste aprox. [Z] horas de gestión manual

El plan que mejor te queda es el [Pro/Business]
a [$15/$40] por mes. ¿Querés que te ayude a activarlo?

Y por si te sirve: si activás antes de que termine
el trial, tenés 20% off el primer mes.
```

#### Felicitación por hito

```
Hola [nombre]! Te cuento que llegaste a
[50/100/200] reservas en RESERVA+.

Eso son [50/100/200] veces que un cliente
reservó sin que vos tuvieras que contestar
un WhatsApp o atender un llamado.

¡Seguí así!
```

#### Pedido de referido

```
Hola [nombre]! ¿Cómo va todo con RESERVA+?

Te quería preguntar: ¿conocés algún otro
[peluquería/cancha/restaurante/colega] que
le pueda servir lo que hacemos?

Si nos presentás a alguien y se activa,
te regalamos 1 mes gratis de tu plan actual.

No hay presión, obvio. Pero si se te ocurre
alguien, avisame!
```

#### Intervención por inactividad

```
Hola [nombre]! Soy [tu nombre] de RESERVA+.

Noté que hace [X] días que no entrás a la plataforma.
¿Está todo bien?

Si tuviste algún problema o algo no te funcionó
como esperabas, me encantaría saberlo.
Tu feedback nos re sirve.

¿Querés que hagamos una llamada rápida de 5 min
esta semana?
```

### 12.4 Templates de email

#### Email de bienvenida (automático, post-registro)

```
Asunto: Bienvenido/a a RESERVA+ — Tu agenda online está lista

Hola [nombre],

Tu cuenta en RESERVA+ está activa. Tu link público es:

  reservaplus.com/p/[slug]

Para empezar a recibir reservas, completá estos 3 pasos:

  1. Configurá tus [servicios/canchas/mesas] y horarios
  2. Compartí tu link con tus clientes
  3. Recibí tu primera reserva

¿Necesitás ayuda? Respondé este email o escribinos
por WhatsApp al [número].

Tu trial dura 14 días. Sin tarjeta, sin compromiso.

Saludos,
El equipo de RESERVA+
```

#### Email de primera reserva (automático)

```
Asunto: Tu primera reserva online ya está confirmada

Hola [nombre],

[Nombre del cliente] reservó [servicio] para el
[fecha] a las [hora] en [recurso].

Este es el comienzo. Cada reserva que recibís
por tu link es un cliente que reservó solo,
sin que vos tuvieras que hacer nada.

Para recibir más reservas, compartí tu link
en todos tus canales:

  reservaplus.com/p/[slug]

¡Seguí así!

El equipo de RESERVA+
```

#### Email de resumen semanal (automático)

```
Asunto: Tu semana en RESERVA+ — [fecha inicio] al [fecha fin]

Hola [nombre],

Tu resumen de la semana:

┌──────────────────────────────────┐
│  Reservas recibidas:  [X]        │
│  vs. semana anterior: [+/-Y%]    │
│  Clientes nuevos:     [N]        │
│  Horario top:         [día hora] │
│  Ocupación promedio:  [Z%]       │
└──────────────────────────────────┘

[Si tiene dato interesante:]
Dato: tu servicio más reservado es "[nombre]"
con [N] reservas esta semana.

[CTA contextual]

Saludos,
El equipo de RESERVA+
```

#### Email de fin de trial (automático, día 12)

```
Asunto: Tu trial termina en 2 días — elegí tu plan

Hola [nombre],

Tu trial de RESERVA+ termina el [fecha].

En estos [X] días:
  - Recibiste [N] reservas online
  - [M] clientes usaron tu link
  - Gestionaste [P] horas de agenda

Para seguir con todo esto funcionando, elegí tu plan:

  [ Starter — Gratis ]   [ Pro — $15/mes ]   [ Business — $40/mes ]

Si activás hoy, tenés 20% off tu primer mes.

¿Dudas? Respondé este email o escribinos por WhatsApp.

Saludos,
El equipo de RESERVA+
```

### 12.5 Mensajes in-app

| Contexto | Mensaje | CTA |
|----------|---------|-----|
| Dashboard vacío (0 reservas) | "Tu agenda está lista. Compartí tu link para recibir tu primera reserva" | "Copiar link" |
| Primera reserva recibida | "Tu primera reserva online. Esto recién empieza" | "Ver reserva" |
| 7 días de uso | "Llevás 1 semana. Mirá tus números" | "Ver estadísticas" |
| No invitó miembros (tiene equipo) | "¿Trabajás con un equipo? Invitalos para que gestionen su agenda" | "Invitar miembro" |
| Trial en día 10 | "Te quedan 4 días de trial. ¿Ya decidiste tu plan?" | "Ver planes" |
| 50 reservas | "Llegaste a 50 reservas. Conocé a tus clientes" | "Ver CRM" |
| Lunes a la mañana | "Tu semana arranca con [N] reservas. Así viene tu agenda" | "Ver calendario" |

---

## 13. Métricas de salud del comercio

### 13.1 Dashboard de métricas por negocio

Cada negocio tiene un dashboard interno (visible para CS, no para el negocio) con las siguientes métricas:

**Métricas de actividad:**

| Métrica | Definición | Frecuencia de cálculo |
|---------|------------|----------------------|
| Días desde último login | Días calendario sin login | Diario |
| Logins esta semana | Cantidad de días con al menos 1 login | Semanal |
| Reservas esta semana | Total de reservas (online + manuales) | Semanal |
| Reservas online esta semana | Solo reservas desde link público | Semanal |
| Reservas manuales esta semana | Solo reservas cargadas manualmente | Semanal |
| Ratio online/total | Reservas online / total * 100 | Semanal |
| Miembros activos | Miembros que loguearon en los últimos 7 días | Semanal |
| Features usados | Cantidad de features distintos usados en 7 días | Semanal |

**Métricas de crecimiento:**

| Métrica | Definición | Frecuencia de cálculo |
|---------|------------|----------------------|
| Clientes únicos (acumulado) | Total de clientes distintos en el CRM | Diario |
| Clientes nuevos esta semana | Clientes que reservaron por primera vez | Semanal |
| Clientes recurrentes esta semana | Clientes con 2+ reservas históricas | Semanal |
| Tasa de recurrencia | Recurrentes / total * 100 | Mensual |
| Ocupación promedio | Slots reservados / slots disponibles * 100 | Semanal |
| Revenue estimado | Suma de precios de reservas confirmadas | Semanal |

**Métricas de salud:**

| Métrica | Definición | Frecuencia de cálculo |
|---------|------------|----------------------|
| Health Score | Score compuesto 0-100 (ver sección 10.3) | Semanal |
| Tendencia del Health Score | Cambio vs. semana anterior | Semanal |
| Tasa de no-show | Reservas no-show / total * 100 | Semanal |
| Tasa de cancelación | Reservas canceladas / total * 100 | Semanal |
| Días en plan actual | Días desde última suscripción/cambio de plan | Diario |
| Pagos fallidos | Cantidad de intentos de cobro fallidos | Al ocurrir |

### 13.2 Alertas automatizadas para CS

| Alerta | Condición | Severidad | Acción requerida |
|--------|-----------|-----------|------------------|
| `INACTIVO_7D` | Sin login en 7 días | Media | WhatsApp al owner |
| `INACTIVO_14D` | Sin login en 14 días | Alta | Llamada de CS |
| `INACTIVO_21D` | Sin login en 21 días | Crítica | Llamada urgente + ofrecer extensión/ayuda |
| `BOOKINGS_DROP_50` | Reservas cayeron 50%+ vs. promedio | Alta | WhatsApp al owner |
| `BOOKINGS_ZERO` | 0 reservas en 7 días (tenía >0 antes) | Crítica | Llamada de CS |
| `PAYMENT_FAILED` | Pago rechazado | Crítica | Email + WhatsApp inmediato |
| `TRIAL_ENDING_3D` | Trial termina en 3 días, no convirtió | Alta | Conversación de conversión |
| `TRIAL_ENDED_NO_CONV` | Trial terminó sin conversión | Crítica | Llamada de último intento |
| `HEALTH_SCORE_DROP` | Health Score bajó 20+ puntos en 1 semana | Alta | Investigar causa + WhatsApp |
| `HIGH_NOSHOW` | Tasa de no-show >30% | Media | Sugerir política de cancelación |
| `MEMBER_LEFT` | Un miembro salió del equipo | Media | Verificar si hay problema |
| `DOWNGRADE` | Cambió a un plan menor | Alta | Encuesta + llamada |

### 13.3 Dashboard agregado (visión del equipo CS)

Para el equipo CS, un dashboard agregado que muestra la salud de todos los negocios:

```
DASHBOARD CS — RESERVA+ v3
──────────────────────────

FUNNEL GLOBAL:
  Prospects:    [X] (en pipeline)
  En trial:     [Y] (activos)
  Pagos:        [Z] / 10 (objetivo)
  Churned:      [W]

DISTRIBUCIÓN POR INDUSTRIA:
  Belleza:      [N] activos, [M] en trial
  Deportes:     [N] activos, [M] en trial
  Gastronomía:  [N] activos, [M] en trial
  Profesional:  [N] activos, [M] en trial
  Fitness:      [N] activos, [M] en trial

HEALTH SCORES:
  Verde (80-100):   [N] negocios
  Amarillo (60-79): [N] negocios
  Naranja (40-59):  [N] negocios
  Rojo (0-39):      [N] negocios

MÉTRICAS SEMANALES:
  Total reservas plataforma:  [X]
  Reservas promedio/negocio:  [Y]
  Nuevos clientes en CRM:     [Z]
  Conversiones trial→pago:    [N]
  Churn:                       [M]

ALERTAS ACTIVAS:
  🔴 [N] negocios en estado crítico
  🟠 [M] negocios en riesgo
  ⚠️  [P] trials por vencer en 3 días

MRR (Monthly Recurring Revenue):
  Actual:    $[X]
  Target:    $[Y]
  Delta:     [+/-Z]%
```

### 13.4 Métricas de activación por cohorte

Trackear para cada cohorte (semana de registro) cómo progresan por los momentos de activación:

```
COHORTE: Semana del [fecha]
Negocios registrados: [N]

                         Día 1   Día 3   Día 7   Día 14  Día 30
Setup completado:        [X%]    [X%]    [X%]    [X%]    [X%]
Primera reserva:         [X%]    [X%]    [X%]    [X%]    [X%]
Link compartido:         [X%]    [X%]    [X%]    [X%]    [X%]
Primer miembro:          [X%]    [X%]    [X%]    [X%]    [X%]
20+ reservas/semana:      —       —      [X%]    [X%]    [X%]
Conversión a pago:        —       —       —      [X%]    [X%]
```

### 13.5 Unit economics por negocio

Para evaluar la salud del negocio de RESERVA+, trackear:

| Métrica | Fórmula | Target |
|---------|---------|--------|
| **CAC** (Customer Acquisition Cost) | Gasto total de adquisición / negocios pagos | <$50 |
| **LTV** (Lifetime Value) | ARPU mensual * meses promedio de vida | >$200 |
| **LTV:CAC ratio** | LTV / CAC | >3:1 |
| **ARPU** (Average Revenue Per User) | Revenue total / negocios pagos | >$20 |
| **Payback period** | CAC / ARPU mensual | <3 meses |
| **Churn rate** | Negocios que cancelan / total activos (mensual) | <5% |
| **Net Revenue Retention** | Revenue mes actual de cohorte / revenue primer mes | >100% |
| **Trial-to-paid conversion** | Negocios que pagan / negocios que empezaron trial | >25% |
| **Time to first booking** | Mediana de horas hasta primera reserva | <48hs |
| **Time to activation** | Mediana de días hasta "activado" (4 criterios) | <7 días |

### 13.6 Reportes periódicos

**Reporte diario (automático, interno):**
- Registros nuevos
- Trials que vencen hoy
- Alertas activas
- Total de reservas en la plataforma

**Reporte semanal (CS lead):**
- Progreso hacia el objetivo de 10 negocios pagos
- Health Score de cada negocio
- Acciones de CS completadas vs. pendientes
- Métricas de cohorte
- Aprendizajes de la semana

**Reporte mensual (founders):**
- MRR y progreso
- Unit economics
- Distribución por industria
- NPS y satisfacción
- Pipeline de prospects
- Top 3 aprendizajes de producto
- Top 3 aprendizajes de CS
- Plan para el mes siguiente

---

## 14. Apéndices

### 14.1 Glosario

| Término | Definición |
|---------|------------|
| **Negocio** | Entidad que se registra en RESERVA+. Puede ser una empresa, un local o un profesional independiente |
| **Recurso** | Lo que se reserva: una persona, un espacio físico o un servicio remoto |
| **Servicio** | El tipo de actividad que se agenda (corte de pelo, turno de cancha, consulta) |
| **Slot** | Un bloque de tiempo disponible para reservar |
| **Booking / Reserva** | Una cita confirmada de un cliente para un servicio en un recurso en un horario |
| **Link público** | URL única del negocio (reservaplus.com/p/slug) desde donde los clientes reservan |
| **Owner** | El dueño de la cuenta del negocio en RESERVA+, con control total |
| **Miembro** | Una persona invitada al negocio con un rol asignado |
| **Trial** | Período de 14 días gratuito para probar la plataforma |
| **Health Score** | Indicador compuesto (0-100) de la salud operativa de un negocio en la plataforma |
| **Activación** | Momento en que un negocio cumple los criterios mínimos de uso activo |
| **Churn** | Cuando un negocio cancela su suscripción o deja de usar la plataforma |
| **MRR** | Monthly Recurring Revenue — ingreso mensual recurrente |
| **CRM** | Customer Relationship Management — base de datos de clientes del negocio |
| **Slug** | Identificador URL-friendly del negocio (ej: "peluqueria-maria") |

### 14.2 Checklist de lanzamiento de CS

Antes de empezar a captar negocios, verificar que todo esté listo:

```
INFRAESTRUCTURA:
[ ] Plataforma funcional con flujo de registro completo
[ ] Templates de industria cargados para al menos 3 verticales
[ ] Link público funcionando y con diseño profesional
[ ] Sistema de pagos integrado (trial + planes)
[ ] Emails transaccionales configurados (bienvenida, reserva, etc.)

MATERIALES DE VENTA:
[ ] Flyer de una carilla por industria (3 versiones mínimo)
[ ] Demo account configurada con datos realistas por industria
[ ] Scripts de venta impresos y ensayados
[ ] Tarjetas personales con QR

PROCESOS CS:
[ ] CRM interno configurado (puede ser spreadsheet)
[ ] Templates de WhatsApp listos
[ ] Alertas automatizadas funcionando
[ ] Dashboard de métricas disponible
[ ] Proceso de onboarding documentado y ensayado

EQUIPO:
[ ] Al menos 1 persona dedicada a CS part-time
[ ] Training de producto completado
[ ] Roleplay de ventas y objeciones realizado
[ ] Targets semanales definidos
```

### 14.3 Preguntas frecuentes del negocio (FAQ interno)

Respuestas preparadas para las preguntas más comunes que hacen los negocios:

**"¿Cuánto sale?"**
> "Tenemos 3 planes: Starter para arrancar gratis, Pro a $15/mes para negocios con equipo, y Business a $40/mes para los que tienen varias sedes. Empezás con 14 días gratis de trial sin poner tarjeta."

**"¿Mis clientes tienen que instalar algo?"**
> "No. Es un link web que abre en cualquier celular, sin descargar nada. El cliente entra, elige día y hora, y listo."

**"¿Puedo seguir recibiendo reservas por teléfono/WhatsApp?"**
> "Sí, RESERVA+ no reemplaza tus canales actuales. Podés seguir atendiendo por teléfono y WhatsApp, y cargar esas reservas manualmente en el calendario para tener todo en un solo lugar."

**"¿Qué pasa si un cliente no viene?"**
> "La reserva queda registrada como no-show en el sistema. Con el tiempo, vas a poder ver qué clientes tienen historial de no-shows y tomar medidas."

**"¿Puedo cambiar de plan?"**
> "Sí, podés subir o bajar de plan en cualquier momento. El cambio se aplica en el próximo ciclo de facturación."

**"¿Mis datos están seguros?"**
> "Sí. Cada negocio tiene sus datos completamente separados de los demás. Usamos encriptación y seguimos las mejores prácticas de seguridad. Nadie más puede ver tus datos."

**"¿Puedo exportar mis datos?"**
> "Sí, podés exportar tu lista de clientes, historial de reservas y estadísticas en cualquier momento."

**"¿Qué pasa si cancelo?"**
> "Si cancelás, tu perfil público se desactiva y dejás de recibir reservas online. Tus datos quedan guardados por 90 días por si querés volver."

### 14.4 Definición de estados del negocio en el sistema

```
ESTADOS DEL NEGOCIO:

  REGISTERED    → Completó el registro, no terminó el setup
  SETUP         → Está configurando recursos y servicios
  TRIAL_ACTIVE  → Trial activo, usando la plataforma
  TRIAL_ENDING  → Trial a 3 días de vencer
  TRIAL_EXPIRED → Trial venció sin conversión (grace period 3 días)
  ACTIVE_PAID   → Plan pago activo
  PAYMENT_ISSUE → Pago fallido, cuenta en riesgo
  CHURNED       → Canceló o se le venció el grace period
  PAUSED        → Pausó voluntariamente su cuenta
  REACTIVATED   → Volvió después de haber churneado
```

**Transiciones válidas:**

```
REGISTERED → SETUP → TRIAL_ACTIVE → TRIAL_ENDING → ACTIVE_PAID
                                   → TRIAL_EXPIRED → CHURNED
                                                   → ACTIVE_PAID (conversión tardía)
ACTIVE_PAID → PAYMENT_ISSUE → ACTIVE_PAID (pago resuelto)
                             → CHURNED
ACTIVE_PAID → PAUSED → ACTIVE_PAID
CHURNED → REACTIVATED → ACTIVE_PAID
```

### 14.5 SLA de respuesta CS

| Canal | Tiempo máximo de primera respuesta | Horario |
|-------|-----------------------------------|---------|
| WhatsApp | 2 horas en horario laboral, 12 horas fuera | Lun-Vie 9-18, Sáb 10-14 |
| Email | 4 horas en horario laboral, 24 horas fuera | Lun-Vie 9-18 |
| In-app chat | 1 hora en horario laboral, 12 horas fuera | Lun-Vie 9-18, Sáb 10-14 |
| Teléfono | Inmediato (si hay alguien disponible) | Lun-Vie 9-18 |

**Para los primeros 10 negocios:** SLA de WhatsApp reducido a 30 minutos en horario laboral.

### 14.6 Calendario de implementación sugerido

```
SEMANA 1-2: PREPARACIÓN
  - Configurar plataforma con templates de 3+ industrias
  - Preparar materiales de venta
  - Entrenar equipo CS
  - Identificar primeros 30 prospects

SEMANA 3-4: PRIMEROS 5 NEGOCIOS
  - Salidas door-to-door enfocadas
  - Outreach digital a prospects Tier 1
  - Onboarding asistido 1:1
  - Objetivo: 5 negocios en trial activo

SEMANA 5-6: ACTIVACIÓN + CAPTACIÓN
  - Asegurar activación de los primeros 5
  - Captar 5 negocios más
  - Primeras conversiones a pago
  - Documentar aprendizajes

SEMANA 7-8: CONVERSIÓN + ESTABILIZACIÓN
  - Convertir trials pendientes
  - Estabilizar negocios pagos
  - Pedir primeros referidos y testimonials
  - Objetivo: 10 negocios pagos

SEMANA 9-12: ITERACIÓN + ESCALA
  - Refinar procesos basado en aprendizajes
  - Empezar a automatizar lo que funciona
  - Expandir a nuevas zonas/industrias
  - Preparar para fase 11-50
```

---

> **Este documento es un documento vivo.** Debe actualizarse semanalmente durante los primeros 3 meses basándose en los aprendizajes reales de cada negocio onboardeado. Cada interacción con un negocio es una oportunidad de mejorar este playbook.
