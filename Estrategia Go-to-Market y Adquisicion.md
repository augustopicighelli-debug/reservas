# Estrategia Go-to-Market y Adquisición — RESERVA+ v3

**Documento confidencial — Marzo 2026**
**Versión 3.0 — Plataforma SaaS B2B2C generalizada**

---

> "No vendemos software de reservas. Vendemos la digitalización completa de la agenda de cualquier negocio de servicios en Latinoamérica, y de paso construimos el marketplace donde los consumidores descubren esos negocios."

---

## 0. Tesis Central del Pivot

RESERVA+ dejó de ser una plataforma exclusiva de canchas deportivas. La v3 es una **plataforma SaaS B2B2C generalizada** que permite a cualquier negocio basado en citas, turnos o reservas gestionar su operación y ser descubierto por consumidores en un marketplace multi-categoría.

### Por qué el pivot

1. **El TAM de canchas deportivas es limitado.** En CABA hay ~800 establecimientos deportivos con canchas reservables. En toda Argentina, quizás 5.000. Eso es un techo bajo para un negocio SaaS.
2. **El problema de gestión de agenda es universal.** Peluquerías, consultorios, restaurantes, gimnasios, estudios de yoga, profesionales independientes — todos comparten la misma fricción: gestionar reservas por WhatsApp, perder clientes por falta de disponibilidad visible, no tener datos de su negocio.
3. **El flywheel se potencia con diversidad.** Un marketplace con solo canchas de pádel atrae a un nicho. Un marketplace con canchas + peluquerías + restaurantes + consultorios atrae a toda la población. Cada categoría nueva alimenta tráfico para las demás.
4. **El modelo SaaS es más predecible que comisiones.** Suscripción mensual fija vs. comisión por transacción: el SaaS genera revenue recurrente predecible, reduce la fricción con los comercios ("no toco tu plata") y alinea incentivos.

### Modelo v3

| Componente | Descripción |
|---|---|
| **Producto B2B** | Panel de gestión: agenda, recursos, miembros del equipo, clientes, reportes, link directo de reservas |
| **Producto B2C** | Marketplace donde consumidores descubren negocios, ven disponibilidad en tiempo real y reservan |
| **Monetización** | Suscripción SaaS mensual (Starter → Pro → Business) |
| **Flywheel** | Negocio comparte su link → usuarios llegan → descubren marketplace → descubren otros negocios → más negocios quieren estar |
| **Stack** | Backend Go, Frontend Next.js, PostgreSQL multi-tenant |

### Objetivo de validación

**10 negocios pagando** (post-trial) en al menos 3 categorías distintas dentro de los primeros 4 meses de lanzamiento. Esto demuestra que el producto resuelve un problema universal, no vertical-específico.

---

## 1. Estrategia de Lanzamiento Multi-Vertical

### 1.1 Marco de selección de categorías

No todas las verticales son iguales. Evaluamos cada categoría potencial con 7 criterios ponderados:

| Criterio | Peso | Descripción |
|---|---|---|
| **Volumen de reservas/semana** | 20% | Negocios con alta frecuencia de citas generan más engagement y datos |
| **Dolor actual de gestión** | 20% | Qué tan manual/caótico es su proceso actual (WhatsApp, cuaderno, Excel) |
| **Disposición a pagar por software** | 15% | Ya pagan por algún SaaS o están acostumbrados a herramientas digitales |
| **Tamaño del mercado local** | 15% | Cantidad de establecimientos en el área de lanzamiento |
| **Complejidad del recurso** | 10% | Qué tan bien se adapta nuestro modelo de "recurso + horario" (vs. mesas dinámicas, por ej.) |
| **Viralidad natural** | 10% | El usuario final comparte o recomienda la experiencia |
| **Competencia SaaS existente** | 10% | Menos competencia local = mayor oportunidad |

### 1.2 Análisis de categorías candidatas

#### Categoría A: Servicios de estética y bienestar (peluquerías, barberías, spas, uñas)

| Criterio | Score (1-5) | Justificación |
|---|---|---|
| Volumen de reservas | 5 | Una peluquería con 3 profesionales maneja 50-80 turnos/semana |
| Dolor de gestión | 5 | El 90%+ gestiona por WhatsApp, pierde turnos, sufre no-shows |
| Disposición a pagar | 4 | Segmento habituado a pagar por herramientas (POS, Instagram Ads) |
| Tamaño del mercado | 5 | Solo en CABA hay ~15.000 peluquerías/barberías registradas |
| Complejidad del recurso | 5 | Mapeo perfecto: recurso = profesional, servicio = corte/color/etc., duración variable |
| Viralidad natural | 4 | "¿Dónde te cortaste?" es una conversación frecuente |
| Competencia SaaS | 3 | Existe competencia (Reservo, Agendapro) pero baja penetración real |
| **Score ponderado** | **4.55** | |

**Por qué es la vertical estrella:**
- El modelo de negocio se adapta perfectamente a nuestra arquitectura: un "recurso" es un profesional, un "servicio" tiene duración y precio, los horarios son bloques definidos.
- El dolor es agudo y diario. Una peluquería pierde en promedio 15-20% de sus turnos potenciales por mala gestión (turnos olvidados, solapamientos, no-shows sin recordatorio).
- La frecuencia de uso es alta: el consumidor promedio va a la peluquería cada 3-4 semanas. Eso genera retención natural en el marketplace.
- Es la categoría con mayor densidad de establecimientos por km², lo que permite alcanzar masa crítica rápido en una zona geográfica.

#### Categoría B: Canchas deportivas (pádel, fútbol, tenis)

| Criterio | Score (1-5) | Justificación |
|---|---|---|
| Volumen de reservas | 4 | Un complejo con 5 canchas maneja 40-60 reservas/semana |
| Dolor de gestión | 5 | WhatsApp + cuaderno es el estándar; coordinación grupal agrava el problema |
| Disposición a pagar | 3 | Segmento más reticente a pagar software; acostumbrados a "gratis" |
| Tamaño del mercado | 3 | ~800 complejos deportivos en CABA, ~5.000 en Argentina |
| Complejidad del recurso | 5 | Mapeo directo: recurso = cancha, servicio = deporte, bloques fijos |
| Viralidad natural | 5 | Reserva grupal = 4-10 personas ven la plataforma por cada reserva |
| Competencia SaaS | 3 | Canchea, Canchera existen pero propuesta de valor débil |
| **Score ponderado** | **4.15** | |

**Por qué sigue siendo clave:**
- Ya tenemos conocimiento profundo del dominio por las versiones anteriores.
- La viralidad natural es incomparable: cada reserva de pádel involucra 4 personas, cada partido de fútbol 10-14. Cada reserva es un evento de adquisición orgánica.
- El componente social (armar partidos, invitar amigos) genera engagement que otras categorías no tienen.
- Es un excelente canal de adquisición de usuarios para el marketplace general.

#### Categoría C: Profesionales de salud y bienestar (nutricionistas, psicólogos, kinesiólogos, dentistas)

| Criterio | Score (1-5) | Justificación |
|---|---|---|
| Volumen de reservas | 4 | Un consultorio maneja 20-40 turnos/semana |
| Dolor de gestión | 4 | Secretaria + teléfono + WhatsApp; alto costo de no-shows |
| Disposición a pagar | 5 | Ya pagan alquiler de consultorio, obras sociales, software contable |
| Tamaño del mercado | 4 | ~30.000 profesionales de salud independientes en CABA |
| Complejidad del recurso | 4 | Recurso = profesional, pero requiere manejar obras sociales/prepagas a futuro |
| Viralidad natural | 3 | "Te recomiendo mi nutricionista" existe pero es más privado |
| Competencia SaaS | 3 | Calendly, doctoralia existen pero son caros o no localizados |
| **Score ponderado** | **4.00** | |

**Por qué completa el trípode:**
- Alta disposición a pagar y ticket promedio más alto (el profesional valora su tiempo y entiende el ROI).
- Los no-shows son costosos: un turno perdido de un nutricionista que cobra $15.000/sesión justifica pagar $15/mes de suscripción con creces.
- Agrega diversidad demográfica al marketplace: atrae usuarios de 25-60 años con alto poder adquisitivo.
- El profesional independiente es decisor único: no hay que convencer a un directorio ni pasar por procurement. Venta rápida.

#### Categorías descartadas para MVP (futuras expansiones)

| Categoría | Razón de descarte |
|---|---|
| **Restaurantes** | La gestión de mesas es fundamentalmente distinta (mesas dinámicas, tamaño variable, sistema de turnos vs. reserva fija). Requiere features específicas que no están en el MVP. Mercado dominado por players con mucho funding (OpenTable, Restó, TheFork). Fase 2. |
| **Gimnasios/CrossFit** | Modelo de clases grupales requiere lógica de capacidad máxima, lista de espera, y planes mensuales. Adaptable pero no prioritario. Fase 2. |
| **Hoteles/Alojamiento** | Completamente distinto: noches, check-in/check-out, channel managers, OTAs. Fuera de scope permanentemente. |
| **Educación (tutores)** | Mercado fragmentado, disposición a pagar baja, alta competencia de plataformas de educación online. Fase 3. |
| **Servicios del hogar (plomeros, electricistas)** | No son negocios con "local fijo" y agenda; el modelo es más tipo marketplace de servicios on-demand. Fuera de scope. |

### 1.3 Orden y timing de lanzamiento

```
Semana 1-4:   [CATEGORÍA A] Estética y bienestar — 4-5 negocios onboarded
Semana 2-6:   [CATEGORÍA B] Canchas deportivas — 3-4 negocios onboarded
Semana 4-8:   [CATEGORÍA C] Profesionales de salud — 3-4 negocios onboarded
Semana 8:     CHECKPOINT — ¿Tenemos 10 negocios pagando en 3+ categorías?
Semana 9-16:  Iteración + crecimiento orgánico + segunda ola de categorías
```

**¿Por qué estética primero?**

1. **Ciclo de venta más corto.** El dueño de una peluquería decide en el momento. No hay burocracia.
2. **Onboarding más simple.** Cargar servicios + horarios de cada profesional lleva 15 minutos.
3. **Feedback loop más rápido.** Con 50+ turnos/semana por negocio, tenemos datos para iterar el producto en días, no semanas.
4. **Efecto demostración.** Cuando el dueño de la barbería de al lado ve que su competidor tiene un link profesional de reservas, quiere lo mismo. El FOMO en comercios de barrio es potente.

**¿Por qué canchas deportivas en paralelo (no después)?**

Porque ya conocemos el dominio, la viralidad es explosiva (4-14 usuarios por reserva), y cada negocio deportivo onboarded alimenta el marketplace con volumen de usuarios que después descubren las otras categorías.

### 1.4 Perfil ideal del negocio objetivo (ICP) por categoría

#### Estética y bienestar

| Atributo | Perfil ideal |
|---|---|
| **Tamaño** | 2-8 profesionales |
| **Gestión actual** | WhatsApp + cuaderno / planilla |
| **Presencia digital** | Tiene Instagram activo, no tiene web propia |
| **Ticket promedio** | $5.000-$25.000 ARS por servicio |
| **Volumen** | 40-80 turnos/semana |
| **Ubicación** | Zona de lanzamiento (Palermo, Belgrano, Núñez, Recoleta) |
| **Decisor** | Dueño/a que trabaja en el local |
| **Pain principal** | "Me paso el día contestando WhatsApps en vez de atender clientes" |

#### Canchas deportivas

| Atributo | Perfil ideal |
|---|---|
| **Tamaño** | 3-10 canchas |
| **Gestión actual** | WhatsApp + cuaderno, quizás planilla de Excel |
| **Deportes** | Pádel, fútbol 5/7/11, tenis |
| **Ticket promedio** | $15.000-$40.000 ARS por turno |
| **Volumen** | 40-70 reservas/semana |
| **Ubicación** | Corredor norte CABA + Zona Norte GBA |
| **Decisor** | Dueño o encargado |
| **Pain principal** | "Los fines de semana no doy abasto con los mensajes y pierdo reservas" |

#### Profesionales de salud

| Atributo | Perfil ideal |
|---|---|
| **Tamaño** | 1-3 profesionales (consultorio individual o compartido) |
| **Gestión actual** | Secretaria + teléfono + WhatsApp |
| **Especialidad** | Nutrición, psicología, kinesiología, odontología, dermatología |
| **Ticket promedio** | $10.000-$30.000 ARS por sesión |
| **Volumen** | 20-40 turnos/semana |
| **Ubicación** | Palermo, Belgrano, Recoleta, Caballito |
| **Decisor** | El propio profesional |
| **Pain principal** | "Los no-shows me cuestan 3-4 turnos por semana, es plata que pierdo" |

---

## 2. Playbook de Adquisición de Negocios (B2B)

### 2.1 Filosofía de venta

No vendemos software. Vendemos **tiempo recuperado** y **turnos que hoy se pierden**.

El pitch no es "tenemos un sistema de reservas". El pitch es:

> "¿Cuántos mensajes de WhatsApp respondés por día para coordinar turnos? ¿Y cuántos turnos perdés porque no llegaste a contestar a tiempo? RESERVA+ elimina esos dos problemas, y además te trae clientes nuevos desde nuestro marketplace. Probalo 14 días gratis."

### 2.2 Canal 1: Outbound directo (Semanas 1-8)

Este es el canal principal de los primeros 60 días. No hay magia, no hay growth hack. Es caminar la calle, hablar con dueños, y hacer demos en persona.

#### Proceso paso a paso

**Fase 1: Prospección (Lunes-Martes de cada semana)**

1. **Mapeo de zona.** Usar Google Maps para listar todos los negocios de las 3 categorías en el radio de lanzamiento (Palermo, Belgrano, Núñez, Recoleta).
2. **Enriquecimiento.** Para cada negocio:
   - ¿Tiene Instagram? ¿Cuántos seguidores? ¿Postea seguido?
   - ¿Tiene web propia con sistema de reservas?
   - ¿Responde rápido por WhatsApp o tarda horas?
   - ¿Tiene reseñas en Google Maps? ¿Rating?
3. **Scoring.** Priorizar negocios que:
   - NO tienen sistema de reservas online (máximo dolor)
   - Tienen buena presencia en Instagram (entienden el digital)
   - Tienen buen rating en Google (negocio saludable)
   - Están en la zona de densidad objetivo
4. **Lista semanal.** Armar lista de 20-30 negocios target por semana.

**Fase 2: Contacto inicial (Miércoles-Jueves)**

- **Canal primario: Visita presencial.** Ir al local, presentarse, pedir 5 minutos con el dueño. Llevar el celular con una demo en vivo del panel.
- **Canal secundario: Instagram DM.** Para negocios donde la visita no es práctica, enviar un DM personalizado (NO genérico).
- **Canal terciario: WhatsApp.** Si tenemos el número del negocio, mandar un mensaje corto y directo.

**Template de contacto por Instagram DM:**

```
Hola [nombre]! Vi que tienen muy buenas reseñas en Google 🙌
Soy [nombre], estoy lanzando RESERVA+ que es una plataforma
para gestionar turnos y que tus clientes puedan reservar online
desde un link que ponés en tu bio de Instagram.

Te lo quiero mostrar 5 minutos porque creo que les puede servir
mucho. Es gratis las primeras 2 semanas.

¿Puedo pasar por el local esta semana o hacemos una videollamada rápida?
```

**Template de contacto por WhatsApp:**

```
Hola! Soy [nombre] de RESERVA+. Estamos trabajando con
[nombre de otro negocio similar de la zona] para que sus
clientes puedan reservar turnos online.

¿Tenés 5 minutos para que te muestre cómo funciona?
Te mando el link de demo: [link]

Es gratis 14 días, sin compromiso ni tarjeta de crédito.
```

**Fase 3: Demo y onboarding (Viernes-Sábado)**

1. **Demo en vivo (15 min).** Mostrar:
   - Cómo se ve el link de reservas que puede poner en Instagram
   - Cómo se ve la agenda desde el panel
   - Cómo llegan los recordatorios automáticos al cliente
   - Cómo se ve su negocio en el marketplace
2. **Onboarding asistido (30 min).** Si dice que sí:
   - Cargar los servicios principales juntos
   - Configurar horarios y profesionales/recursos
   - Generar el link directo
   - Ayudar a ponerlo en la bio de Instagram
3. **Follow-up 48hs.** Mensaje: "¿Cómo les fue con las primeras reservas? ¿Necesitan ajustar algo?"

#### Métricas de outbound

| Métrica | Target semanal |
|---|---|
| Negocios contactados | 25-30 |
| Demos realizadas | 8-10 |
| Onboardings completados | 3-4 |
| Tasa de contacto → demo | 30-35% |
| Tasa de demo → onboarding | 35-40% |
| Tasa de onboarding → pago (post-trial) | 50-60% |

#### Objeciones comunes y respuestas

| Objeción | Respuesta |
|---|---|
| "Ya uso WhatsApp y me funciona" | "¿Cuántas horas por día dedicás a responder mensajes? ¿Y cuántos turnos perdés porque no llegaste a contestar? Con RESERVA+ tus clientes ven la disponibilidad y reservan solos. Vos te enterás con una notificación." |
| "No quiero pagar software" | "Los primeros 14 días son completamente gratis. Si después no te sirve, no pagás nada. Pero te cuento que un solo turno que recuperés por mes paga la suscripción completa." |
| "Ya tengo un sistema" | "¿Te trae clientes nuevos? RESERVA+ no es solo un sistema de turnos — es un marketplace donde gente que no te conoce te encuentra y reserva. Es como tener una vidriera en el centro sin pagar alquiler." |
| "No tengo tiempo para aprender" | "El onboarding te lo hacemos nosotros. En 30 minutos dejamos todo configurado y funcionando. Después lo único que tenés que hacer es mirar tu agenda." |
| "Mis clientes no van a usar eso" | "Te muestro: [mostrar link de un negocio demo]. ¿Ves? Tus clientes eligen horario, confirman, y les llega un recordatorio. Es más fácil que mandar un WhatsApp." |

### 2.3 Canal 2: Partnerships estratégicos

#### 2.3.1 Partnerships con proveedores de la industria

Los negocios de servicios compran insumos a distribuidores. Esos distribuidores tienen relaciones de confianza con cientos de negocios.

**Estética y bienestar:**
- Distribuidores de productos capilares (L'Oréal Professionnel, Schwarzkopf, Wella)
- Proveedores de mobiliario de salón
- Empresas de software de punto de venta (POS)

**Canchas deportivas:**
- Proveedores de césped sintético (Sportlink, Unisport)
- Marcas de equipamiento deportivo (Adidas, Head — para pádel)
- Empresas de iluminación deportiva

**Profesionales de salud:**
- Colegios profesionales (Colegio de Nutricionistas, Colegio de Psicólogos)
- Proveedores de software contable/facturación
- Empresas de alquiler de consultorios

**Modelo del partnership:**
- El partner recomienda RESERVA+ a sus clientes/miembros.
- RESERVA+ ofrece beneficio exclusivo: trial extendido a 30 días, o descuento del 20% en el primer trimestre.
- El partner recibe co-branding ("Recomendado por [Partner]") o un beneficio cruzado (visibilidad en nuestro marketplace, por ejemplo).
- No pagamos comisión monetaria en esta fase. El valor para el partner es ofrecerle algo útil a sus clientes que fortalece la relación.

#### 2.3.2 Partnerships con influencers de nicho

No hablamos de influencers de 500K seguidores. Hablamos de micro-influencers (2K-20K) que son referentes en su nicho y tienen audiencia local.

| Vertical | Tipo de influencer | Ejemplo |
|---|---|---|
| Estética | Estilistas con presencia en Instagram/TikTok | @juanpeluquero (ejemplo) |
| Deportes | Jugadores de pádel amateur con seguidores | Referentes de ligas locales |
| Salud | Nutricionistas/psicólogos con contenido educativo | Profesionales que ya crean contenido |

**Modelo:**
- Les damos la plataforma gratis (plan Business) a cambio de que la usen públicamente y compartan su link de reservas.
- Creamos un caso de estudio conjunto: "Cómo [Influencer] gestiona sus turnos con RESERVA+".
- El influencer es el showcase para su comunidad de colegas.

#### 2.3.3 Partnerships con espacios de coworking y centros de negocios

Muchos profesionales de salud y bienestar operan desde espacios compartidos. Un acuerdo con el espacio puede darnos acceso a 10-20 profesionales de un solo golpe.

**Propuesta al espacio:** "Ofrecemos a todos tus miembros un sistema de reservas gratis por 30 días. Vos te posicionás como un espacio que ofrece herramientas digitales a sus profesionales."

### 2.4 Canal 3: Content Marketing y SEO

Este canal no da resultados inmediatos pero construye un asset de largo plazo fundamental para el marketplace.

#### 2.4.1 Blog del negocio (B2B — atraer dueños de negocios)

**Pilares de contenido:**

| Pilar | Objetivo | Ejemplos de artículos |
|---|---|---|
| **Gestión de turnos** | Posicionar como expertos | "7 formas de reducir no-shows en tu peluquería", "Cómo calcular cuántos turnos perdés al mes por mala gestión" |
| **Marketing para negocios locales** | Atraer tráfico de dueños | "Guía completa de Instagram para peluquerías", "Cómo conseguir más reseñas en Google Maps" |
| **Casos de éxito** | Generar confianza | "Cómo [Negocio] pasó de 40 a 65 turnos semanales con reservas online" |
| **Tendencias de la industria** | Autoridad | "El estado de la digitalización de peluquerías en Argentina 2026" |

**Frecuencia:** 2 artículos por semana durante los primeros 3 meses. Después 1 por semana.

**Keywords objetivo (B2B):**
- "sistema de turnos para peluquería"
- "software de reservas para canchas de pádel"
- "agenda online para nutricionistas"
- "cómo reducir ausencias en consultorio"
- "gestión de turnos por WhatsApp alternativas"
- "reservas online para negocios"

#### 2.4.2 Páginas de marketplace (B2C — atraer consumidores)

Cada negocio en RESERVA+ genera una página pública indexable por Google. Estas páginas son un activo SEO masivo a medida que crece el catálogo.

**Estructura de URL:** `reservaplus.com/[ciudad]/[categoría]/[negocio]`

**Ejemplo:** `reservaplus.com/buenos-aires/peluquerias/barberia-palermo`

**Páginas de categoría:** `reservaplus.com/buenos-aires/peluquerias`

Estas páginas compiten por búsquedas tipo:
- "peluquerías en Palermo"
- "canchas de pádel en Belgrano"
- "nutricionista en Recoleta turnos"
- "barbería cerca de mí"

**Cada página de negocio incluye:**
- Nombre, descripción, fotos
- Servicios con precios y duraciones
- Disponibilidad en tiempo real (diferenciador vs. Google Maps)
- Reseñas y rating
- Botón de reserva directo
- Schema markup para rich snippets en Google

### 2.5 Canal 4: Programa de referidos B2B

Nada convierte mejor que la recomendación de un colega. El programa de referidos es simple y directo.

#### Mecánica

1. **Negocio existente** refiere a otro negocio.
2. **El referido** se registra y completa el trial (mínimo 10 reservas en 14 días).
3. **Recompensa para el referente:** 1 mes gratis en su plan actual.
4. **Recompensa para el referido:** Trial extendido a 21 días (en lugar de 14).

#### Implementación

- Cada negocio tiene un código/link de referido único en su panel.
- El tracking es automático: cuando un nuevo negocio se registra con un código de referido, el sistema lo asocia.
- La recompensa se aplica automáticamente al facturarse el mes siguiente.

#### Proyección

Si cada negocio pagante refiere 0.5 negocios por trimestre (conservador), el crecimiento compuesto es significativo:

```
Mes 1:  10 negocios pagando
Mes 4:  10 + 5 referidos = 15
Mes 7:  15 + 8 referidos = 23
Mes 10: 23 + 12 referidos = 35
Mes 12: 35 + 18 referidos = 53
```

Esto sin contar los otros canales de adquisición. El programa de referidos es el "interés compuesto" del crecimiento B2B.

### 2.6 Canal 5: Presencia en comunidades y eventos

#### Comunidades online

- **Grupos de Facebook** de dueños de peluquerías/barberías en Argentina (hay varios con 10K-50K miembros)
- **Grupos de WhatsApp** de ligas de pádel y fútbol amateur
- **Foros** de profesionales de salud (colegios profesionales, grupos de especialidad)

**Estrategia:** No spamear. Aportar valor real respondiendo preguntas sobre gestión de turnos, marketing digital, etc. Mencionar RESERVA+ solo cuando es relevante y orgánico.

#### Eventos presenciales

- **Ferias de emprendedores** (Buenos Aires Emprende, etc.)
- **Eventos de la industria** (Expo Beauty, ferias deportivas)
- **Meetups** de profesionales de salud
- **Torneos de pádel** — sponsor menor con presencia de marca

**No necesitamos stand propio todavía.** Con asistir, hacer networking y repartir un link de demo alcanza para los primeros meses.

### 2.7 Priorización de canales por fase

| Fase | Canal primario | Canal secundario | Canal terciario |
|---|---|---|---|
| **Semana 1-8** (Lanzamiento) | Outbound directo (70%) | Partnerships (20%) | Comunidades (10%) |
| **Mes 3-6** (Tracción) | Outbound (40%) | Referidos (25%) | Content/SEO (20%) + Partnerships (15%) |
| **Mes 6-12** (Escala) | Content/SEO (30%) | Referidos (30%) | Outbound (20%) + Partnerships (20%) |
| **Mes 12+** (Crecimiento) | SEO/Inbound (40%) | Referidos (30%) | Paid acquisition (20%) + Partnerships (10%) |

La transición es clara: empezamos con esfuerzo manual intensivo (outbound) y gradualmente construimos canales escalables (SEO, referidos) que eventualmente dominan.

---

## 3. Estrategia de Pricing y Conversión Trial → Pago

### 3.1 Estructura de planes

| | **Starter** | **Pro** | **Business** |
|---|---|---|---|
| **Precio** | Gratis (14 días trial, luego limitado) | ~$15 USD/mes | ~$40 USD/mes |
| **Miembros del equipo** | 1 | Hasta 5 | Hasta 20 |
| **Recursos (canchas, sillas, consultorios)** | Hasta 5 | Hasta 20 | Ilimitados |
| **Sucursales** | 1 | Hasta 3 | Ilimitadas |
| **Link directo de reservas** | Si | Si | Si |
| **Presencia en marketplace** | Básica | Destacada | Premium + posición prioritaria |
| **Recordatorios automáticos** | Email | Email + WhatsApp | Email + WhatsApp + SMS |
| **Reportes** | Básicos | Avanzados | Avanzados + exportación |
| **Personalización de marca** | Logo | Logo + colores | Logo + colores + dominio custom |
| **Soporte** | Email | Email + chat | Email + chat + onboarding dedicado |
| **Integraciones** | Google Calendar | + Instagram + Google Maps | + API abierta + webhooks |

### 3.2 Lógica del pricing

#### Por qué freemium limitado y no solo trial

El plan Starter post-trial sigue funcionando pero con limitaciones duras (1 miembro, 5 recursos, funcionalidades básicas). Esto permite que:

1. **Negocios muy chicos** (unipersonales con pocos servicios) usen la plataforma gratis indefinidamente. Estos negocios alimentan el marketplace con contenido y SEO, y eventualmente crecen al plan Pro.
2. **Negocios medianos** chocan rápido con los límites y necesitan Pro. El upgrade es natural, no forzado.
3. **Eliminamos la barrera de entrada** completamente. No piden tarjeta de crédito para empezar.

#### Justificación del precio de Pro ($15 USD/mes)

- **En pesos argentinos:** ~$15.000-$18.000 ARS/mes (ajustable según tipo de cambio).
- **Equivalente a:** Menos de 1 turno de peluquería, menos de media cancha de pádel, menos de 1 sesión de nutricionista.
- **ROI inmediato:** Si el negocio recupera UN SOLO turno perdido por mes gracias a los recordatorios automáticos, el software se paga solo. Y va a recuperar varios.
- **Comparación con competencia:**
  - Reservo: $25-$50 USD/mes
  - Agendapro: $29-$79 USD/mes
  - Calendly: $10-$16 USD/mes (pero sin marketplace ni localización)
  - Canchea: Comisión por transacción (~5-8%)
- **Nuestro posicionamiento:** Más barato que la competencia SaaS, más predecible que el modelo de comisión, y con el diferencial del marketplace.

#### Justificación del precio de Business ($40 USD/mes)

- Para negocios con múltiples sucursales y equipos grandes.
- El costo por sucursal es ridículo: ~$13 USD/sucursal/mes.
- Incluye features enterprise-lite: API, webhooks, reportes avanzados.
- Es el plan para cadenas de peluquerías, complejos deportivos con muchas canchas, centros de salud con múltiples profesionales.

### 3.3 Estrategia de conversión Trial → Pago

#### El journey del trial (14 días)

```
Día 0:  Registro + onboarding asistido → Configuración completa
Día 1:  Primera reserva real de un cliente
Día 3:  Email: "Ya tuviste [X] reservas. Así se ve tu panel de analytics."
Día 5:  Primer recordatorio automático enviado a un cliente → el negocio
        ve el valor de la automatización
Día 7:  Email: "Resumen de tu primera semana: [X] reservas, [Y] clientes
        nuevos, [$Z] facturado"
Día 10: Notificación in-app: "Tu trial vence en 4 días. Elegí tu plan
        para no perder tus datos y configuración."
Día 12: Email: "¿Necesitás más tiempo? Contactanos. Mientras tanto,
        mirá lo que podés hacer con el plan Pro."
Día 14: Trial vence. Downgrade automático a Starter (limitado).
        Los datos se mantienen, la configuración se mantiene,
        pero se bloquean features Pro.
```

#### Tácticas de conversión

1. **"Aha moment" acelerado.** El objetivo del onboarding asistido es que el negocio tenga su primera reserva real dentro de las primeras 24 horas. Eso es el punto de no retorno: una vez que ven una reserva llegar sin haber tocado WhatsApp, entienden el valor.

2. **No pedimos tarjeta de crédito al inicio.** Reducimos fricción de entrada al máximo. La fricción la ponemos al momento de convertir, cuando el negocio ya vio el valor.

3. **Downgrade suave, no corte abrupto.** Cuando termina el trial, no borramos nada. El negocio sigue funcionando en modo limitado. Pero cada vez que intenta hacer algo que requiere Pro (agregar un segundo profesional, ver reportes avanzados, activar recordatorios por WhatsApp), aparece el upgrade prompt con el precio y lo que se desbloquea.

4. **Descuentos por compromiso anual.** Pago anual = 2 meses gratis (equivalente a ~17% de descuento). Esto mejora retention y cashflow.

5. **Precio en moneda local.** Mostramos el precio en ARS (pesos argentinos), no en USD. Psicológicamente es mejor "$15.000/mes" que "15 dólares/mes" para un comerciante local. Cobramos en ARS a través de Mercado Pago.

6. **Garantía de 30 días.** Si pagás y no te sirve en los primeros 30 días, devolvemos el dinero. Elimina el riesgo percibido.

### 3.4 Proyección de conversión

| Métrica | Target | Justificación |
|---|---|---|
| Trial → Pago (cualquier plan) | 40-50% | Benchmark de SaaS B2B con onboarding asistido y trial gratuito |
| Starter (post-trial) → Pro eventualmente | 20-25% | Usuarios que inician gratis y crecen en 3-6 meses |
| Pro → Business | 10-15% | Negocios que abren segunda sucursal o crecen equipo |
| Churn mensual Pro | <5% | Target agresivo; requiere producto sólido y soporte activo |
| Churn mensual Business | <3% | Clientes enterprise son más sticky |

### 3.5 Revenue projection (primeros 12 meses)

```
Mes 1-2:   Solo trials. $0 MRR.
Mes 3:     10 negocios pagando. ~8 Pro + 2 Business = $200 MRR
Mes 4:     15 negocios pagando. ~12 Pro + 3 Business = $300 MRR
Mes 6:     30 negocios pagando. ~22 Pro + 8 Business = $650 MRR
Mes 9:     60 negocios pagando. ~42 Pro + 18 Business = $1,350 MRR
Mes 12:    100 negocios pagando. ~70 Pro + 30 Business = $2,250 MRR

ARR al mes 12: ~$27,000 USD
```

Estas proyecciones son conservadoras. Asumen crecimiento lineal con leve compuesto por referidos. No incluyen pricing increases, upsells, ni categorías nuevas.

---

## 4. Growth Loops y Flywheel del Marketplace

### 4.1 El flywheel fundamental

Este es el motor central del crecimiento de RESERVA+. Todo lo demás es combustible para este volante.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│    ┌──────────────┐     ┌──────────────┐                    │
│    │  NEGOCIO SE   │────▶│ COMPARTE SU  │                   │
│    │  REGISTRA     │     │ LINK DIRECTO │                   │
│    └──────────────┘     └──────┬───────┘                    │
│           ▲                    │                             │
│           │                    ▼                             │
│    ┌──────┴───────┐     ┌──────────────┐                    │
│    │ NEGOCIO VE   │     │ USUARIOS     │                    │
│    │ COMPETENCIA  │     │ LLEGAN A     │                    │
│    │ EN MARKETPLACE│◀───│ RESERVAR     │                    │
│    └──────────────┘     └──────┬───────┘                    │
│                                │                             │
│                                ▼                             │
│                         ┌──────────────┐                    │
│                         │ USUARIOS     │                    │
│                         │ DESCUBREN    │                    │
│                         │ MARKETPLACE  │                    │
│                         └──────┬───────┘                    │
│                                │                             │
│                                ▼                             │
│                         ┌──────────────┐                    │
│                         │ RESERVAN EN  │                    │
│                         │ OTROS        │                    │
│                         │ NEGOCIOS     │                    │
│                         └──────────────┘                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Paso 1:** El negocio se registra y configura su perfil.
**Paso 2:** Recibe un link directo de reservas (ej: `reservaplus.com/barberia-palermo`) que comparte en Instagram, WhatsApp, Google Maps.
**Paso 3:** Sus clientes usan el link para reservar. Llegan a RESERVA+.
**Paso 4:** Después de reservar, ven el marketplace: "Otros negocios que te pueden interesar cerca tuyo".
**Paso 5:** Descubren y reservan en otros negocios del marketplace.
**Paso 6:** Esos otros negocios ven más reservas llegando desde el marketplace → validan el valor → se mantienen pagando.
**Paso 7:** Negocios que NO están en RESERVA+ ven que su competencia tiene un link profesional de reservas y presencia en el marketplace → se registran por FOMO.

### 4.2 El link directo como arma de distribución

El link directo de cada negocio es la pieza más importante del flywheel. Es el caballo de Troya que lleva usuarios al marketplace.

#### ¿Dónde pone el negocio su link?

| Canal | Implementación | Volumen estimado |
|---|---|---|
| **Bio de Instagram** | Link en la bio (reemplaza linktree) | Alto — cada perfil de IG recibe visitas diarias |
| **Historias de Instagram** | "Reservá tu turno" con swipe-up/link | Medio-Alto — contenido efímero pero frecuente |
| **WhatsApp Business** | Respuesta automática con link | Alto — cada consulta de turno recibe el link |
| **Google Maps** | Link en la ficha del negocio | Medio — tráfico orgánico de búsqueda local |
| **Tarjetas de visita** | QR code que lleva al link | Bajo pero constante |
| **Facebook** | Botón "Reservar" en la página | Medio |
| **Firma de email** | Link en firma del profesional | Bajo pero B2B relevante |

#### Cada link es un canal de adquisición de usuarios

Si un negocio comparte su link en Instagram y tiene 2.000 seguidores, y el 5% hace click en algún momento, eso son 100 usuarios que llegan a RESERVA+. Si tenemos 50 negocios, eso son potencialmente 5.000 usuarios entrando al ecosistema — y cada uno de ellos es un candidato a descubrir y reservar en otros negocios del marketplace.

**Modelo de crecimiento del flywheel:**

```
50 negocios × 100 usuarios/mes por link directo = 5,000 usuarios/mes
5,000 usuarios × 10% descubren marketplace = 500 exploradores/mes
500 exploradores × 30% reservan en otro negocio = 150 reservas cross/mes
150 reservas cross × valor visible para negocios = más negocios quieren estar
```

### 4.3 Growth loop 1: Viralidad por reserva grupal (deportes)

Este loop es exclusivo de la vertical deportiva y es el más poderoso en términos de viralidad.

```
1 persona reserva cancha de pádel para 4
    → 3 personas reciben invitación por RESERVA+
    → 3 personas ven la plataforma y crean cuenta
    → 3 personas ven el marketplace
    → 1 persona reserva algo más (peluquería, nutricionista)
    → Esa persona comparte con su círculo
```

**Coeficiente viral por reserva deportiva:**
- Pádel: 1 reserva → 3 nuevos usuarios potenciales (k=3)
- Fútbol 5: 1 reserva → 9 nuevos usuarios potenciales (k=9)
- Fútbol 7: 1 reserva → 13 nuevos usuarios potenciales (k=13)

Incluso con una tasa de conversión del 30% (no todos crean cuenta), una cancha de pádel con 50 reservas/semana genera ~45 usuarios nuevos por semana. Esto es adquisición orgánica pura, sin costo.

### 4.4 Growth loop 2: El efecto "link profesional" (FOMO entre negocios)

```
Peluquería A tiene link de RESERVA+ en su Instagram
    → Su competidor (Peluquería B) lo ve
    → Peluquería B piensa: "Yo también necesito eso"
    → Peluquería B se registra
    → Peluquería B comparte su link
    → Los clientes de B llegan al marketplace
    → Más negocios ven el marketplace y quieren estar
```

Este loop funciona especialmente bien en categorías donde los negocios se miran entre sí (peluquerías en el mismo barrio, canchas deportivas en la misma zona). El FOMO comercial es un driver de adquisición subestimado.

**Cómo potenciamos este loop:**
- Cuando hacemos onboarding a una peluquería, le pedimos permiso para mencionarla como "caso de éxito" en conversaciones con otros negocios de la zona.
- Enviamos un email a negocios de la zona cuando un competidor se suma: "¿Sabías que [Negocio X] ya ofrece reservas online? Sus clientes reservan 24/7 sin mandar WhatsApp."
- Incluimos testimonios de negocios locales en el pitch de outbound.

### 4.5 Growth loop 3: SEO del marketplace → discovery → más negocios

```
Página de "Peluquerías en Palermo" rankea en Google
    → Usuarios buscan "peluquería Palermo turno"
    → Llegan al marketplace y reservan
    → El negocio ve reservas llegando desde Google/marketplace
    → Más negocios quieren estar listados
    → Más páginas indexadas → más tráfico SEO
```

Este es un loop de largo plazo (6-12 meses para ver resultados significativos de SEO) pero es el que más escala. A medida que tenemos más negocios, tenemos más páginas indexadas, más long-tail keywords cubiertas, más tráfico orgánico, más reservas para los negocios, más motivos para que otros negocios se sumen.

### 4.6 Growth loop 4: Reseñas y reputación

```
Usuario reserva y asiste a turno
    → RESERVA+ pide reseña post-visita
    → Reseña se publica en el perfil del negocio
    → Perfiles con buenas reseñas atraen más reservas del marketplace
    → Negocios quieren más reseñas → promueven su link de RESERVA+
    → Más usuarios usan el link → más reseñas → más reservas
```

Las reseñas son contenido generado por el usuario (UGC) que:
- Mejora el SEO de cada página de negocio
- Genera confianza para nuevos clientes
- Diferencia a negocios buenos de los mediocres
- Incentiva al negocio a promover activamente su presencia en RESERVA+

### 4.7 Aceleración del flywheel: acciones específicas

| Acción | Impacto esperado | Esfuerzo |
|---|---|---|
| **Email post-reserva** con "Descubrí más negocios cerca tuyo" | +15-20% de exploración del marketplace | Bajo (automatizable) |
| **Notificación push** "Nuevo negocio en tu zona" | +10% de re-engagement | Bajo |
| **Widget embeddable** para que negocios pongan en su web | +30% de tráfico al link desde web propia | Medio |
| **QR code imprimible** desde el panel del negocio | +5-10% de usuarios offline → online | Bajo |
| **"Compartir reserva"** en deportes grupales via WhatsApp | Factor viral x3-x13 por reserva | Medio |
| **Página de comparación** "Peluquerías top en Palermo" | SEO long-tail + discovery | Medio |
| **Programa "Negocio destacado"** para quienes traen más reservas | Incentivo para compartir el link más activamente | Bajo |

---

## 5. Métricas Clave y Objetivos por Fase

### 5.1 North Star Metric

**Reservas completadas por semana** — es la métrica que captura salud de ambos lados del marketplace (oferta y demanda) y correlaciona directamente con revenue.

### 5.2 Framework de métricas (AARRR adaptado a B2B2C)

#### Lado B2B (Negocios)

| Métrica | Definición | Herramienta de medición |
|---|---|---|
| **Negocios registrados** | Total de negocios que completaron onboarding | DB interna |
| **Negocios activos** | Negocios con ≥1 reserva en los últimos 7 días | DB interna |
| **Trial → Pago** | % de negocios que convierten a plan pago post-trial | DB + Billing |
| **MRR** | Monthly Recurring Revenue | Billing system |
| **Churn mensual** | % de negocios pagantes que cancelan en un mes | Billing system |
| **NPS de negocios** | Net Promoter Score de los negocios | Encuesta trimestral |
| **Reservas por negocio/semana** | Promedio de reservas recibidas por negocio activo | DB interna |
| **Tiempo al primer valor** | Horas desde registro hasta primera reserva real | Event tracking |
| **Referidos B2B** | Negocios registrados via programa de referidos | DB + tracking codes |

#### Lado B2C (Usuarios/Consumidores)

| Métrica | Definición | Herramienta de medición |
|---|---|---|
| **Usuarios registrados** | Total de cuentas de consumidores | DB interna |
| **Usuarios activos mensuales (MAU)** | Usuarios con ≥1 reserva en últimos 30 días | DB interna |
| **Reservas/usuario/mes** | Frecuencia de reserva por usuario activo | DB interna |
| **% reservas via marketplace** | % de reservas originadas en discovery vs. link directo | Event tracking |
| **Cross-category bookings** | Usuarios que reservan en 2+ categorías distintas | DB interna |
| **Retención D7/D30/D90** | % de usuarios que vuelven a reservar | Cohorte analysis |
| **NPS de usuarios** | Net Promoter Score de consumidores | Encuesta in-app |
| **Tasa de no-show** | % de reservas donde el cliente no asiste | Reportado por negocios |

#### Métricas financieras

| Métrica | Definición |
|---|---|
| **MRR** | Sum de todas las suscripciones activas |
| **ARR** | MRR × 12 |
| **ARPU** | MRR / Negocios pagantes |
| **CAC** | Costo total de adquisición / Negocios nuevos pagantes |
| **LTV** | ARPU × (1 / Churn rate mensual) |
| **LTV:CAC** | Ratio que debe ser >3 para ser sostenible |
| **Payback period** | Meses para recuperar CAC |
| **Burn rate** | Gasto mensual total |
| **Runway** | Cash / Burn rate |

### 5.3 Objetivos por fase

#### Fase 1: Lanzamiento y validación (Mes 1-3)

| Métrica | Objetivo | Prioridad |
|---|---|---|
| Negocios onboarded (trial) | 20-25 | ALTA |
| Negocios pagando (post-trial) | 10 | CRITICA |
| Categorías con ≥2 negocios pagando | 3 | CRITICA |
| Reservas completadas/semana | 200+ | ALTA |
| Trial → Pago | ≥40% | ALTA |
| Tiempo al primer valor | <24 horas | MEDIA |
| Usuarios registrados | 500+ | MEDIA |
| MRR | $200+ USD | MEDIA |
| Bugs críticos en producción | 0 | ALTA |

**Criterio de éxito de Fase 1:** 10 negocios pagando en 3+ categorías con ≥40% trial conversion. Si no lo alcanzamos, iteramos producto antes de escalar.

#### Fase 2: Tracción y product-market fit (Mes 4-6)

| Métrica | Objetivo | Prioridad |
|---|---|---|
| Negocios pagando | 30 | ALTA |
| MRR | $650+ USD | ALTA |
| Churn mensual | <8% | CRITICA |
| Reservas completadas/semana | 600+ | ALTA |
| % reservas via marketplace (no link directo) | ≥10% | ALTA |
| Cross-category bookings | ≥5% de usuarios | MEDIA |
| NPS negocios | ≥40 | MEDIA |
| Retención D30 usuarios | ≥25% | MEDIA |
| Referidos B2B | ≥5 | MEDIA |
| CAC | <$50 USD | MEDIA |

**Criterio de éxito de Fase 2:** Churn <8% demuestra product-market fit real. Si los negocios se quedan y crecen en uso, tenemos algo.

#### Fase 3: Escala controlada (Mes 7-12)

| Métrica | Objetivo | Prioridad |
|---|---|---|
| Negocios pagando | 100 | ALTA |
| MRR | $2,250+ USD | ALTA |
| Churn mensual | <5% | CRITICA |
| Reservas completadas/semana | 2,000+ | ALTA |
| % reservas via marketplace | ≥20% | ALTA |
| LTV:CAC | ≥3:1 | CRITICA |
| Usuarios activos mensuales | 3,000+ | MEDIA |
| Categorías activas | 5+ | MEDIA |
| Tráfico orgánico (SEO) | 5,000+ visitas/mes | MEDIA |
| Revenue por categoría equilibrado | Ninguna categoría >50% del MRR | MEDIA |

**Criterio de éxito de Fase 3:** LTV:CAC >3:1 y MRR >$2K demuestra que el modelo es económicamente viable y listo para inversión o expansión geográfica.

#### Fase 4: Expansión (Mes 12-18)

| Métrica | Objetivo | Prioridad |
|---|---|---|
| Negocios pagando | 300+ | ALTA |
| MRR | $7,000+ USD | ALTA |
| Ciudades activas | 2-3 (Buenos Aires + 1-2 más) | ALTA |
| Categorías activas | 8+ | MEDIA |
| % inbound (vs. outbound) | ≥50% | ALTA |
| ARR | $84,000+ USD | MEDIA |

### 5.4 Dashboard semanal

Cada lunes revisamos este dashboard mínimo:

```
═══════════════════════════════════════════════
        RESERVA+ — Dashboard Semanal
        Semana del [FECHA]
═══════════════════════════════════════════════

NEGOCIOS
  Registrados total:       [##]
  Pagando total:           [##] (Meta: [##])
  Nuevos esta semana:      [##]
  Churn esta semana:       [##]
  Trial → Pago (rolling):  [##%]

RESERVAS
  Completadas esta semana: [####]
  Vs. semana anterior:     [+/- ##%]
  Via marketplace:         [##%]
  Via link directo:        [##%]

USUARIOS
  Registrados total:       [####]
  Activos esta semana:     [####]
  Nuevos esta semana:      [####]

FINANCIERO
  MRR:                     $[####]
  Crecimiento MRR vs. mes: [+##%]

PRODUCTO
  Bugs abiertos:           [##]
  Features desplegadas:    [##]
  Uptime:                  [##.#%]

ALERTAS
  [Si hay algo rojo, va acá]
═══════════════════════════════════════════════
```

### 5.5 Señales de alerta temprana

| Señal | Qué puede significar | Acción |
|---|---|---|
| Trial → Pago <30% | Producto no demuestra valor suficiente en 14 días | Revisar onboarding, extender trial, entrevistar deserters |
| Churn >10% | Negocios no ven valor continuo | Entrevistar churned, revisar feature set, mejorar soporte |
| Reservas/negocio/semana <5 | Los clientes del negocio no usan la plataforma | Mejorar UX de booking, ayudar al negocio a promover su link |
| 0% reservas via marketplace | El marketplace no genera discovery | Mejorar SEO, mejorar UX de exploración, campañas B2C |
| Una categoría >70% del MRR | Demasiada concentración vertical | Acelerar onboarding en otras categorías |
| CAC creciendo mes a mes | Canales de adquisición se saturan | Diversificar canales, invertir en inbound |
| NPS <20 | Insatisfacción generalizada | Stop features, focus on bugs y UX |

---

## 6. Estrategia de Contenido y SEO para el Marketplace

### 6.1 Objetivo estratégico del SEO

Construir un activo de tráfico orgánico que genere un flujo constante de:
1. **Consumidores** buscando servicios locales → llegan al marketplace → reservan
2. **Dueños de negocios** buscando soluciones de gestión → llegan al blog → se registran

A 12 meses, el tráfico orgánico debería representar el 30%+ del total de visitas.

### 6.2 Arquitectura de páginas SEO

#### Páginas de categoría por ciudad

```
reservaplus.com/buenos-aires/peluquerias
reservaplus.com/buenos-aires/canchas-de-padel
reservaplus.com/buenos-aires/nutricionistas
reservaplus.com/buenos-aires/barberias
reservaplus.com/buenos-aires/canchas-de-futbol
reservaplus.com/buenos-aires/psicologos
reservaplus.com/buenos-aires/kinesiologos
reservaplus.com/buenos-aires/spa
```

**Contenido de cada página:**
- H1: "[Categoría] en [Ciudad] — Reservá online"
- Listado de negocios con foto, rating, precio desde, disponibilidad
- Filtros: zona/barrio, precio, rating, disponibilidad hoy
- Texto SEO (300-500 palabras) sobre la categoría en esa ciudad
- Schema markup: LocalBusiness + AggregateRating + OpeningHoursSpecification

#### Páginas de categoría por barrio/zona

```
reservaplus.com/buenos-aires/palermo/peluquerias
reservaplus.com/buenos-aires/belgrano/canchas-de-padel
reservaplus.com/buenos-aires/recoleta/nutricionistas
```

Estas páginas apuntan a long-tail keywords más específicas y con mayor intención de conversión:
- "peluquería en Palermo turno"
- "canchas de pádel Belgrano reservar"
- "nutricionista Recoleta sacar turno"

#### Páginas individuales de negocio

```
reservaplus.com/buenos-aires/palermo/barberia-don-juan
```

**Contenido:**
- Nombre, descripción, fotos del local y del equipo
- Lista completa de servicios con precios y duraciones
- Disponibilidad en tiempo real (calendario interactivo)
- Reseñas de clientes con rating
- Mapa de ubicación
- Botón de reserva prominente
- Schema markup completo: LocalBusiness, Product, Review, FAQPage

#### Páginas de servicio específico

```
reservaplus.com/buenos-aires/corte-de-pelo
reservaplus.com/buenos-aires/clase-de-padel
reservaplus.com/buenos-aires/consulta-nutricional
```

Apuntan a búsquedas de servicio genérico:
- "corte de pelo Buenos Aires precio"
- "clase de pádel Buenos Aires"
- "consulta nutricional Buenos Aires"

### 6.3 Estrategia de keywords

#### Keywords B2C (consumidores buscando servicios)

**Alta prioridad (volumen + intención de conversión):**

| Keyword cluster | Volumen estimado (mensual, Argentina) | Dificultad |
|---|---|---|
| "peluquería [barrio]" | 5,000-15,000 | Media |
| "cancha de pádel [zona]" | 3,000-8,000 | Baja-Media |
| "turno nutricionista [zona]" | 1,000-3,000 | Baja |
| "barbería [barrio]" | 2,000-5,000 | Media |
| "reservar cancha [deporte]" | 2,000-5,000 | Baja |
| "turnos online [especialidad]" | 1,000-3,000 | Baja |
| "[servicio] cerca de mí" | Variable (alto en mobile) | Media |
| "sacar turno [especialidad] [zona]" | 1,000-5,000 | Baja |

**Long-tail (menor volumen, alta conversión):**
- "mejores peluquerías de Palermo con turno online"
- "canchas de pádel baratas en Belgrano"
- "nutricionista vegetariano Recoleta turno"
- "barbería sin turno previo Núñez"

#### Keywords B2B (dueños buscando soluciones)

| Keyword cluster | Volumen estimado | Dificultad |
|---|---|---|
| "sistema de turnos para [categoría]" | 500-2,000 | Baja |
| "software de reservas [categoría]" | 300-1,000 | Media |
| "agenda online para [profesión]" | 200-800 | Baja |
| "cómo gestionar turnos [categoría]" | 200-500 | Baja |
| "alternativa a [competidor]" | 100-500 | Baja |
| "cómo reducir ausencias [categoría]" | 100-300 | Baja |

### 6.4 Estrategia de contenido por formato

#### Blog (B2B — atraer dueños de negocios)

**Calendario editorial — Primeros 3 meses (2 artículos/semana):**

**Mes 1 — Contenido de dolor:**
1. "Por qué gestionar turnos por WhatsApp le cuesta dinero a tu peluquería"
2. "5 señales de que tu negocio necesita un sistema de reservas online"
3. "Calculadora: ¿Cuántos turnos perdés al mes por no tener reservas online?"
4. "La guía definitiva para eliminar los no-shows en tu consultorio"
5. "Cómo tus competidores están ganando clientes mientras vos contestás WhatsApps"
6. "WhatsApp Business vs. sistema de reservas: comparación honesta"
7. "El verdadero costo de un turno perdido (y cómo calcularlo)"
8. "Por qué tus clientes prefieren reservar online (datos)"

**Mes 2 — Contenido de solución:**
1. "Cómo configurar reservas online para tu peluquería en 15 minutos"
2. "7 formas de promover tu link de reservas y llenar tu agenda"
3. "Guía: Cómo poner un botón de 'Reservar turno' en tu Instagram"
4. "Recordatorios automáticos: reduce no-shows un 60% sin hacer nada"
5. "Caso de éxito: Cómo [Negocio X] aumentó sus turnos un 35%"
6. "Reportes que importan: qué datos mirar para hacer crecer tu negocio"
7. "Reservas online para canchas deportivas: guía completa"
8. "Cómo un nutricionista puede automatizar su agenda y ganar 5 horas semanales"

**Mes 3 — Contenido de autoridad:**
1. "El estado de la digitalización de negocios de servicios en Argentina (2026)"
2. "Comparativa: Los mejores sistemas de reservas para negocios en Argentina"
3. "Tendencias: Cómo reservan los argentinos en 2026 (encuesta)"
4. "Marketing digital para peluquerías: la guía completa"
5. "SEO local para negocios de servicios: cómo aparecer en Google Maps"
6. "Guía de Instagram para profesionales de salud"
7. "Cómo poner precio a tus servicios: guía para emprendedores"
8. "El futuro de las reservas: predicciones para 2027"

#### Guías descargables (lead magnets B2B)

1. **"Kit de transformación digital para peluquerías"** — PDF con checklist, templates de mensajes para clientes, guía de precios
2. **"Calculadora de turnos perdidos"** — Herramienta interactiva en la web que calcula cuánto dinero pierde el negocio por no tener reservas online
3. **"Template de servicios y precios"** — Planilla para que el dueño organice sus servicios antes de cargarlos al sistema
4. **"Guía de marketing local para canchas deportivas"** — Orientada a dueños de complejos

#### Contenido en redes sociales

**Instagram de RESERVA+ (@reservaplus):**
- **Formato principal:** Carruseles educativos (tips para negocios)
- **Formato secundario:** Reels mostrando "antes/después" de la digitalización
- **Formato terciario:** Stories con encuestas y engagement
- **Frecuencia:** 3-4 posts/semana + stories diarias

**Temas de carruseles:**
1. "5 errores que cometen las peluquerías al gestionar turnos"
2. "Así se ve tu negocio en RESERVA+ [screenshots]"
3. "Datos: el 73% de los clientes prefieren reservar online"
4. "Antes vs. después de tener reservas online"
5. "3 métricas que todo dueño de negocio debería trackear"

**LinkedIn (para profesionales de salud):**
- Artículos largos sobre gestión de consultorios
- Posts sobre productividad profesional
- Casos de éxito de profesionales usando la plataforma
- Frecuencia: 2 posts/semana

### 6.5 SEO técnico para el marketplace

#### Fundamentos

| Aspecto | Implementación |
|---|---|
| **Velocidad** | Core Web Vitals verdes. Next.js con SSR/SSG para páginas de negocio. Target: LCP <2.5s, FID <100ms, CLS <0.1 |
| **Mobile-first** | 80%+ del tráfico será mobile. Diseño mobile-first obligatorio |
| **Schema markup** | LocalBusiness, Product, Review, FAQPage, BreadcrumbList en cada página relevante |
| **Sitemap dinámico** | Generado automáticamente con cada nuevo negocio/servicio agregado |
| **URLs canónicas** | Evitar duplicados entre variantes de URL |
| **Hreflang** | Preparar para expansión multi-país (es-AR, es-MX, es-CO, etc.) |
| **Robots.txt** | Permitir indexación de todas las páginas públicas, bloquear panel admin |
| **Internal linking** | Cada página de negocio linkeada desde categoría, barrio, y servicios relacionados |

#### Rich snippets objetivo

Para cada negocio queremos que Google muestre:

```
Barbería Don Juan — Palermo — ★★★★☆ (4.3) — 47 reseñas
Corte desde $5.000 — Reservá online — Horarios: Lun-Sáb 9-20
```

Esto requiere:
- Schema LocalBusiness con aggregateRating
- Schema Product con offers (precio desde)
- Schema OpeningHoursSpecification
- Schema Review con los reviews individuales

### 6.6 Métricas de contenido y SEO

| Métrica | Mes 3 | Mes 6 | Mes 12 |
|---|---|---|---|
| Artículos publicados (acumulado) | 24 | 48 | 72+ |
| Tráfico orgánico mensual | 500 | 3,000 | 10,000+ |
| Keywords en top 10 | 20 | 80 | 300+ |
| Páginas de negocio indexadas | 25 | 80 | 300+ |
| Backlinks (domain referring) | 10 | 30 | 100+ |
| Leads B2B desde blog | 5/mes | 15/mes | 40/mes |
| Reservas desde tráfico orgánico | 20/mes | 150/mes | 500/mes |

---

## 7. Expansión Geográfica: Ciudad → País → LATAM

### 7.1 Filosofía de expansión

**No expandimos geográficamente hasta dominar localmente.** La historia de marketplaces en LATAM está llena de cadáveres de startups que intentaron estar en 5 países antes de ser relevantes en una ciudad.

Nuestro criterio es claro: **expandimos cuando tenemos product-market fit demostrado**, no cuando tenemos ansias de crecer.

### 7.2 Criterios para expansión

#### Criterio para expandir dentro de Buenos Aires (barrio → barrio)

| Requisito | Umbral |
|---|---|
| Negocios pagando en zona actual | ≥15 |
| Reservas/semana en zona actual | ≥300 |
| Churn mensual | <6% |
| % reservas via marketplace | ≥10% |
| Trial → Pago | ≥40% |
| Al menos 1 referido B2B espontáneo | Si |

Cuando se cumplen estos criterios, expandimos al barrio/zona adyacente. La expansión intra-ciudad es orgánica: los usuarios de una zona ya buscan en zonas cercanas, y los negocios de la zona nueva ven la actividad en la zona anterior.

#### Criterio para expandir a nueva ciudad

| Requisito | Umbral |
|---|---|
| Negocios pagando en Buenos Aires | ≥80 |
| MRR | ≥$1,500 USD |
| Churn mensual | <5% |
| % reservas via marketplace | ≥15% |
| Operación de BA estabilizada (no requiere dedicación 100%) | Si |
| Demanda inbound desde la nueva ciudad | Evidencia (consultas, registros) |
| LTV:CAC | ≥3:1 |

### 7.3 Roadmap de expansión geográfica

#### Fase 1: Densidad en zona de lanzamiento (Mes 1-4)

**Zona:** Palermo, Belgrano, Núñez, Recoleta (corredor norte CABA)

**Estrategia:**
- Outbound intensivo puerta a puerta
- Foco en las 3 categorías iniciales
- Cada negocio nuevo refuerza la densidad del marketplace en la zona
- El usuario de la zona ve 20-30 opciones, no 3 dispersas

**Mapa de expansión intra-zona:**

```
Fase 1a (Semana 1-4):  Palermo (Hollywood + Soho)
Fase 1b (Semana 3-6):  Belgrano (C + R)
Fase 1c (Semana 5-8):  Núñez + Colegiales
Fase 1d (Semana 7-10): Recoleta
```

**Meta:** 20+ negocios en un radio de 5km. Densidad suficiente para que cualquier usuario en la zona vea ≥10 opciones relevantes.

#### Fase 2: Expansión CABA (Mes 5-9)

**Zonas:** Caballito, Almagro, Villa Crespo, Villa Urquiza, Devoto

**Criterio de selección de zonas:**
1. Densidad de negocios de servicios
2. Perfil socioeconómico ABC1/C2/C3
3. Demanda orgánica detectada (usuarios de la zona registrados en el marketplace)
4. Cercanía a la zona actual (efecto derrame natural)

**Estrategia:**
- Outbound reducido (la marca ya tiene casos de éxito para mostrar)
- Mayor peso en referidos B2B ("tu colega en Palermo ya lo usa")
- SEO empezando a generar tráfico por zona
- Partnerships con cámaras de comercio locales

#### Fase 3: Gran Buenos Aires (Mes 9-14)

**Zonas prioritarias:** Zona Norte (Vicente López, San Isidro, Tigre), Zona Oeste (Ramos Mejía, Morón, Ituzaingó)

**Por qué Zona Norte primero:**
- Mayor poder adquisitivo
- Alta densidad de negocios de servicios premium
- Muchos usuarios que ya trabajan/circulan por CABA pueden conocer la plataforma
- Continuidad geográfica con Núñez/Belgrano

**Estrategia:**
- Mix de outbound + inbound
- Replicar el playbook de CABA con ajustes locales
- Contenido SEO: "[categoría] en [localidad]" pages
- Partnerships con centros comerciales y galerías

#### Fase 4: Otras ciudades de Argentina (Mes 12-18)

**Ciudades candidatas (orden de prioridad):**

| Ciudad | Población | Por qué |
|---|---|---|
| **Córdoba** | 1.5M | Segunda ciudad del país, ecosistema tech fuerte, alta adopción digital |
| **Rosario** | 1.2M | Tercera ciudad, cultura de deporte fuerte (especialmente pádel), clase media amplia |
| **Mendoza** | 1.0M | Turismo + economía estable, negocios de servicios turísticos |
| **Mar del Plata** | 650K | Estacionalidad fuerte (temporada de verano) pero base permanente interesante |
| **La Plata** | 800K | Cercanía a Buenos Aires, ciudad universitaria con alta densidad de profesionales |

**Estrategia de lanzamiento en nueva ciudad:**

1. **Pre-lanzamiento (4 semanas antes):**
   - Crear páginas de categoría para la ciudad en el marketplace
   - SEO: empezar a indexar "[categoría] en [ciudad]"
   - Identificar 30-40 negocios target (Google Maps + Instagram research)
   - Buscar un "embajador local": alguien de la ciudad que pueda hacer outbound presencial

2. **Lanzamiento (semana 1-4):**
   - El embajador local hace outbound intensivo: 20-25 contactos/semana
   - Offer especial de lanzamiento: trial extendido a 30 días para los primeros 20 negocios
   - PR local: nota en medios locales sobre "nueva plataforma de reservas llega a [ciudad]"
   - Instagram ads geotargetizados a dueños de negocios en la ciudad

3. **Consolidación (semana 5-12):**
   - Ajustar precio si el mercado local lo requiere (ciudades más chicas pueden necesitar precio menor)
   - Activar referidos B2B
   - Generar primeros casos de éxito locales
   - Meta: 10 negocios pagando en 3 meses

#### Fase 5: Expansión LATAM (Mes 18+)

Esto está lejos y depende de muchas variables, pero el framework está pensado desde el día uno.

**Países candidatos (orden de prioridad):**

| País | Por qué | Desafío |
|---|---|---|
| **México** | Mayor mercado hispanohablante, 130M hab., alta penetración mobile, cultura de servicios fuerte | Competencia más madura, regulación diferente |
| **Colombia** | Economía digital creciente, 51M hab., ecosistema startup activo (Bogotá, Medellín) | Fragmentación de pagos, seguridad/confianza |
| **Chile** | Mayor PIB per cápita de LATAM, alta adopción tech, mercado premium | Mercado pequeño (19M), competencia sofisticada |
| **Perú** | 33M hab., crecimiento digital acelerado post-COVID, poca competencia local | Informalidad alta, penetración de pagos digitales menor |
| **Uruguay** | Cercanía cultural con Argentina, alta digitalización | Mercado muy pequeño (3.5M), quizás no justifica esfuerzo dedicado |

**Ventajas estructurales para expansión LATAM:**

1. **Idioma compartido.** Todo el producto, contenido y soporte ya está en español.
2. **Arquitectura multi-tenant.** PostgreSQL multi-tenant desde el día uno, con soporte para múltiples currencies, timezones y configuraciones por país.
3. **Problemas universales.** La peluquería en Bogotá tiene exactamente el mismo problema de gestión de turnos que la de Palermo.
4. **SEO multi-país.** Las páginas de categoría por ciudad se replican fácilmente: `reservaplus.com/bogota/peluquerias`, `reservaplus.com/cdmx/canchas-de-padel`.
5. **Hreflang preparado.** La arquitectura de URLs y meta tags soporta `es-AR`, `es-MX`, `es-CO`, etc.

**Modelo de expansión LATAM:**

- **No abrimos oficina.** Remote-first. Contratamos un "city launcher" local (freelance o part-time) que hace outbound presencial.
- **Misma plataforma.** Un solo codebase, multi-tenant. Configuración por país (currency, timezone, regulaciones).
- **Pricing localizado.** Ajustamos precios según PPP (purchasing power parity) del país. Pro en México podría ser ~$250 MXN/mes, en Colombia ~$50.000 COP/mes.
- **Pagos locales.** Integración con pasarelas locales: Mercado Pago (ARG, MX, BR, CO, CL), Stripe (donde esté disponible), PayU (CO), Conekta (MX).

### 7.4 Preparación técnica para expansión

La arquitectura técnica debe soportar expansión desde el día uno. No queremos reescribir cuando toque escalar.

| Aspecto | Decisión de diseño |
|---|---|
| **Multi-tenancy** | PostgreSQL con schema compartido + tenant_id en cada tabla. Row-level security para aislamiento. |
| **Internacionalización** | i18n con Next.js built-in. Strings en archivos de traducción. Formatos de fecha/hora/moneda localizados. |
| **URLs** | `/{city}/{category}/{business}` con redirect inteligente por geolocalización. |
| **Timezone** | Cada negocio configura su timezone. Backend en UTC, frontend convierte. |
| **Moneda** | Multi-currency: precios de servicios en moneda local, suscripciones en moneda local. |
| **Regulaciones** | Framework extensible para términos y condiciones, protección de datos, facturación electrónica por país. |
| **CDN** | Cloudflare o similar con edge locations en LATAM para latencia baja. |
| **DB scaling** | Read replicas por región cuando el volumen lo justifique. |

### 7.5 Riesgos de la expansión y mitigación

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| **Expandir antes de tener PMF** | Alta (tentación) | Crítico | Criterios de expansión estrictos (ver sección 7.2). No expandir hasta cumplirlos. |
| **Perder foco en mercado core** | Media | Alto | Máximo 1 ciudad nueva por trimestre. El 70% del equipo siempre en el mercado principal. |
| **Competidores locales en nuevos mercados** | Media | Medio | Research competitivo antes de entrar. Si hay player dominante, evaluar si vale la pena. |
| **Regulaciones diferentes por país** | Media | Medio | Consultoría legal antes de lanzar en nuevo país. Framework regulatorio extensible. |
| **Costos de pagos locales** | Baja | Medio | Negociar fees con pasarelas. Mercado Pago cubre 6 países de LATAM. |
| **Calidad de soporte a distancia** | Media | Alto | Documentación exhaustiva. FAQ y chatbot. Embajador local para casos complejos. |

---

## 8. Resumen Ejecutivo y Próximos Pasos

### 8.1 Las 10 apuestas estratégicas de RESERVA+ v3

1. **Multi-vertical desde el día uno.** No somos un software de canchas. Somos la plataforma de reservas para cualquier negocio de servicios.
2. **Estética + Deportes + Salud como trípode inicial.** Tres industrias con problemas universales, alta frecuencia de reservas, y perfiles de usuario complementarios.
3. **SaaS subscription, no comisiones.** Revenue predecible, alineación de incentivos, menor fricción con negocios.
4. **El link directo como caballo de Troya.** Cada negocio distribuye RESERVA+ a sus propios clientes al compartir su link de reservas.
5. **Marketplace como red-effect defensible.** A medida que crece, la plataforma se vuelve más valiosa para cada participante. Winner-takes-most.
6. **Densidad antes que cobertura.** Mejor 30 negocios en Palermo que 30 negocios dispersos en 30 barrios.
7. **Outbound primero, inbound después.** Los primeros 50 negocios se consiguen caminando la calle. Los siguientes 500 llegan por SEO, referidos y flywheel.
8. **Trial generoso, conversión por valor demostrado.** 14 días gratis sin tarjeta de crédito. Que el negocio vea resultados antes de pagar.
9. **Preparados para LATAM desde la arquitectura.** Multi-tenant, multi-currency, i18n. No reescribimos cuando toque escalar.
10. **10 negocios pagando = validación mínima.** Antes de escalar, demostramos que 10 negocios en 3 categorías pagan y se quedan.

### 8.2 Cronograma de ejecución inmediato

| Semana | Hito clave | Entregable |
|---|---|---|
| **S1** | Producto MVP listo para onboarding | Panel B2B funcional + link de reservas + marketplace básico |
| **S1-S2** | Lista de 50 negocios target | Spreadsheet con nombre, categoría, contacto, scoring |
| **S2-S3** | Primeros 5 onboardings (trial) | 5 negocios configurados y funcionando |
| **S3-S4** | Primera reserva via marketplace | Al menos 1 reserva de un usuario que descubrió el negocio por marketplace |
| **S4-S6** | 15 negocios en trial, 3 categorías | Validación de que el producto funciona para múltiples verticales |
| **S6-S8** | Primeros pagos | Al menos 5 negocios convierten de trial a pago |
| **S8-S10** | Meta de validación | 10 negocios pagando en 3+ categorías |
| **S10-S12** | Análisis de PMF | Datos de churn, NPS, reservas/semana para decidir escalar o iterar |

### 8.3 Decisiones pendientes de tomar

| Decisión | Deadline | Opciones | Criterio de decisión |
|---|---|---|---|
| Precio exacto en ARS | Antes del primer pago | $12.000, $15.000, o $18.000/mes para Pro | A/B test o investigación de willingness-to-pay |
| Pasarela de pagos | Antes del primer pago | Mercado Pago vs. Stripe AR | Fees, experiencia de checkout, soporte de suscripciones recurrentes |
| Canal de recordatorios | Semana 2 | WhatsApp Business API vs. SMS vs. solo email | Costo por mensaje, tasa de apertura, complejidad técnica |
| Dominio final | Semana 1 | reservaplus.com, reservaplus.app, reservaplus.com.ar | Disponibilidad, SEO, memorabilidad |
| App nativa vs. PWA | Mes 3-4 | PWA primero → nativa después vs. nativa desde el inicio | Velocidad de desarrollo vs. experiencia de usuario |

### 8.4 Lo que NO hacemos (anti-roadmap)

Es tan importante definir lo que NO hacemos como lo que hacemos:

- **NO hacemos paid acquisition (ads) antes del mes 6.** Primero validamos con canales orgánicos.
- **NO expandimos geográficamente antes de tener 15+ negocios pagando en la zona de lanzamiento.**
- **NO agregamos categorías complejas (restaurantes, hoteles) en el MVP.** Foco en las 3 categorías que mapean bien a nuestro modelo.
- **NO construimos app nativa antes de validar con web/PWA.**
- **NO negociamos pricing custom antes de tener 50+ negocios.** Un solo plan para todos simplifica todo.
- **NO contratamos vendedores antes de tener el playbook de venta probado personalmente.** Los founders venden primero.
- **NO optimizamos conversión de trial antes de tener 30+ trials completados.** Necesitamos datos antes de optimizar.

---

*Documento viviente. Última actualización: Marzo 2026. Revisar y actualizar mensualmente.*
