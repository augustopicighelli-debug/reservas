# Politicas de Cancelacion, Reembolsos y Suscripciones - RESERVA+ v3

**Version:** 3.0
**Fecha de vigencia:** 30 de marzo de 2026
**Ultima actualizacion:** 30 de marzo de 2026
**Producto:** RESERVA+ - Plataforma SaaS B2B2C de Reservas
**Jurisdiccion aplicable:** Republica Argentina (con consideraciones para expansion regional)
**Clasificacion del documento:** Politica interna y contractual

---

## Indice General

1. [Introduccion y Alcance](#1-introduccion-y-alcance)
2. [Definiciones Clave](#2-definiciones-clave)
3. [Modelo de Negocio y Partes Involucradas](#3-modelo-de-negocio-y-partes-involucradas)
4. [Politica de Cancelacion de Reservas - Framework Configurable por Negocio](#4-politica-de-cancelacion-de-reservas---framework-configurable-por-negocio)
   - 4.1 [Principios Rectores](#41-principios-rectores)
   - 4.2 [Estados de una Reserva](#42-estados-de-una-reserva)
   - 4.3 [Ventanas de Cancelacion Configurables por Tenant](#43-ventanas-de-cancelacion-configurables-por-tenant)
   - 4.4 [Plantillas de Politica Predefinidas](#44-plantillas-de-politica-predefinidas)
   - 4.5 [Cancelacion Gratuita vs. con Penalidad](#45-cancelacion-gratuita-vs-con-penalidad)
   - 4.6 [Tratamiento de No-Shows](#46-tratamiento-de-no-shows)
   - 4.7 [Cancelacion por Parte del Negocio](#47-cancelacion-por-parte-del-negocio)
   - 4.8 [Cancelacion Automatica por la Plataforma](#48-cancelacion-automatica-por-la-plataforma)
   - 4.9 [Reprogramacion de Reservas](#49-reprogramacion-de-reservas)
   - 4.10 [Restricciones y Limites Anti-Abuso](#410-restricciones-y-limites-anti-abuso)
   - 4.11 [Comunicaciones y Notificaciones](#411-comunicaciones-y-notificaciones)
5. [Politica de Suscripcion de la Plataforma](#5-politica-de-suscripcion-de-la-plataforma)
   - 5.1 [Planes Disponibles](#51-planes-disponibles)
   - 5.2 [Periodo de Prueba (Trial)](#52-periodo-de-prueba-trial)
   - 5.3 [Ciclo de Facturacion](#53-ciclo-de-facturacion)
   - 5.4 [Cancelacion de Suscripcion](#54-cancelacion-de-suscripcion)
   - 5.5 [Downgrade entre Planes](#55-downgrade-entre-planes)
   - 5.6 [Upgrade entre Planes](#56-upgrade-entre-planes)
   - 5.7 [Retencion de Datos al Cancelar](#57-retencion-de-datos-al-cancelar)
   - 5.8 [Reactivacion de Cuenta](#58-reactivacion-de-cuenta)
   - 5.9 [Impago y Suspension](#59-impago-y-suspension)
6. [Framework para Pagos Online - Roadmap Post-MVP](#6-framework-para-pagos-online---roadmap-post-mvp)
   - 6.1 [Vision General](#61-vision-general)
   - 6.2 [Tasa de Servicio por Reserva](#62-tasa-de-servicio-por-reserva)
   - 6.3 [Politica de Reembolsos](#63-politica-de-reembolsos)
   - 6.4 [Disputas y Mediacion](#64-disputas-y-mediacion)
   - 6.5 [Integracion con Pasarelas de Pago](#65-integracion-con-pasarelas-de-pago)
   - 6.6 [Modelo de Revenue Share](#66-modelo-de-revenue-share)
7. [Aspectos Legales y Compliance](#7-aspectos-legales-y-compliance)
   - 7.1 [Proteccion de Datos Personales](#71-proteccion-de-datos-personales)
   - 7.2 [Derecho de Eliminacion de Datos del EndUser](#72-derecho-de-eliminacion-de-datos-del-enduser)
   - 7.3 [Terminos de Servicio B2B (Plataforma - Negocio)](#73-terminos-de-servicio-b2b-plataforma---negocio)
   - 7.4 [Terminos de Servicio B2C (Negocio - EndUser)](#74-terminos-de-servicio-b2c-negocio---enduser)
   - 7.5 [Responsabilidades y Limitaciones de la Plataforma](#75-responsabilidades-y-limitaciones-de-la-plataforma)
   - 7.6 [Legislacion Argentina Aplicable](#76-legislacion-argentina-aplicable)
   - 7.7 [Consideraciones para Expansion Regional](#77-consideraciones-para-expansion-regional)
8. [Implementacion Tecnica](#8-implementacion-tecnica)
   - 8.1 [Modelo de Datos de Politica de Cancelacion](#81-modelo-de-datos-de-politica-de-cancelacion)
   - 8.2 [API de Configuracion para Tenants](#82-api-de-configuracion-para-tenants)
   - 8.3 [Motor de Reglas de Cancelacion](#83-motor-de-reglas-de-cancelacion)
   - 8.4 [Auditoria y Logging](#84-auditoria-y-logging)
9. [Anexos](#9-anexos)
   - 9.1 [Glosario Extendido](#91-glosario-extendido)
   - 9.2 [Preguntas Frecuentes - Negocios](#92-preguntas-frecuentes---negocios)
   - 9.3 [Preguntas Frecuentes - EndUsers](#93-preguntas-frecuentes---endusers)
   - 9.4 [Historial de Versiones](#94-historial-de-versiones)

---

## 1. Introduccion y Alcance

### 1.1 Proposito del Documento

Este documento define las politicas de cancelacion, reembolsos y suscripciones de RESERVA+ v3, una plataforma SaaS B2B2C generalizada para la gestion de reservas. A diferencia de versiones anteriores orientadas a un modelo especifico de negocio, RESERVA+ v3 opera como una plataforma multi-tenant donde cada negocio (tenant) configura sus propias reglas de cancelacion dentro de un framework definido por la plataforma.

### 1.2 Cambios Fundamentales respecto a Versiones Anteriores

| Aspecto | Version Anterior | RESERVA+ v3 |
|---------|-----------------|-------------|
| Modelo de negocio | Marketplace vertical (salud/belleza) | Plataforma SaaS B2B2C generalizada |
| Pagos online | Integrados (sena + tarifa) | No incluidos en MVP (roadmap post-MVP) |
| Politica de cancelacion | Unica para toda la plataforma | Configurable por cada negocio (tenant) |
| Reservas grupales | Soportadas | No incluidas en MVP |
| Pagos divididos | Soportados | No incluidos en MVP |
| Monetizacion | Comision por reserva | Suscripcion mensual por plan (Starter/Pro/Business) |
| Jurisdiccion | Solo Argentina | Argentina con framework extensible |

### 1.3 Alcance

Este documento aplica a:

- **Negocios (Tenants):** Toda persona juridica o fisica que contrate una suscripcion de RESERVA+ para gestionar sus reservas.
- **EndUsers (Usuarios finales):** Toda persona que realice, modifique o cancele una reserva a traves de un negocio que opere sobre RESERVA+.
- **La Plataforma:** RESERVA+ como proveedor de tecnologia SaaS, operada por [Razon Social del Operador].

### 1.4 Principio Fundamental

RESERVA+ es un proveedor de infraestructura tecnologica. La relacion comercial primaria es entre el negocio y su cliente (EndUser). La plataforma provee el framework, las herramientas y las reglas minimas; el negocio configura su politica de cancelacion dentro de ese framework. En el MVP, al no existir pagos online, las cancelaciones y sus consecuencias se gestionan entre el negocio y el EndUser, con la plataforma actuando como facilitador y registrador de estados.

---

## 2. Definiciones Clave

| Termino | Definicion |
|---------|-----------|
| **Plataforma** | RESERVA+ v3, el sistema SaaS B2B2C de gestion de reservas, incluyendo backend, APIs, panel de administracion y aplicaciones de EndUser. |
| **Tenant** | Un negocio registrado en RESERVA+ que utiliza la plataforma para gestionar sus reservas. Cada tenant opera de forma aislada con sus propios datos, configuraciones y politicas. |
| **EndUser** | Usuario final que realiza reservas en uno o mas negocios que operan sobre RESERVA+. Un mismo EndUser puede tener reservas en multiples tenants. |
| **Reserva** | Unidad fundamental del sistema. Representa un compromiso de asistencia del EndUser a un servicio ofrecido por un tenant en una fecha y hora determinada. |
| **Estado de reserva** | Clasificacion del ciclo de vida de una reserva. Los estados validos en MVP son: `pendiente`, `confirmada`, `completada`, `cancelada`, `bloqueada`. |
| **Politica de cancelacion** | Conjunto de reglas configuradas por un tenant que determinan las condiciones, ventanas temporales y consecuencias de cancelar una reserva. |
| **Ventana de cancelacion** | Periodo de tiempo medido hacia atras desde la hora programada de la reserva, dentro del cual aplican diferentes reglas de cancelacion. |
| **No-show** | Evento en el cual el EndUser no se presenta a una reserva confirmada y no la cancelo previamente. El negocio registra la ausencia en la plataforma. |
| **Penalidad** | Consecuencia configurada por el tenant ante una cancelacion tardia o no-show. En MVP (sin pagos online), las penalidades son informativas y de reputacion. Con pagos online (post-MVP), podran ser monetarias. |
| **Suscripcion** | Contrato recurrente entre un tenant y RESERVA+ para el uso de la plataforma, facturado mensualmente segun el plan contratado. |
| **Plan** | Nivel de suscripcion que determina las funcionalidades, limites y precio mensual de la plataforma para un tenant. Planes: Starter, Pro, Business. |
| **Trial** | Periodo de prueba gratuito de 14 dias sin necesidad de tarjeta de credito, que permite al tenant evaluar la plataforma con funcionalidades completas del plan Pro. |
| **Bloqueo** | Estado especial de una reserva que indica que el slot esta reservado pero no disponible para EndUsers (uso interno del negocio: mantenimiento, descanso, etc.). |
| **Slot** | Unidad minima de disponibilidad temporal en la agenda de un recurso del tenant. |
| **Recurso** | Entidad del tenant sobre la cual se gestionan reservas: puede ser una persona (profesional), un espacio (cancha, sala), un equipo, etc. |
| **Webhook** | Mecanismo de notificacion en tiempo real mediante el cual la plataforma informa a sistemas externos sobre eventos relevantes (creacion, cancelacion, no-show de reservas). |

---

## 3. Modelo de Negocio y Partes Involucradas

### 3.1 Arquitectura de Relaciones

```
RESERVA+ (Plataforma SaaS)
    |
    |--- Relacion B2B ---> Tenant (Negocio)
    |                          |
    |                          |--- Relacion B2C ---> EndUser (Cliente del negocio)
    |
    |--- Facturacion de suscripcion al Tenant
    |--- NO interviene en pagos entre Tenant y EndUser (MVP)
```

### 3.2 Responsabilidades por Parte

| Parte | Responsabilidades |
|-------|------------------|
| **RESERVA+ (Plataforma)** | Proveer infraestructura tecnologica. Definir el framework minimo de politicas. Gestionar suscripciones y facturacion. Garantizar disponibilidad del servicio. Proteger datos personales. Proveer herramientas de configuracion al tenant. |
| **Tenant (Negocio)** | Configurar su politica de cancelacion dentro del framework. Gestionar su relacion con EndUsers. Confirmar asistencia y registrar no-shows. Cumplir con legislacion local de consumidor. Informar a sus clientes sobre sus politicas. Pagar su suscripcion. |
| **EndUser (Usuario Final)** | Respetar las politicas de cancelacion del negocio donde reserva. Cancelar dentro de los plazos establecidos si no puede asistir. Proporcionar datos veraces al registrarse. |

### 3.3 Flujo de Monetizacion MVP

En el MVP, RESERVA+ se monetiza exclusivamente a traves de suscripciones de los tenants. No existe cobro al EndUser ni intermediacion en pagos entre tenant y EndUser.

```
EndUser ---(reserva gratuita)--->  Tenant
                                      |
                                      |---(suscripcion mensual)---> RESERVA+
```

El pago por los servicios reservados (si aplica) se gestiona directamente entre el negocio y el EndUser, fuera de la plataforma. RESERVA+ no tiene visibilidad ni responsabilidad sobre estos pagos en el MVP.

---

## 4. Politica de Cancelacion de Reservas - Framework Configurable por Negocio

### 4.1 Principios Rectores

El sistema de cancelacion de RESERVA+ v3 se basa en cinco principios fundamentales:

**a) Autonomia del negocio:** Cada tenant conoce su industria, sus clientes y sus necesidades. La plataforma provee un framework flexible que le permite configurar las reglas que mejor se adapten a su operacion.

**b) Transparencia para el EndUser:** Antes de confirmar una reserva, el EndUser siempre debe ver claramente la politica de cancelacion del negocio. Antes de confirmar una cancelacion, debe ver claramente las consecuencias.

**c) Minimos razonables:** La plataforma define pisos minimos que ningun tenant puede perforar, protegiendo al EndUser de politicas abusivas. Un negocio puede ser mas flexible que el minimo, nunca mas restrictivo.

**d) Registro inmutable:** Toda cancelacion, su motivo, timestamp, actor que la inicio y consecuencias quedan registrados en el log de auditoria de la plataforma, protegiendo a ambas partes ante disputas.

**e) Gradualidad:** Las consecuencias de una cancelacion son proporcionales a la cercania con la hora de la reserva. Cancelar con anticipacion siempre es mejor que cancelar tarde, y cancelar tarde siempre es mejor que un no-show.

### 4.2 Estados de una Reserva

El ciclo de vida de una reserva en RESERVA+ v3 contempla los siguientes estados:

```
                            +---> completada
                            |
pendiente ---> confirmada --+---> cancelada
                            |
                            +---> bloqueada (solo uso interno del negocio)
```

| Estado | Descripcion | Quien lo activa | Cancelable |
|--------|------------|----------------|------------|
| `pendiente` | La reserva fue solicitada por el EndUser pero aun no fue confirmada por el negocio (si el negocio requiere confirmacion manual). | EndUser al crear la reserva | Si, sin restricciones |
| `confirmada` | La reserva esta confirmada y el slot esta asignado. Este es el estado desde el cual aplican las politicas de cancelacion. | Automaticamente (si autoconfirmacion) o manualmente por el negocio | Si, segun politica del negocio |
| `completada` | El EndUser asistio y el servicio se presto. Estado terminal. | El negocio al finalizar el servicio, o automaticamente tras un periodo post-reserva configurable | No |
| `cancelada` | La reserva fue cancelada. El slot se libera. Estado terminal. | EndUser, negocio, o plataforma (automatico) | No (ya esta cancelada) |
| `bloqueada` | El slot esta bloqueado para uso interno del negocio. No es una reserva de EndUser. | Negocio | Si, por el negocio |

**Transiciones validas:**

- `pendiente` -> `confirmada`: el negocio confirma (o autoconfirmacion).
- `pendiente` -> `cancelada`: el EndUser o el negocio cancela antes de confirmar.
- `confirmada` -> `completada`: el servicio se presto.
- `confirmada` -> `cancelada`: cancelacion segun politica.
- `confirmada` -> `bloqueada`: solo por el negocio, en circunstancias excepcionales.

**Transiciones NO validas:**

- `completada` -> cualquier otro estado.
- `cancelada` -> cualquier otro estado.
- `bloqueada` -> `completada` (un bloqueo no es un servicio prestado).

### 4.3 Ventanas de Cancelacion Configurables por Tenant

#### 4.3.1 Concepto de Ventana

Una ventana de cancelacion es un rango temporal medido hacia atras desde la hora de inicio de la reserva. Dentro de cada ventana, el tenant define que consecuencias aplican al EndUser que cancela.

```
Ejemplo con 3 ventanas:

Hora de reserva: 15:00 del martes

|---72h antes---|---24h antes---|---4h antes---|--reserva--|
|  Ventana 3    |  Ventana 2    |  Ventana 1   |           |
|  (libre)      |  (advertencia)|  (penalidad) |           |
```

#### 4.3.2 Parametros Configurables por Ventana

Cada ventana de cancelacion tiene los siguientes parametros:

| Parametro | Tipo | Descripcion | Ejemplo |
|-----------|------|-------------|---------|
| `nombre` | string | Nombre descriptivo de la ventana | "Cancelacion libre" |
| `horas_antes_inicio` | integer | Cantidad de horas antes de la reserva donde comienza esta ventana | 24 |
| `horas_antes_fin` | integer | Cantidad de horas antes de la reserva donde termina esta ventana (0 = hora de la reserva) | 4 |
| `tipo_consecuencia` | enum | Tipo de consecuencia: `ninguna`, `advertencia`, `marca_perfil`, `penalidad_monetaria` (post-MVP) | "advertencia" |
| `mensaje_enduser` | string | Mensaje que se muestra al EndUser al cancelar en esta ventana | "Podras cancelar sin costo." |
| `mensaje_negocio` | string | Mensaje que se muestra al negocio cuando un EndUser cancela en esta ventana | "El cliente cancelo dentro del plazo libre." |
| `requiere_motivo` | boolean | Si el EndUser debe proporcionar un motivo al cancelar | false |
| `cuenta_como_strike` | boolean | Si la cancelacion en esta ventana suma al contador de cancelaciones del EndUser | false |
| `porcentaje_reembolso` | integer (0-100) | Porcentaje de reembolso aplicable. Solo relevante cuando se integren pagos online (post-MVP). | 100 |

#### 4.3.3 Reglas de Configuracion

- **Minimo de ventanas:** Un tenant debe tener al menos 1 ventana configurada. Si no configura ninguna, se asigna automaticamente la plantilla "Flexible" (ver seccion 4.4).
- **Maximo de ventanas:** 5 ventanas por politica.
- **Sin huecos temporales:** Las ventanas deben cubrir de forma continua desde un punto configurable (minimo 1 hora antes) hasta la hora de la reserva. No puede haber "huecos" donde no se sepa que regla aplica.
- **Minimo de cancelacion libre:** Todo tenant debe ofrecer una ventana de cancelacion sin consecuencias de al menos 2 horas antes de la reserva. Este es un minimo impuesto por la plataforma para proteger al EndUser.
- **Coherencia descendente:** Las ventanas mas lejanas a la reserva deben tener consecuencias iguales o menores que las ventanas mas cercanas. No se puede penalizar mas por cancelar con anticipacion que por cancelar tarde.

#### 4.3.4 Calculo de la Ventana Aplicable

Cuando un EndUser solicita cancelar una reserva confirmada:

1. Se obtiene el timestamp actual del servidor (UTC).
2. Se convierte a la zona horaria del tenant.
3. Se calcula la diferencia en horas entre el timestamp actual y la hora de inicio de la reserva.
4. Se recorren las ventanas configuradas de mayor a menor `horas_antes_inicio`.
5. Se selecciona la primera ventana donde `horas_antes_inicio >= diferencia_horas >= horas_antes_fin`.
6. Si la diferencia es mayor que la ventana mas lejana, se aplica la politica de esa ventana (siempre la mas beneficiosa).
7. Si la diferencia es menor que la ventana mas cercana (cancelacion ultra-tardia), se aplica la politica de esa ventana mas cercana.

### 4.4 Plantillas de Politica Predefinidas

Para facilitar la configuracion, RESERVA+ ofrece tres plantillas predefinidas que el tenant puede adoptar tal cual o usar como punto de partida para personalizar.

#### 4.4.1 Plantilla "Flexible"

Orientada a negocios que priorizan la experiencia del cliente y prefieren minimizar la friccion de cancelacion. Ideal para negocios con alta demanda donde un slot cancelado se reasigna rapidamente.

| Ventana | Rango | Consecuencia | Requiere motivo | Cuenta como strike |
|---------|-------|-------------|-----------------|-------------------|
| Cancelacion libre | 4+ horas antes | Ninguna | No | No |
| Cancelacion con aviso | 2 a 4 horas antes | Advertencia informativa | Si | No |
| Cancelacion tardia | Menos de 2 horas antes | Marca en perfil del EndUser | Si | Si (leve) |

**Recomendada para:** Restaurantes con alta rotacion, espacios de coworking, clases grupales con lista de espera.

#### 4.4.2 Plantilla "Moderada"

Balance entre flexibilidad para el EndUser y proteccion del negocio. Es la plantilla que se asigna por defecto si el tenant no elige una.

| Ventana | Rango | Consecuencia | Requiere motivo | Cuenta como strike |
|---------|-------|-------------|-----------------|-------------------|
| Cancelacion libre | 24+ horas antes | Ninguna | No | No |
| Cancelacion con aviso | 12 a 24 horas antes | Advertencia informativa | No | No |
| Cancelacion moderada | 4 a 12 horas antes | Marca en perfil del EndUser | Si | Si (leve) |
| Cancelacion tardia | Menos de 4 horas antes | Marca severa en perfil | Si | Si (moderado) |

**Recomendada para:** Consultorios medicos, salones de belleza, estudios de fotografia, servicios profesionales por hora.

#### 4.4.3 Plantilla "Estricta"

Orientada a negocios donde una cancelacion tardia genera un impacto economico significativo porque el slot es dificil de reasignar.

| Ventana | Rango | Consecuencia | Requiere motivo | Cuenta como strike |
|---------|-------|-------------|-----------------|-------------------|
| Cancelacion libre | 48+ horas antes | Ninguna | No | No |
| Cancelacion con aviso | 24 a 48 horas antes | Advertencia informativa | Si | No |
| Cancelacion moderada | 12 a 24 horas antes | Marca en perfil del EndUser | Si | Si (leve) |
| Cancelacion severa | 4 a 12 horas antes | Marca severa en perfil | Si | Si (moderado) |
| Cancelacion tardia | Menos de 4 horas antes | Marca critica en perfil | Si | Si (severo) |

**Recomendada para:** Canchas deportivas (alquiler por hora), salas de eventos, servicios con preparacion previa significativa, alquileres de equipamiento.

#### 4.4.4 Comparativa Visual de Plantillas

```
Horas antes de la reserva:
72h          48h          24h          12h          4h           2h           0h
|------------|------------|------------|------------|------------|------------|
|                                                                            |
| FLEXIBLE:  |            |            |            | libre      |aviso|tard.|
|                                                                            |
| MODERADA:  |            | libre      | aviso      | moderada   | tardia    |
|                                                                            |
| ESTRICTA:  | libre      | aviso      | moderada   | severa     | tardia    |
```

### 4.5 Cancelacion Gratuita vs. con Penalidad

#### 4.5.1 Contexto MVP (Sin Pagos Online)

En el MVP de RESERVA+, donde no existen pagos online a traves de la plataforma, la distincion entre cancelacion "gratuita" y "con penalidad" se manifiesta unicamente a nivel informativo y de reputacion:

**Cancelacion gratuita (sin consecuencias):**
- El EndUser cancela dentro de la ventana libre.
- No se registra ningun impacto negativo en su perfil.
- El slot se libera inmediatamente.
- Se envia notificacion al negocio informando la cancelacion.

**Cancelacion con consecuencia (advertencia o marca):**
- El EndUser cancela fuera de la ventana libre.
- Se registra la cancelacion en su historial.
- Segun la severidad configurada, puede:
  - Recibir una advertencia informativa (sin impacto en perfil).
  - Recibir una marca leve en su perfil (visible para el negocio).
  - Recibir una marca severa o critica (visible para el negocio, puede afectar futuras reservas).
- El slot se libera inmediatamente.
- Se envia notificacion al negocio con detalle de la ventana en que se cancelo.

#### 4.5.2 Sistema de Reputacion del EndUser

La plataforma mantiene un perfil de confiabilidad del EndUser visible para los negocios donde reserva. Este perfil incluye:

| Metrica | Descripcion | Calculo |
|---------|------------|---------|
| Tasa de asistencia | Porcentaje de reservas confirmadas a las que el EndUser asistio | (completadas / confirmadas) * 100 |
| Tasa de cancelacion tardia | Porcentaje de cancelaciones fuera de ventana libre | (cancelaciones tardias / total cancelaciones) * 100 |
| No-shows | Cantidad de no-shows en los ultimos 90 dias | Contador simple |
| Nivel de confiabilidad | Clasificacion general: Excelente, Bueno, Regular, Bajo | Algoritmo ponderado |

Los negocios pueden configurar restricciones basadas en el nivel de confiabilidad del EndUser:

- **Ninguna restriccion:** Cualquier EndUser puede reservar (configuracion por defecto).
- **Requiere confirmacion manual:** EndUsers con nivel "Regular" o "Bajo" requieren que el negocio confirme manualmente su reserva.
- **Bloqueo automatico:** EndUsers con nivel "Bajo" no pueden reservar automaticamente (deben contactar al negocio).

#### 4.5.3 Visibilidad de la Politica

La politica de cancelacion del negocio DEBE ser visible para el EndUser en los siguientes momentos:

1. **En la pagina publica del negocio:** Resumen de la politica junto a la informacion del servicio.
2. **Durante el flujo de reserva:** Antes del paso final de confirmacion, se muestra la politica completa con todas las ventanas y consecuencias.
3. **En la confirmacion de reserva:** El email/notificacion de confirmacion incluye un resumen de la politica y un link a la politica completa.
4. **Al intentar cancelar:** Antes de confirmar la cancelacion, se muestra exactamente en que ventana cae y cuales son las consecuencias.

### 4.6 Tratamiento de No-Shows

#### 4.6.1 Definicion y Deteccion

Un no-show se produce cuando:

- La hora de la reserva llego y paso.
- El EndUser no se presento.
- El EndUser no cancelo previamente.
- El negocio registra la ausencia en la plataforma.

**Registro del no-show:** El negocio puede marcar una reserva como no-show desde el panel de administracion. Existe una ventana de 24 horas despues de la hora de la reserva para registrar el no-show. Pasadas las 24 horas, la reserva se marca automaticamente como `completada` (presuncion de asistencia).

#### 4.6.2 Consecuencias del No-Show

El no-show es la infraccion mas severa del sistema de reservas. Sus consecuencias son:

**Para el EndUser:**

| Consecuencia | Descripcion |
|-------------|------------|
| Marca critica en perfil | El no-show se registra como marca critica, con mayor peso que cualquier cancelacion tardia. |
| Strike severo | Se suma 1 strike severo al contador del EndUser. |
| Notificacion al EndUser | Se envia notificacion informando del no-show registrado y sus consecuencias. |
| Degradacion de nivel | El nivel de confiabilidad se recalcula inmediatamente. Un solo no-show puede degradar el nivel de "Excelente" a "Bueno" o de "Bueno" a "Regular". |

**Escala de strikes por no-show (en ventana de 90 dias):**

| No-shows en 90 dias | Consecuencia |
|---------------------|-------------|
| 1 | Marca en perfil + advertencia |
| 2 | Nivel de confiabilidad degradado a "Regular" como minimo |
| 3 | Nivel de confiabilidad degradado a "Bajo" + notificacion a negocios donde tiene reservas futuras |
| 4+ | Nivel de confiabilidad "Bajo" + restriccion de reservas en negocios que tengan configurada la restriccion por nivel |

#### 4.6.3 Disputa de No-Show

El EndUser puede disputar un no-show registrado por el negocio en los siguientes casos:

- **Llego pero el negocio estaba cerrado:** El EndUser puede registrar que se presento pero el negocio no opero.
- **Confundio la hora/fecha:** El EndUser puede aportar evidencia de que intento asistir en otro horario.
- **Causa de fuerza mayor documentable:** Emergencia medica, accidente, etc.

El proceso de disputa es:

1. El EndUser inicia una disputa desde la plataforma dentro de las 48 horas posteriores al no-show.
2. La plataforma notifica al negocio.
3. El negocio tiene 72 horas para responder con su version.
4. Si ambas partes no llegan a un acuerdo, la plataforma puede intervenir como mediador (disponible solo en plan Business).
5. La resolucion se registra en el historial de ambas partes.

#### 4.6.4 Proteccion ante No-Shows Sistematicos del Negocio

Si un negocio registra un porcentaje inusualmente alto de no-shows (mas del 30% de sus reservas en un periodo de 30 dias), la plataforma puede:

- Enviar una alerta al negocio sugiriendo revisar su politica de cancelacion.
- Solicitar al negocio que verifique la exactitud de los no-shows registrados.
- En casos extremos (sospecha de registro fraudulento de no-shows), iniciar una investigacion.

### 4.7 Cancelacion por Parte del Negocio

#### 4.7.1 Motivos Validos

El negocio puede cancelar una reserva confirmada en los siguientes casos:

| Motivo | Descripcion | Consecuencia para el negocio |
|--------|------------|----------------------------|
| **Cierre imprevisto** | El negocio no puede operar por motivos de fuerza mayor (corte de luz, emergencia, etc.) | Ninguna si se notifica con al menos 2 horas de anticipacion. |
| **Recurso no disponible** | El profesional/recurso asignado no esta disponible (enfermedad, accidente, etc.) | Ninguna si se ofrece reprogramacion al EndUser. |
| **Error de agenda** | Se confirmo una reserva en un slot que no estaba realmente disponible (doble reserva, configuracion erronea). | Se registra el error. Patrones recurrentes generan alertas al tenant admin. |
| **Mantenimiento programado** | El espacio o recurso requiere mantenimiento. | Ninguna si se cancela con 24+ horas de anticipacion. |
| **Comportamiento inaceptable del EndUser** | El EndUser tiene historial de conducta inapropiada en el negocio. | El negocio debe documentar el motivo. |

#### 4.7.2 Obligaciones del Negocio al Cancelar

Cuando un negocio cancela una reserva:

1. **Notificacion inmediata:** La plataforma envia automaticamente una notificacion al EndUser informando la cancelacion, el motivo y las alternativas.
2. **Oferta de reprogramacion:** El negocio DEBE ofrecer al EndUser la posibilidad de reprogramar a otro horario disponible sin costo adicional.
3. **Sin impacto en perfil del EndUser:** La cancelacion por parte del negocio NUNCA afecta el perfil de confiabilidad del EndUser.
4. **Registro del motivo:** El negocio debe seleccionar un motivo de la lista predefinida y opcionalmente agregar un comentario.

#### 4.7.3 Metricas de Cancelacion del Negocio

La plataforma registra y muestra al negocio sus metricas de cancelacion:

- Tasa de cancelacion por parte del negocio (ultimos 30/60/90 dias).
- Motivos mas frecuentes.
- Impacto en satisfaccion del EndUser (si el EndUser reprogramo o no volvio a reservar).

Estas metricas son visibles solo para el negocio en su panel de administracion. No se exponen publicamente a EndUsers en el MVP. En versiones futuras, podran influir en la visibilidad del negocio si se implementa un directorio publico.

### 4.8 Cancelacion Automatica por la Plataforma

La plataforma puede cancelar reservas automaticamente en los siguientes casos:

| Caso | Descripcion | Momento de cancelacion |
|------|------------|----------------------|
| **Reserva pendiente no confirmada** | Una reserva en estado `pendiente` que el negocio no confirmo dentro de su ventana de confirmacion configurada (default: 24 horas). | Al expirar la ventana de confirmacion. |
| **Suspension del tenant** | El tenant fue suspendido por impago u otra razon. Todas sus reservas futuras se cancelan. | Al momento de la suspension. |
| **Eliminacion de recurso** | El negocio elimino el recurso (profesional, sala, etc.) al que estaba asignada la reserva. | Al momento de la eliminacion del recurso. |
| **Eliminacion de servicio** | El negocio elimino el servicio que se habia reservado. | Al momento de la eliminacion del servicio. |

En todos los casos de cancelacion automatica:
- El EndUser recibe notificacion con el motivo.
- No se afecta el perfil del EndUser.
- Se registra en el log de auditoria con el tipo "cancelacion_automatica".

### 4.9 Reprogramacion de Reservas

#### 4.9.1 Definicion

La reprogramacion es el cambio de fecha y/o horario de una reserva existente, manteniendo el mismo negocio y servicio. NO es una cancelacion seguida de una nueva reserva; es una modificacion de la reserva existente.

#### 4.9.2 Configuracion por Tenant

El tenant puede configurar:

| Parametro | Tipo | Default | Descripcion |
|-----------|------|---------|-------------|
| `permite_reprogramacion` | boolean | true | Si el EndUser puede reprogramar reservas. |
| `max_reprogramaciones` | integer | 2 | Cantidad maxima de reprogramaciones permitidas por reserva. |
| `ventana_reprogramacion_horas` | integer | 4 | Cantidad minima de horas antes de la reserva para poder reprogramar. |
| `reprogramacion_misma_semana` | boolean | true | Si la reprogramacion debe ser dentro de la misma semana que la reserva original. |
| `reprogramacion_mismo_recurso` | boolean | false | Si la reprogramacion debe ser con el mismo recurso (profesional, sala, etc.). |

#### 4.9.3 Diferencias entre Reprogramacion y Cancelacion

| Aspecto | Reprogramacion | Cancelacion |
|---------|---------------|-------------|
| Estado de la reserva | Se mantiene como `confirmada` con nueva fecha/hora | Pasa a `cancelada` |
| Impacto en perfil | Ninguno (dentro de los limites de reprogramacion) | Segun ventana de cancelacion |
| Slot original | Se libera | Se libera |
| Nuevo slot | Se reserva automaticamente | EndUser debe crear nueva reserva |
| Limite | Configurable por tenant (default: 2 por reserva) | Sin limite |
| ID de reserva | Se mantiene el mismo | Se genera uno nuevo al crear nueva reserva |

### 4.10 Restricciones y Limites Anti-Abuso

#### 4.10.1 Limites para EndUsers

Para prevenir abusos, la plataforma implementa los siguientes limites globales:

| Limite | Valor | Descripcion |
|--------|-------|-------------|
| Reservas activas simultaneas (por tenant) | 5 | Un EndUser no puede tener mas de 5 reservas activas (pendiente + confirmada) en un mismo negocio. |
| Reservas activas simultaneas (global) | 20 | Un EndUser no puede tener mas de 20 reservas activas en total en toda la plataforma. |
| Cancelaciones en 24 horas | 10 | Un EndUser no puede cancelar mas de 10 reservas en un periodo de 24 horas (proteccion contra bots/abuso). |
| Creaciones en 1 hora | 15 | Un EndUser no puede crear mas de 15 reservas en una hora (rate limiting). |

Estos limites son globales de la plataforma y no son configurables por el tenant.

#### 4.10.2 Limites para Tenants

| Limite | Descripcion |
|--------|------------|
| Cancelacion masiva | Si un tenant cancela mas de 10 reservas en una hora, se envia una alerta al equipo de operaciones de RESERVA+ para verificar que no es un error. |
| No-show masivo | Si un tenant marca mas de 10 no-shows en un dia, se envia alerta para verificacion. |

### 4.11 Comunicaciones y Notificaciones

#### 4.11.1 Notificaciones al EndUser

| Evento | Canal | Contenido |
|--------|-------|-----------|
| Reserva creada (pendiente) | Email + Push | Detalle de la reserva + politica de cancelacion del negocio |
| Reserva confirmada | Email + Push | Confirmacion + resumen de politica + instrucciones de cancelacion/reprogramacion |
| Recordatorio pre-reserva | Push | Configurable por tenant (default: 24h y 2h antes) |
| Cancelacion exitosa (por EndUser) | Email + Push | Confirmacion de cancelacion + consecuencias aplicadas |
| Cancelacion por parte del negocio | Email + Push | Motivo + opciones de reprogramacion |
| Cancelacion automatica | Email + Push | Motivo + acciones sugeridas |
| No-show registrado | Email + Push | Informacion del no-show + instrucciones para disputar |
| Reprogramacion exitosa | Email + Push | Nueva fecha/hora + politica actualizada |

#### 4.11.2 Notificaciones al Negocio

| Evento | Canal | Contenido |
|--------|-------|-----------|
| Nueva reserva | Email + Push + Panel | Detalle de la reserva + perfil de confiabilidad del EndUser |
| Cancelacion por EndUser | Email + Push + Panel | Detalle de la cancelacion + ventana en que se cancelo |
| Reprogramacion por EndUser | Email + Push + Panel | Fecha/hora original y nueva |
| No-show disputa | Email + Panel | Detalle de la disputa + plazo para responder |
| Alerta de metricas | Email (semanal) | Resumen de cancelaciones, no-shows y tasa de asistencia |

#### 4.11.3 Webhooks para Integraciones

Los tenants con plan Pro o superior pueden configurar webhooks para recibir notificaciones en tiempo real sobre eventos de reserva. Los eventos disponibles son:

- `booking.created`
- `booking.confirmed`
- `booking.cancelled`
- `booking.completed`
- `booking.noshow`
- `booking.rescheduled`

Cada evento incluye el payload completo de la reserva, el actor que genero el evento y el timestamp.

---

## 5. Politica de Suscripcion de la Plataforma

### 5.1 Planes Disponibles

RESERVA+ ofrece tres planes de suscripcion diseñados para cubrir diferentes etapas y escalas de negocio:

#### 5.1.1 Plan Starter

| Caracteristica | Detalle |
|---------------|---------|
| **Precio** | A definir (placeholder) |
| **Recursos gestionables** | Hasta 3 recursos (profesionales, salas, etc.) |
| **Reservas mensuales** | Hasta 200 |
| **Usuarios staff** | 1 administrador + 2 staff |
| **Politicas de cancelacion** | Solo plantillas predefinidas (Flexible, Moderada, Estricta) |
| **Branding** | Branding de RESERVA+ visible en pagina publica |
| **Soporte** | Email (respuesta en 48h habiles) |
| **Integraciones** | Google Calendar sync |
| **Reportes** | Basicos (reservas por periodo, tasa de cancelacion) |
| **Webhooks** | No disponible |

#### 5.1.2 Plan Pro

| Caracteristica | Detalle |
|---------------|---------|
| **Precio** | A definir (placeholder) |
| **Recursos gestionables** | Hasta 15 recursos |
| **Reservas mensuales** | Hasta 1.500 |
| **Usuarios staff** | 1 administrador + 10 staff |
| **Politicas de cancelacion** | Plantillas + personalizacion completa de ventanas |
| **Branding** | Branding del negocio (logo, colores). "Powered by RESERVA+" en footer |
| **Soporte** | Email (respuesta en 24h habiles) + Chat en horario comercial |
| **Integraciones** | Google Calendar + Webhooks + API basica |
| **Reportes** | Avanzados (metricas de cancelacion, heatmaps de demanda, reputacion de EndUsers) |
| **Webhooks** | Disponible |

#### 5.1.3 Plan Business

| Caracteristica | Detalle |
|---------------|---------|
| **Precio** | A definir (placeholder) |
| **Recursos gestionables** | Ilimitados |
| **Reservas mensuales** | Ilimitadas |
| **Usuarios staff** | Ilimitados |
| **Politicas de cancelacion** | Personalizacion completa + politicas por servicio/recurso |
| **Branding** | White-label completo. Sin mencion a RESERVA+ |
| **Soporte** | Prioritario (respuesta en 4h habiles) + Account Manager dedicado |
| **Integraciones** | Todas + API completa + SSO |
| **Reportes** | Completos + exportacion + BI integrado |
| **Webhooks** | Disponible + mayor rate limit |
| **Extras** | Mediacion de disputas, SLA de disponibilidad garantizado, multisucursal |

#### 5.1.4 Comparativa Rapida

| Feature | Starter | Pro | Business |
|---------|---------|-----|----------|
| Recursos | 3 | 15 | Ilimitados |
| Reservas/mes | 200 | 1.500 | Ilimitadas |
| Politica custom | No | Si | Si + por servicio |
| Webhooks | No | Si | Si |
| White-label | No | Parcial | Completo |
| Soporte | Email 48h | Email 24h + Chat | 4h + Account Manager |
| Mediacion disputas | No | No | Si |

### 5.2 Periodo de Prueba (Trial)

#### 5.2.1 Condiciones del Trial

| Parametro | Valor |
|-----------|-------|
| Duracion | 14 dias corridos |
| Requiere tarjeta | No |
| Funcionalidades | Todas las del plan Pro |
| Limites | Los mismos que el plan Pro |
| Datos creados durante trial | Se conservan si el tenant contrata un plan |
| Comunicaciones durante trial | Emails informativos los dias 1, 7, 11 y 13 |
| Extension | Posible caso a caso, sujeto a aprobacion del equipo comercial |

#### 5.2.2 Fin del Trial

Al finalizar los 14 dias del trial:

1. **Si el tenant contrato un plan:** La transicion es automatica. No hay interrupcion de servicio. Los datos se mantienen intactos.
2. **Si el tenant NO contrato un plan:**
   - Dia 14: El panel de administracion muestra un banner permanente indicando que el trial finalizo.
   - Dia 15: Se restringe la creacion de nuevas reservas. Las reservas existentes se mantienen.
   - Dia 16: La pagina publica del negocio se desactiva. Las reservas futuras existentes se notifican al EndUser como "pendientes de confirmacion del negocio".
   - Dia 30: Si no se contrato un plan, las reservas futuras se cancelan automaticamente con notificacion a los EndUsers. Los datos del tenant se mantienen en almacenamiento frio.
   - Dia 90: Los datos se eliminan permanentemente (ver seccion 5.7).

#### 5.2.3 Restricciones del Trial

- Un negocio (identificado por CUIT/CUIL o email corporativo) solo puede tener un trial. No se permiten trials multiples para el mismo negocio.
- Si un negocio fue suspendido por impago previamente, no puede acceder a un nuevo trial.
- El trial no incluye acceso a la API ni a webhooks para prevenir uso abusivo.

### 5.3 Ciclo de Facturacion

#### 5.3.1 Facturacion Mensual

| Parametro | Valor |
|-----------|-------|
| Ciclo | Mensual, comenzando el dia de contratacion |
| Metodos de pago aceptados | Tarjeta de credito, tarjeta de debito, transferencia bancaria (CBU/CVU) |
| Moneda | Pesos argentinos (ARS) |
| Facturacion | Se emite factura electronica (tipo B o A segun corresponda) dentro de los 5 dias habiles posteriores al cobro |
| Reintento de cobro | En caso de fallo, se reintenta a las 24h, 48h y 72h. Tras 3 intentos fallidos, se inicia el proceso de suspension |

#### 5.3.2 Facturacion Anual (Descuento)

Los tenants que opten por facturacion anual reciben un descuento equivalente a 2 meses gratis (pagan 10 meses por 12 de servicio). El pago anual se realiza en un unico cobro al inicio del periodo.

#### 5.3.3 Cambio de Metodo de Pago

El tenant puede actualizar su metodo de pago en cualquier momento desde el panel de administracion, seccion "Facturacion". El cambio aplica al proximo ciclo de facturacion.

### 5.4 Cancelacion de Suscripcion

#### 5.4.1 Proceso de Cancelacion

La cancelacion de suscripcion es un derecho del tenant y puede ejercerse en cualquier momento:

1. El tenant administrador accede a "Configuracion > Suscripcion > Cancelar plan".
2. La plataforma muestra un resumen de:
   - Fecha hasta la que tiene servicio pagado.
   - Cantidad de reservas futuras que se veran afectadas.
   - Que pasa con sus datos (ver seccion 5.7).
   - Opciones alternativas (downgrade, pausa).
3. El tenant confirma la cancelacion.
4. Se envia email de confirmacion con recibo.

#### 5.4.2 Efecto de la Cancelacion

| Aspecto | Comportamiento |
|---------|---------------|
| Acceso al servicio | Se mantiene hasta el fin del periodo pagado. Si pago hasta el 15 de abril, tiene acceso completo hasta el 15 de abril. |
| Reservas existentes | Las reservas dentro del periodo pagado se mantienen y funcionan normalmente. |
| Reservas futuras (post-periodo) | Se cancelan automaticamente 3 dias antes del fin del periodo, con notificacion a los EndUsers afectados. |
| Pagina publica | Se desactiva al finalizar el periodo pagado. |
| Datos del tenant | Se retienen por 90 dias en almacenamiento frio (ver seccion 5.7). |
| Reembolso del periodo restante | No aplica para facturacion mensual. Para facturacion anual, ver seccion 5.4.3. |

#### 5.4.3 Reembolso en Suscripcion Anual

Si un tenant con suscripcion anual cancela antes de que termine su periodo:

| Momento de cancelacion | Reembolso |
|-----------------------|-----------|
| Primeros 30 dias | Reembolso del 100% del importe restante proporcional |
| 30 a 90 dias | Reembolso del 75% del importe restante proporcional |
| 90 a 180 dias | Reembolso del 50% del importe restante proporcional |
| Despues de 180 dias | Sin reembolso. Se mantiene el acceso hasta fin de periodo |

El reembolso se procesa dentro de los 15 dias habiles posteriores a la solicitud y se acredita en el mismo metodo de pago original.

#### 5.4.4 Cancelacion por Parte de la Plataforma

RESERVA+ se reserva el derecho de cancelar la suscripcion de un tenant en los siguientes casos:

- Violacion de los terminos de servicio.
- Uso fraudulento de la plataforma.
- Actividades ilegales realizadas a traves de la plataforma.
- Impago sostenido (ver seccion 5.9).

En caso de cancelacion por parte de la plataforma, se notifica al tenant con 15 dias de anticipacion (excepto en casos de fraude o actividad ilegal, donde la cancelacion puede ser inmediata) y se reembolsa proporcionalmente el periodo no utilizado.

### 5.5 Downgrade entre Planes

#### 5.5.1 Proceso

El tenant puede hacer downgrade a un plan inferior en cualquier momento:

1. El tenant accede a "Configuracion > Suscripcion > Cambiar plan".
2. Selecciona el plan inferior deseado.
3. La plataforma muestra un analisis de impacto:
   - Funcionalidades que perdera.
   - Si excede los limites del nuevo plan (recursos, reservas, staff).
   - Acciones requeridas antes de completar el downgrade (desactivar recursos excedentes, etc.).
4. El tenant resuelve los excesos si los hay.
5. Confirma el downgrade.
6. El downgrade aplica al inicio del proximo ciclo de facturacion.

#### 5.5.2 Manejo de Excesos al Hacer Downgrade

| Exceso | Accion requerida |
|--------|-----------------|
| Mas recursos que los permitidos en el nuevo plan | El tenant debe desactivar recursos hasta cumplir el limite. Los recursos desactivados no se eliminan, quedan en estado inactivo. |
| Mas usuarios staff que los permitidos | El tenant debe desactivar usuarios staff. Los usuarios desactivados pierden acceso pero no se eliminan sus datos. |
| Politicas de cancelacion personalizadas (downgrade a Starter) | Las politicas custom se convierten automaticamente a la plantilla predefinida mas similar. Se notifica al tenant del cambio. |
| Webhooks configurados (downgrade a Starter) | Los webhooks se desactivan. Se notifica al tenant. |

#### 5.5.3 Facturacion del Downgrade

El downgrade no genera reembolso por el periodo actual. El tenant mantiene las funcionalidades del plan superior hasta el fin del ciclo actual, y el nuevo precio aplica desde el siguiente ciclo.

### 5.6 Upgrade entre Planes

#### 5.6.1 Proceso

El upgrade es inmediato:

1. El tenant selecciona el plan superior.
2. Confirma el upgrade.
3. Se calcula el prorrateo: se cobra la diferencia proporcional al periodo restante del ciclo actual.
4. Las nuevas funcionalidades estan disponibles de forma inmediata.

#### 5.6.2 Facturacion del Upgrade

- **Cobro inmediato:** Se cobra la diferencia proporcional entre el plan actual y el nuevo, calculada sobre los dias restantes del ciclo.
- **Proximo ciclo:** Se cobra el precio completo del nuevo plan.
- **Ejemplo:** Si el tenant tiene plan Starter y hace upgrade a Pro a mitad de ciclo, se le cobra inmediatamente la diferencia proporcional por los 15 dias restantes. El proximo ciclo completo se cobra al precio de Pro.

### 5.7 Retencion de Datos al Cancelar

#### 5.7.1 Politica de Retencion

Cuando un tenant cancela su suscripcion o su trial expira sin contratacion, los datos siguen el siguiente ciclo:

| Fase | Periodo | Estado de los datos | Acceso |
|------|---------|-------------------|--------|
| Activo | Hasta fin del periodo pagado | Datos completamente accesibles | Total |
| Gracia | 7 dias posteriores al fin del periodo | Datos accesibles en modo solo lectura. No se pueden crear nuevas reservas. | Solo lectura |
| Almacenamiento frio | Dia 8 a dia 90 posteriores al fin del periodo | Datos almacenados pero no accesibles desde la interfaz. Se pueden recuperar si el tenant reactiva. | Ninguno (recuperable) |
| Eliminacion | Dia 91 en adelante | Los datos se eliminan permanentemente de todos los sistemas, incluyendo backups. | Irreversible |

#### 5.7.2 Que Datos se Retienen

| Tipo de dato | Almacenamiento frio | Eliminacion permanente |
|-------------|--------------------|-----------------------|
| Configuracion del negocio (nombre, direccion, servicios, recursos, horarios) | Si | Si |
| Historial de reservas | Si | Si |
| Datos de EndUsers del tenant | Si (anonimizados despues de 30 dias) | Si |
| Politicas de cancelacion configuradas | Si | Si |
| Metricas y reportes | Si | Si |
| Webhooks y configuraciones de integracion | No (se eliminan inmediatamente al cancelar) | N/A |
| Logs de auditoria | Se retienen por 1 ano independientemente de la cancelacion (requerimiento legal) | Despues de 1 ano |
| Datos de facturacion | Se retienen por 10 anos (requerimiento fiscal argentino) | Despues de 10 anos |

#### 5.7.3 Exportacion de Datos Antes de Cancelar

El tenant tiene derecho a exportar todos sus datos antes de que se inicie el proceso de eliminacion:

- **Formato:** CSV y JSON.
- **Contenido exportable:** Reservas, clientes (EndUsers), servicios, recursos, configuraciones, metricas.
- **Disponibilidad:** La exportacion esta disponible en todos los planes y durante todo el periodo de gracia.
- **Proceso:** Panel de administracion > Configuracion > Datos > Exportar. La exportacion se genera en segundo plano y se envia un link de descarga por email (link valido por 7 dias).

### 5.8 Reactivacion de Cuenta

Un tenant que cancelo su suscripcion puede reactivarla en los siguientes terminos:

| Periodo desde cancelacion | Proceso de reactivacion |
|--------------------------|------------------------|
| Dentro de los 7 dias de gracia | Reactivacion inmediata. Todos los datos intactos. Se cobra el nuevo ciclo completo. |
| Dia 8 a dia 90 (almacenamiento frio) | Reactivacion con restauracion de datos. Proceso toma hasta 24 horas. Se cobra el nuevo ciclo completo. |
| Despues del dia 90 | No se pueden recuperar datos. El tenant puede crear una cuenta nueva. |

### 5.9 Impago y Suspension

#### 5.9.1 Proceso de Impago

| Dia | Accion |
|-----|--------|
| Dia 0 | Fallo en el cobro del ciclo de suscripcion. Se reintenta automaticamente. |
| Dia 1 | Segundo intento de cobro. Email al tenant informando el fallo. |
| Dia 2 | Tercer intento de cobro. Email urgente al tenant. |
| Dia 3 | Se agotaron los reintentos. Email con advertencia de suspension en 7 dias. Banner visible en el panel de administracion. |
| Dia 10 | **Suspension parcial.** Se desactiva la creacion de nuevas reservas. Las reservas existentes se mantienen. La pagina publica muestra "No disponible temporalmente". Email de suspension parcial. |
| Dia 17 | **Suspension total.** Se desactiva todo acceso. Las reservas futuras se cancelan con notificacion a EndUsers. Email de suspension total con instrucciones para regularizar. |
| Dia 47 | Los datos pasan a almacenamiento frio. |
| Dia 107 | Los datos se eliminan permanentemente. |

#### 5.9.2 Regularizacion

El tenant puede regularizar su situacion en cualquier momento antes de la eliminacion de datos:

- **Durante suspension parcial (dia 3 a dia 10):** Actualizar metodo de pago y abonar el ciclo pendiente. Reactivacion inmediata.
- **Durante suspension total (dia 10 a dia 47):** Abonar el ciclo pendiente + el nuevo ciclo. Reactivacion en hasta 4 horas.
- **Durante almacenamiento frio (dia 47 a dia 107):** Abonar todos los ciclos pendientes. Restauracion de datos en hasta 24 horas.

---

## 6. Framework para Pagos Online - Roadmap Post-MVP

> **NOTA IMPORTANTE:** Esta seccion describe funcionalidades que NO estan disponibles en el MVP de RESERVA+ v3. Se incluyen como framework de referencia para cuando se integren pagos online en versiones futuras. Los valores, porcentajes y condiciones descritos son preliminares y pueden cambiar.

### 6.1 Vision General

La integracion de pagos online permitira a los tenants cobrar senas, pagos parciales o pagos completos al momento de la reserva, a traves de la plataforma. Esto habilita un modelo de cancelacion con consecuencias monetarias reales (reembolsos parciales o totales) y una nueva linea de revenue para RESERVA+ (tasa de servicio por transaccion).

#### 6.1.1 Modelo Propuesto

```
EndUser ---(pago online)--->  RESERVA+ (procesa) ---(liquidacion)--->  Tenant
                                    |
                                    +---(tasa de servicio)--->  RESERVA+
```

#### 6.1.2 Prerequisitos para Activacion

- El tenant debe tener una cuenta verificada en la pasarela de pagos integrada.
- El tenant debe configurar su politica de cancelacion con porcentajes de reembolso por ventana.
- El tenant debe aceptar los terminos de servicio de pagos online.
- El tenant debe estar en plan Pro o superior.

### 6.2 Tasa de Servicio por Reserva

#### 6.2.1 Estructura Propuesta

| Componente | Valor preliminar | Quien lo paga | Descripcion |
|-----------|-----------------|---------------|-------------|
| Tasa de servicio al EndUser | 3-5% del monto de la reserva | EndUser | Cubre costos de procesamiento de pago, mantenimiento de la plataforma y soporte. Se muestra al EndUser antes de confirmar el pago. |
| Comision al tenant | 1-2% del monto de la reserva | Tenant (descontado de la liquidacion) | Cubre costos de liquidacion y soporte financiero al tenant. |
| Comision de pasarela de pago | Variable segun pasarela | Absorbido por RESERVA+ | Costo del procesador de pagos (Mercado Pago, Stripe, etc.). |

#### 6.2.2 Transparencia de Costos

Al momento del pago, el EndUser vera un desglose claro:

```
Servicio: Corte de cabello en [Negocio]
Precio del servicio:       $5.000
Tasa de servicio RESERVA+: $  200  (4%)
------------------------------------
Total a pagar:             $5.200
```

El tenant vera en su panel:

```
Reserva #12345 - Corte de cabello
Monto cobrado al EndUser:  $5.200
Tasa de servicio (EndUser): -$  200
Comision RESERVA+:          -$   75  (1.5%)
------------------------------------
Liquidacion al negocio:    $4.925
```

### 6.3 Politica de Reembolsos

#### 6.3.1 Reembolsos por Cancelacion del EndUser

Cuando se integren pagos online, los porcentajes de reembolso configurados por el tenant en cada ventana de cancelacion se aplican directamente al monto pagado por el EndUser:

| Componente | Reembolso en ventana libre | Reembolso en ventana media | Reembolso en ventana tardia | No-show |
|-----------|--------------------------|---------------------------|---------------------------|---------|
| Monto del servicio (sena o total) | 100% | Configurable por tenant (50-100%) | Configurable por tenant (0-50%) | 0% |
| Tasa de servicio RESERVA+ | 100% | 50% | 0% | 0% |

**Minimos impuestos por la plataforma:**
- En la ventana de cancelacion libre, el reembolso del monto del servicio debe ser 100%.
- La tasa de servicio es reembolsable al 100% solo en la ventana libre.

#### 6.3.2 Reembolsos por Cancelacion del Negocio

Cuando el negocio cancela una reserva que el EndUser ya pago:

| Componente | Reembolso |
|-----------|-----------|
| Monto del servicio (sena o total) | 100% siempre |
| Tasa de servicio RESERVA+ | 100% siempre |

El negocio asume el costo de procesamiento de la devolucion.

#### 6.3.3 Tiempos de Procesamiento de Reembolsos

| Metodo de pago original | Tiempo estimado de reembolso |
|------------------------|----------------------------|
| Tarjeta de credito | 5 a 15 dias habiles (depende del banco emisor) |
| Tarjeta de debito | 5 a 10 dias habiles |
| Transferencia bancaria / CBU / CVU | 3 a 5 dias habiles |
| Billetera virtual (Mercado Pago) | 1 a 3 dias habiles |

#### 6.3.4 Reembolso como Credito en la Plataforma

Como alternativa al reembolso al metodo de pago original, el EndUser podra optar por recibir el reembolso como credito en su cuenta de RESERVA+, utilizable para futuras reservas en cualquier negocio de la plataforma. El credito no tiene vencimiento y no es canjeable por dinero.

### 6.4 Disputas y Mediacion

#### 6.4.1 Tipos de Disputa

| Tipo | Descripcion | Quien la inicia |
|------|------------|----------------|
| No-show disputado | El EndUser afirma que se presento pero el negocio registro no-show | EndUser |
| Servicio no prestado | El EndUser pago pero el servicio no fue lo acordado | EndUser |
| Cobro indebido | Se cobro un monto diferente al acordado | EndUser |
| Cancelacion injustificada | El negocio cancelo sin motivo valido y el EndUser exige compensacion | EndUser |
| Reembolso no recibido | Se aprobo un reembolso pero no se acredito | EndUser o Tenant |
| Chargeback | El EndUser inicio un contracargo en su banco/tarjeta | Automatico (procesado por pasarela) |

#### 6.4.2 Proceso de Resolucion

**Nivel 1 - Resolucion directa (48 horas):**
1. El EndUser inicia la disputa desde la plataforma.
2. El negocio es notificado y tiene 48 horas para responder.
3. Si el negocio acepta la disputa, se procesa el reembolso automaticamente.
4. Si el negocio rechaza la disputa, se escala a Nivel 2.

**Nivel 2 - Mediacion RESERVA+ (solo plan Business) (5 dias habiles):**
1. Un agente de RESERVA+ revisa la evidencia de ambas partes.
2. Solicita informacion adicional si es necesario.
3. Emite una resolucion vinculante para ambas partes.
4. Se procesan los reembolsos/cargos segun la resolucion.

**Nivel 3 - Defensa del consumidor / via judicial:**
Si alguna de las partes no esta conforme con la resolucion de Nivel 2, puede recurrir a los organismos de defensa del consumidor o a la via judicial correspondiente. RESERVA+ colaborara proporcionando toda la documentacion relevante segun requerimiento legal.

#### 6.4.3 Chargebacks

Los chargebacks (contracargos) se procesan segun las reglas de la pasarela de pagos integrada:

- RESERVA+ provee al negocio la documentacion necesaria para contestar el chargeback (confirmacion de reserva, registro de asistencia, politica de cancelacion aceptada por el EndUser).
- Si el chargeback se resuelve a favor del EndUser, el monto se descuenta de la proxima liquidacion del negocio.
- Si el chargeback se resuelve a favor del negocio, no hay impacto.
- RESERVA+ no asume responsabilidad por chargebacks; actua como facilitador de informacion.

### 6.5 Integracion con Pasarelas de Pago

#### 6.5.1 Pasarelas Previstas

| Pasarela | Mercado | Prioridad | Estado |
|----------|---------|-----------|--------|
| Mercado Pago | Argentina, LATAM | Alta | Roadmap Q3 |
| Stripe | Global | Media | Roadmap Q4 |

#### 6.5.2 Requisitos para el Tenant

- Cuenta verificada en la pasarela seleccionada.
- Documentacion fiscal al dia (CUIT/monotributo en Argentina).
- Aceptacion de terminos de servicio de pagos.

### 6.6 Modelo de Revenue Share

#### 6.6.1 Distribucion Propuesta por Transaccion

```
Pago del EndUser: $5.200 (servicio $5.000 + tasa $200)

Distribucion:
- Tenant:       $4.925  (94.7% del total)
- RESERVA+:     $   275  (5.3% del total) = tasa de servicio $200 + comision $75
- Pasarela:     absorbido por RESERVA+ del margen anterior
```

#### 6.6.2 Beneficios del Modelo Dual (Suscripcion + Transaccion)

El modelo de pagos online complementa la suscripcion, no la reemplaza:

- **Para tenants con bajo volumen:** La suscripcion es el costo principal; la comision por transaccion es marginal.
- **Para tenants con alto volumen:** La comision por transaccion puede ser significativa, pero se compensa con el valor de tener pagos integrados (menos no-shows, mejor flujo de caja).
- **Para RESERVA+:** Diversifica la fuente de ingresos y alinea incentivos (la plataforma gana mas cuando los negocios procesan mas reservas).

---

## 7. Aspectos Legales y Compliance

### 7.1 Proteccion de Datos Personales

#### 7.1.1 Marco Normativo

RESERVA+ opera bajo el siguiente marco normativo de proteccion de datos:

| Norma | Jurisdiccion | Aplicabilidad |
|-------|-------------|---------------|
| Ley 25.326 de Proteccion de Datos Personales | Argentina | Aplicable a todos los datos procesados en Argentina |
| Disposiciones de la AAIP (Agencia de Acceso a la Informacion Publica) | Argentina | Regulaciones complementarias sobre tratamiento de datos |
| RGPD / GDPR (como referencia de buenas practicas) | Union Europea | Adoptado como estandar de referencia aunque no sea obligatorio en Argentina, para facilitar expansion futura |

#### 7.1.2 Roles en el Procesamiento de Datos

| Rol | Entidad | Descripcion |
|-----|---------|-------------|
| **Responsable del tratamiento (Controller)** | El Tenant | El negocio decide que datos recopilar de sus EndUsers y con que proposito. |
| **Encargado del tratamiento (Processor)** | RESERVA+ | La plataforma procesa datos en nombre del tenant, segun sus instrucciones y dentro del marco del servicio contratado. |
| **Titular de los datos (Data Subject)** | El EndUser | La persona fisica cuyos datos personales se procesan. |

#### 7.1.3 Datos Personales Procesados

**Datos del EndUser procesados por la plataforma:**

| Dato | Finalidad | Base legal | Retencion |
|------|----------|-----------|-----------|
| Nombre y apellido | Identificacion en reservas | Ejecucion de contrato | Mientras la cuenta este activa + 90 dias |
| Email | Comunicaciones y notificaciones | Ejecucion de contrato + consentimiento para marketing | Mientras la cuenta este activa + 90 dias |
| Telefono | Notificaciones de reserva (SMS/WhatsApp) | Consentimiento explicito | Mientras la cuenta este activa + 90 dias |
| Historial de reservas | Funcionamiento del servicio, metricas de confiabilidad | Ejecucion de contrato + interes legitimo | Mientras la cuenta este activa + 1 ano |
| Datos de cancelacion | Perfil de confiabilidad | Interes legitimo del tenant | 90 dias (rolling window) |
| Direccion IP y datos de sesion | Seguridad y prevencion de fraude | Interes legitimo | 30 dias |
| Datos de pago (post-MVP) | Procesamiento de transacciones | Ejecucion de contrato | Segun requisitos de la pasarela y fiscales |

**Datos del Tenant:**

| Dato | Finalidad | Base legal | Retencion |
|------|----------|-----------|-----------|
| Razon social / Nombre comercial | Identificacion del negocio | Ejecucion de contrato | Mientras la suscripcion este activa + 10 anos (fiscal) |
| CUIT / CUIL | Facturacion | Obligacion legal | 10 anos |
| Datos de contacto del administrador | Comunicaciones operativas | Ejecucion de contrato | Mientras la suscripcion este activa + 90 dias |
| Datos bancarios / de pago | Cobro de suscripcion | Ejecucion de contrato | Mientras la suscripcion este activa |

#### 7.1.4 Medidas de Seguridad

RESERVA+ implementa las siguientes medidas tecnicas y organizativas:

- **Encriptacion en transito:** TLS 1.2+ para todas las comunicaciones.
- **Encriptacion en reposo:** AES-256 para bases de datos y backups.
- **Aislamiento de datos (multi-tenancy):** Cada tenant tiene datos logicamente aislados. Un tenant nunca puede acceder a datos de otro tenant.
- **Control de acceso basado en roles (RBAC):** Diferentes niveles de acceso para administradores, staff y EndUsers.
- **Logs de auditoria:** Registro inmutable de accesos y modificaciones a datos personales.
- **Backups encriptados:** Backups diarios con retencion de 30 dias, almacenados en ubicacion geografica separada.
- **Evaluacion de impacto (DPIA):** Realizada para el procesamiento de datos de EndUsers.
- **Plan de respuesta ante incidentes:** Procedimiento documentado para notificacion de brechas de seguridad dentro de las 72 horas.

#### 7.1.5 Transferencias Internacionales de Datos

En caso de utilizar servicios de infraestructura fuera de Argentina (AWS, GCP, etc.):

- Se utilizan clausulas contractuales tipo aprobadas por la AAIP.
- Se prioriza el almacenamiento en regiones de LATAM.
- Se documenta la evaluacion de impacto de la transferencia.

### 7.2 Derecho de Eliminacion de Datos del EndUser

#### 7.2.1 Alcance del Derecho

Todo EndUser tiene derecho a solicitar la eliminacion de sus datos personales de la plataforma, en cualquier momento, independientemente de si tiene reservas activas. Este derecho esta garantizado por la Ley 25.326 (art. 16) y es adoptado por RESERVA+ como principio fundamental.

#### 7.2.2 Proceso de Solicitud

1. **Solicitud:** El EndUser accede a "Mi cuenta > Privacidad > Eliminar mis datos" o envia un email a [privacidad@reservaplus.com].
2. **Verificacion de identidad:** La plataforma verifica la identidad del solicitante mediante un codigo enviado al email registrado.
3. **Informacion sobre impacto:** Antes de confirmar, se informa al EndUser:
   - Que reservas activas tiene y que se cancelaran.
   - Que su historial se eliminara permanentemente.
   - Que no podra recuperar la cuenta.
   - Que los negocios donde reservo seran notificados de la eliminacion (sin detalle de motivo).
4. **Confirmacion:** El EndUser confirma la solicitud.
5. **Periodo de enfriamiento:** 7 dias durante los cuales el EndUser puede revertir la solicitud.
6. **Ejecucion:** Tras los 7 dias, se inicia el proceso de eliminacion.

#### 7.2.3 Que se Elimina y Que se Retiene

| Dato | Accion | Motivo |
|------|--------|--------|
| Nombre, email, telefono | Eliminacion permanente | Dato personal directo |
| Historial de reservas | Anonimizacion (se reemplaza la identidad del EndUser por un hash irreversible) | El negocio necesita su historial de reservas para fines operativos y fiscales |
| Datos de cancelacion / no-show | Eliminacion permanente | Dato personal (perfil de comportamiento) |
| Datos de pago (post-MVP) | Eliminacion de la plataforma. Los registros en la pasarela se rigen por las politicas de la pasarela | Dato financiero sensible |
| Registros de auditoria | Anonimizacion | Requerimiento legal de integridad de logs |
| Datos en backups | Se marcan para eliminacion en la proxima rotacion de backups (maximo 30 dias) | Limitacion tecnica |

#### 7.2.4 Plazos

| Etapa | Plazo |
|-------|-------|
| Acuse de recibo de la solicitud | 48 horas habiles |
| Periodo de enfriamiento (reversible) | 7 dias corridos |
| Ejecucion de la eliminacion en produccion | 10 dias habiles desde fin del enfriamiento |
| Eliminacion en backups | Hasta 30 dias adicionales |
| Notificacion de completitud al EndUser | Dentro de las 48 horas posteriores a la eliminacion en produccion |

#### 7.2.5 Excepciones al Derecho de Eliminacion

La plataforma puede rechazar o posponer una solicitud de eliminacion en los siguientes casos:

- **Obligacion legal de retencion:** Datos necesarios para cumplir obligaciones fiscales o legales (ej: datos de facturacion por 10 anos).
- **Disputa activa:** Si hay una disputa abierta que requiere los datos del EndUser para su resolucion.
- **Prevencion de fraude:** Si hay una investigacion activa sobre el EndUser.

En estos casos, se notifica al EndUser el motivo del rechazo y el plazo estimado hasta que se pueda ejecutar la eliminacion.

### 7.3 Terminos de Servicio B2B (Plataforma - Negocio)

#### 7.3.1 Objeto del Contrato

RESERVA+ provee al Tenant una licencia de uso no exclusiva, no transferible, de la plataforma SaaS de gestion de reservas, segun el plan contratado y las condiciones establecidas en estos terminos.

#### 7.3.2 Obligaciones del Tenant

| Obligacion | Descripcion |
|-----------|------------|
| Uso licito | Utilizar la plataforma exclusivamente para la gestion de reservas de servicios legales. |
| Informacion veraz | Proporcionar datos comerciales y fiscales veraces y mantenerlos actualizados. |
| Proteccion de credenciales | Mantener seguras las credenciales de acceso a la plataforma. No compartir cuentas de staff. |
| Politica de cancelacion justa | Configurar politicas de cancelacion que respeten los minimos establecidos por la plataforma. |
| Informar a EndUsers | Informar a sus clientes sobre las politicas de cancelacion, proteccion de datos y terminos aplicables. |
| Cumplimiento legal | Cumplir con la legislacion local aplicable a su actividad (defensa del consumidor, habilitaciones, etc.). |
| Pago puntual | Abonar la suscripcion segun el plan contratado en los plazos establecidos. |
| Uso razonable | No abusar de los recursos de la plataforma (ej: no usar la API para scraping, no crear reservas ficticias). |

#### 7.3.3 Obligaciones de RESERVA+

| Obligacion | Descripcion |
|-----------|------------|
| Disponibilidad | Mantener una disponibilidad del servicio de al menos 99.5% mensual (excluye ventanas de mantenimiento programado). Para plan Business, SLA de 99.9%. |
| Seguridad | Implementar y mantener medidas de seguridad razonables para proteger los datos del tenant y sus EndUsers. |
| Soporte | Proveer soporte tecnico segun el nivel correspondiente al plan contratado. |
| Notificacion de cambios | Notificar cambios en terminos de servicio, precios o funcionalidades con al menos 30 dias de anticipacion. |
| Portabilidad de datos | Permitir al tenant exportar sus datos en formatos estandar en cualquier momento. |
| Notificacion de brechas | Notificar al tenant dentro de las 72 horas en caso de brecha de seguridad que afecte sus datos. |

#### 7.3.4 Propiedad Intelectual

- Los datos ingresados por el tenant (configuraciones, servicios, informacion de clientes) son propiedad del tenant.
- La plataforma RESERVA+ (codigo, diseño, marca, algoritmos) es propiedad de [Razon Social del Operador].
- RESERVA+ puede utilizar datos anonimizados y agregados para mejora del servicio, estadisticas e investigacion, sin identificar al tenant individual.

#### 7.3.5 Limitacion de Responsabilidad

- RESERVA+ no es parte en la relacion comercial entre el tenant y sus EndUsers.
- RESERVA+ no garantiza la asistencia de EndUsers a las reservas.
- RESERVA+ no es responsable de perdidas economicas derivadas de cancelaciones o no-shows.
- La responsabilidad maxima de RESERVA+ esta limitada al monto pagado por el tenant en los ultimos 12 meses de suscripcion.
- RESERVA+ no es responsable por danos indirectos, incidentales o consecuenciales.

#### 7.3.6 Resolucion del Contrato

El contrato de suscripcion puede resolverse por:

- **Voluntad del tenant:** Segun el proceso descrito en la seccion 5.4.
- **Incumplimiento del tenant:** Tras notificacion fehaciente con plazo de subsanacion de 15 dias.
- **Incumplimiento de RESERVA+:** El tenant puede resolver el contrato si la plataforma incumple de forma sostenida sus obligaciones (disponibilidad menor al SLA durante 3 meses consecutivos, etc.).
- **Cesacion de actividad:** Si RESERVA+ decide discontinuar el servicio, notificara a los tenants con 90 dias de anticipacion y asistira en la migracion de datos.

### 7.4 Terminos de Servicio B2C (Negocio - EndUser)

#### 7.4.1 Naturaleza de la Relacion

La relacion B2C es entre el Tenant y el EndUser. RESERVA+ actua como proveedor de tecnologia que facilita la reserva, pero no es parte en el contrato de prestacion de servicios entre el negocio y su cliente.

#### 7.4.2 Obligaciones Minimas del Tenant hacia el EndUser

La plataforma requiere que todo tenant cumpla con los siguientes minimos en su relacion con los EndUsers:

| Obligacion | Descripcion |
|-----------|------------|
| Transparencia de politicas | Mostrar la politica de cancelacion antes de la confirmacion de la reserva. |
| Respeto al derecho de cancelacion | Permitir la cancelacion segun las ventanas configuradas en la plataforma. No impedir cancelaciones fuera de la plataforma. |
| Proteccion de datos | Tratar los datos del EndUser conforme a la legislacion de proteccion de datos personales. |
| No discriminacion | No utilizar el sistema de reputacion de la plataforma para discriminar por razones ajenas al comportamiento de reservas. |
| Informacion clara | Proveer informacion clara sobre el servicio, duracion, precio (si aplica) y condiciones. |

#### 7.4.3 Derechos del EndUser en la Plataforma

| Derecho | Descripcion |
|---------|------------|
| Cancelar reservas | Segun la politica del negocio, accesible antes de confirmar. |
| Reprogramar reservas | Segun la configuracion del negocio (ver seccion 4.9). |
| Disputar no-shows | Iniciar una disputa si considera que un no-show fue registrado incorrectamente. |
| Acceder a sus datos | Consultar y exportar su informacion personal desde su perfil. |
| Eliminar sus datos | Solicitar la eliminacion de su cuenta y datos (ver seccion 7.2). |
| Conocer la politica | Ver la politica de cancelacion del negocio antes y despues de reservar. |
| No ser penalizado injustamente | Las penalidades deben ser proporcionales y estar claramente informadas. |

#### 7.4.4 Terminos de Uso para el EndUser

El EndUser, al crear una cuenta y realizar reservas a traves de la plataforma, acepta:

- Proporcionar datos veraces y mantenerlos actualizados.
- Respetar las politicas de cancelacion de los negocios donde reserva.
- No crear reservas que no planea honrar.
- No utilizar la plataforma para conductas ilegales, fraudulentas o abusivas.
- Aceptar que su historial de confiabilidad es compartido con los negocios donde reserva.
- Aceptar recibir comunicaciones transaccionales (confirmaciones, recordatorios, cancelaciones).

### 7.5 Responsabilidades y Limitaciones de la Plataforma

#### 7.5.1 Que ES RESERVA+

RESERVA+ es:

- Un proveedor de tecnologia SaaS para gestion de reservas.
- Un procesador de datos en nombre de los tenants.
- Un intermediario tecnologico que facilita la conexion entre negocios y sus clientes.

#### 7.5.2 Que NO ES RESERVA+

RESERVA+ no es:

- Un prestador de los servicios que los tenants ofrecen a los EndUsers.
- Una entidad financiera ni medio de pago (en el MVP).
- Un garante de la calidad de los servicios ofrecidos por los tenants.
- Un arbitro obligatorio en disputas entre tenants y EndUsers (excepto en plan Business, donde ofrece mediacion voluntaria).
- Un empleador de los profesionales/recursos que operan dentro de los tenants.

#### 7.5.3 Exclusion de Responsabilidad

RESERVA+ no sera responsable por:

- La calidad, idoneidad o legalidad de los servicios ofrecidos por los tenants.
- Danos derivados de la prestacion o no prestacion de servicios por parte de los tenants.
- Perdidas economicas del tenant por cancelaciones o no-shows de EndUsers.
- Contenido publicado por los tenants en sus paginas publicas.
- Interrupciones del servicio causadas por terceros (proveedores de infraestructura, ISPs, etc.).
- Danos derivados del uso indebido de credenciales por parte del tenant o sus empleados.

### 7.6 Legislacion Argentina Aplicable

#### 7.6.1 Normativa Relevante

| Norma | Aplicacion |
|-------|-----------|
| **Ley 24.240 de Defensa del Consumidor** | Proteccion de los derechos de los EndUsers en la relacion B2C con los tenants. RESERVA+ no es el proveedor del servicio, pero la plataforma debe facilitar el ejercicio de estos derechos. |
| **Ley 25.326 de Proteccion de Datos Personales** | Obligaciones de tratamiento de datos personales de EndUsers y tenants. |
| **Ley 26.361 (modificatoria de Ley 24.240)** | Extension de la proteccion al consumidor a relaciones de consumo no contractuales y al comercio electronico. |
| **Codigo Civil y Comercial de la Nacion (arts. 1092-1122)** | Contratos de consumo, clausulas abusivas, informacion y publicidad. |
| **Resolucion 424/2020 SCI** | Boton de arrepentimiento en comercio electronico. |
| **Ley 27.078 Argentina Digital** | Marco general de servicios TIC. |
| **Disposiciones AAIP** | Regulaciones especificas sobre proteccion de datos. |

#### 7.6.2 Boton de Arrepentimiento

Conforme a la Resolucion 424/2020, la plataforma incluye un mecanismo de arrepentimiento accesible para:

- **EndUsers:** Pueden cancelar una reserva realizada por medios electronicos dentro de los 10 dias corridos desde su creacion, sin necesidad de invocar la politica de cancelacion del negocio. Este derecho prevalece sobre la politica del tenant.
- **Tenants (suscripcion):** Pueden rescindir la suscripcion dentro de los 10 dias corridos desde la contratacion, con reembolso completo.

**Implementacion:** Enlace visible y de facil acceso en la interfaz del EndUser (header o footer de la pagina de reserva) y en el panel del tenant (seccion de suscripcion).

#### 7.6.3 Clausulas Abusivas

RESERVA+ no permite que los tenants configuren politicas que constituyan clausulas abusivas segun el art. 37 de la Ley 24.240:

- No se permiten politicas que eliminen completamente el derecho de cancelacion.
- No se permiten politicas que impongan penalidades desproporcionadas.
- No se permiten politicas que renuncien a derechos del consumidor.

La plataforma valida automaticamente las politicas configuradas contra estas restricciones y rechaza configuraciones que las violen.

### 7.7 Consideraciones para Expansion Regional

#### 7.7.1 Framework Multi-Jurisdiccional

RESERVA+ esta diseñado con un framework extensible para operar en multiples jurisdicciones:

| Aspecto | Implementacion |
|---------|---------------|
| Zona horaria | Configurable por tenant. Todos los calculos de ventanas de cancelacion usan la zona horaria del tenant. |
| Moneda | Configurable por tenant para facturacion de suscripcion. Pagos online (post-MVP) en moneda local del tenant. |
| Idioma | Multi-idioma (español como base, con soporte para ingles y portugues previsto). |
| Legislacion local | Parametros de compliance configurables por jurisdiccion (ej: plazo de arrepentimiento, requisitos de datos, etc.). |
| Datos personales | Almacenamiento en region configurada. Posibilidad de residencia de datos (data residency) por jurisdiccion. |

#### 7.7.2 Jurisdicciones Previstas

| Jurisdiccion | Normativa clave | Diferencias principales vs. Argentina |
|-------------|----------------|--------------------------------------|
| **Brasil** | LGPD, Codigo de Defesa do Consumidor | LGPD mas alineada con GDPR. Plazo de arrepentimiento de 7 dias. |
| **Mexico** | LFPDPPP, Ley Federal de Proteccion al Consumidor | Aviso de privacidad obligatorio. Derechos ARCO (acceso, rectificacion, cancelacion, oposicion). |
| **Chile** | Ley 19.628, Ley 19.496 | Nueva ley de proteccion de datos en proceso (alineada con GDPR). |
| **Colombia** | Ley 1581 de 2012, Ley 1480 de 2011 | Registro de base de datos ante SIC. Derecho de retracto de 5 dias. |

Para cada nueva jurisdiccion, se realizara una evaluacion de impacto legal y se configuraran los parametros de compliance correspondientes antes del lanzamiento.

---

## 8. Implementacion Tecnica

### 8.1 Modelo de Datos de Politica de Cancelacion

```json
{
  "cancellation_policy": {
    "id": "uuid",
    "tenant_id": "uuid",
    "name": "Politica personalizada de [Negocio]",
    "description": "Descripcion libre del negocio sobre su politica",
    "based_on_template": "moderate",
    "is_active": true,
    "created_at": "2026-03-30T10:00:00Z",
    "updated_at": "2026-03-30T10:00:00Z",
    "windows": [
      {
        "id": "uuid",
        "name": "Cancelacion libre",
        "hours_before_start": 9999,
        "hours_before_end": 24,
        "consequence_type": "none",
        "enduser_message": "Puedes cancelar sin ninguna consecuencia.",
        "business_message": "El cliente cancelo dentro del plazo libre.",
        "requires_reason": false,
        "counts_as_strike": false,
        "strike_severity": null,
        "refund_percentage": 100,
        "order": 1
      },
      {
        "id": "uuid",
        "name": "Cancelacion con aviso",
        "hours_before_start": 24,
        "hours_before_end": 4,
        "consequence_type": "warning",
        "enduser_message": "Puedes cancelar, pero se registrara una marca leve en tu perfil.",
        "business_message": "El cliente cancelo fuera del plazo libre.",
        "requires_reason": true,
        "counts_as_strike": true,
        "strike_severity": "light",
        "refund_percentage": 50,
        "order": 2
      },
      {
        "id": "uuid",
        "name": "Cancelacion tardia",
        "hours_before_start": 4,
        "hours_before_end": 0,
        "consequence_type": "profile_mark",
        "enduser_message": "La cancelacion se registrara como tardia en tu perfil.",
        "business_message": "El cliente cancelo con menos de 4 horas de anticipacion.",
        "requires_reason": true,
        "counts_as_strike": true,
        "strike_severity": "moderate",
        "refund_percentage": 0,
        "order": 3
      }
    ],
    "noshow_policy": {
      "consequence_type": "critical_mark",
      "strike_severity": "severe",
      "enduser_message": "Se registro tu ausencia. Esto impacta tu nivel de confiabilidad.",
      "business_registration_window_hours": 24,
      "auto_complete_if_not_marked": true,
      "refund_percentage": 0
    },
    "rescheduling": {
      "enabled": true,
      "max_reschedules_per_booking": 2,
      "min_hours_before": 4,
      "same_week_only": false,
      "same_resource_only": false
    },
    "confirmation": {
      "auto_confirm": true,
      "confirmation_window_hours": 24
    },
    "reminders": {
      "enabled": true,
      "reminder_hours_before": [24, 2]
    }
  }
}
```

### 8.2 API de Configuracion para Tenants

#### 8.2.1 Endpoints Principales

| Metodo | Endpoint | Descripcion | Plan minimo |
|--------|----------|-------------|-------------|
| GET | `/api/v1/tenants/{id}/cancellation-policy` | Obtener la politica de cancelacion activa del tenant | Starter |
| PUT | `/api/v1/tenants/{id}/cancellation-policy` | Actualizar la politica de cancelacion (solo plantillas para Starter) | Starter |
| GET | `/api/v1/cancellation-policy/templates` | Listar plantillas predefinidas | Starter |
| POST | `/api/v1/tenants/{id}/cancellation-policy/validate` | Validar una configuracion de politica sin guardarla | Pro |
| GET | `/api/v1/tenants/{id}/cancellation-policy/preview` | Previsualizar como se vera la politica para un EndUser | Starter |
| GET | `/api/v1/bookings/{id}/cancellation-info` | Obtener informacion de cancelacion para una reserva especifica (ventana actual, consecuencias) | Starter |
| POST | `/api/v1/bookings/{id}/cancel` | Cancelar una reserva (aplica la politica automaticamente) | Starter |
| POST | `/api/v1/bookings/{id}/reschedule` | Reprogramar una reserva | Starter |
| POST | `/api/v1/bookings/{id}/noshow` | Registrar no-show | Starter |
| POST | `/api/v1/bookings/{id}/dispute` | Iniciar disputa sobre un no-show | Starter |

#### 8.2.2 Validaciones del Motor de Politicas

Al guardar o actualizar una politica, la API valida:

1. **Cobertura temporal continua:** Las ventanas deben cubrir todo el rango desde `hours_before_start` de la primera ventana hasta `hours_before_end = 0` de la ultima, sin huecos.
2. **Minimo de cancelacion libre:** Al menos una ventana con `consequence_type: none` que cubra un rango de minimo 2 horas.
3. **Gradualidad de consecuencias:** Las ventanas mas cercanas a la hora de la reserva deben tener consecuencias iguales o mayores que las mas lejanas.
4. **Porcentajes de reembolso coherentes:** Los porcentajes deben ser decrecientes o iguales a medida que se acerca la hora de la reserva.
5. **Limites de reprogramacion razonables:** `max_reschedules_per_booking` entre 0 y 10. `min_hours_before` entre 1 y 168 (1 semana).

### 8.3 Motor de Reglas de Cancelacion

#### 8.3.1 Pseudocodigo del Motor

```
function processCancellation(booking, currentTime):
    // 1. Validar que la reserva es cancelable
    if booking.status not in ['pendiente', 'confirmada']:
        return error("La reserva no se puede cancelar en estado " + booking.status)

    // 2. Si esta pendiente, cancelacion libre siempre
    if booking.status == 'pendiente':
        booking.status = 'cancelada'
        booking.cancellation_reason = 'enduser_pending'
        booking.cancellation_consequence = 'none'
        notify(booking.enduser, 'cancellation_confirmed', consequence='none')
        notify(booking.tenant, 'booking_cancelled', window='pending')
        releaseSlot(booking.slot)
        return success

    // 3. Calcular diferencia horaria
    hoursUntilBooking = diffInHours(currentTime, booking.start_time)

    // 4. Obtener politica del tenant
    policy = getTenantPolicy(booking.tenant_id)

    // 5. Encontrar ventana aplicable
    applicableWindow = null
    for window in policy.windows sorted by hours_before_start DESC:
        if hoursUntilBooking >= window.hours_before_end:
            applicableWindow = window
            break

    // 6. Si no se encontro ventana (hora ya paso), usar la ultima
    if applicableWindow == null:
        applicableWindow = policy.windows.last()

    // 7. Aplicar consecuencias
    booking.status = 'cancelada'
    booking.cancellation_window = applicableWindow.name
    booking.cancellation_consequence = applicableWindow.consequence_type

    if applicableWindow.counts_as_strike:
        addStrike(booking.enduser, applicableWindow.strike_severity)

    // 8. Notificar
    notify(booking.enduser, 'cancellation_confirmed',
           consequence=applicableWindow.enduser_message)
    notify(booking.tenant, 'booking_cancelled',
           window=applicableWindow.name,
           detail=applicableWindow.business_message)

    // 9. Liberar slot
    releaseSlot(booking.slot)

    // 10. Registrar en auditoria
    auditLog('booking_cancelled', booking.id, actor='enduser',
             window=applicableWindow.name, hours_before=hoursUntilBooking)

    return success
```

#### 8.3.2 Manejo de Zonas Horarias

Todos los calculos de ventanas de cancelacion se realizan en la zona horaria del tenant:

1. El timestamp del servidor se obtiene en UTC.
2. Se convierte a la zona horaria configurada del tenant.
3. Se calcula la diferencia con la hora de inicio de la reserva (tambien en la zona horaria del tenant).
4. Se almacena en la base de datos tanto el timestamp UTC como el local del tenant.

Esto es critico para evitar errores en cambios de horario de verano/invierno.

### 8.4 Auditoria y Logging

#### 8.4.1 Eventos de Auditoria

Todo evento relevante se registra en el log de auditoria con la siguiente estructura:

```json
{
  "audit_event": {
    "id": "uuid",
    "timestamp_utc": "2026-03-30T15:00:00Z",
    "timestamp_local": "2026-03-30T12:00:00-03:00",
    "tenant_id": "uuid",
    "event_type": "booking.cancelled",
    "actor_type": "enduser",
    "actor_id": "uuid",
    "resource_type": "booking",
    "resource_id": "uuid",
    "details": {
      "previous_status": "confirmada",
      "new_status": "cancelada",
      "cancellation_window": "Cancelacion con aviso",
      "hours_before_booking": 18.5,
      "consequence_applied": "warning",
      "strike_added": true,
      "strike_severity": "light",
      "reason_provided": "No puedo asistir por motivos personales"
    },
    "ip_address": "hashed",
    "user_agent": "RESERVA+ App/3.0 (Android 14)"
  }
}
```

#### 8.4.2 Retencion de Logs de Auditoria

| Tipo de log | Retencion |
|------------|-----------|
| Cancelacion de reservas | 1 ano |
| No-shows | 1 ano |
| Disputas | 2 anos |
| Cambios de politica del tenant | Permanente (mientras la cuenta exista) |
| Cambios de suscripcion | 10 anos (fiscal) |
| Eliminacion de datos de EndUser | 5 anos (evidencia de cumplimiento) |
| Accesos de administrador | 1 ano |

#### 8.4.3 Acceso a Logs

| Actor | Acceso |
|-------|--------|
| Tenant admin | Logs de su propio tenant (reservas, cancelaciones, no-shows, cambios de configuracion) |
| EndUser | Historial de sus propias reservas y cancelaciones |
| RESERVA+ Ops | Todos los logs (para soporte y mediacion) |
| Auditores externos | Bajo requerimiento legal, con orden judicial o de autoridad competente |

---

## 9. Anexos

### 9.1 Glosario Extendido

| Termino | Definicion |
|---------|-----------|
| **API** | Application Programming Interface. Interfaz que permite a sistemas externos interactuar con RESERVA+ programaticamente. |
| **B2B** | Business to Business. Relacion comercial entre RESERVA+ y los tenants. |
| **B2C** | Business to Consumer. Relacion comercial entre el tenant y el EndUser. |
| **B2B2C** | Business to Business to Consumer. Modelo donde RESERVA+ (B1) provee tecnologia al tenant (B2) que atiende al consumidor final (C). |
| **CUIT** | Clave Unica de Identificacion Tributaria. Identificador fiscal de personas juridicas en Argentina. |
| **CUIL** | Clave Unica de Identificacion Laboral. Identificador fiscal de personas fisicas en Argentina. |
| **DPIA** | Data Protection Impact Assessment. Evaluacion de impacto en la proteccion de datos personales. |
| **GDPR/RGPD** | General Data Protection Regulation. Reglamento General de Proteccion de Datos de la Union Europea. |
| **Multi-tenant** | Arquitectura de software donde una unica instancia del sistema sirve a multiples clientes (tenants) con datos aislados. |
| **MVP** | Minimum Viable Product. Version minima funcional del producto. |
| **No-show** | Ausencia del EndUser a una reserva confirmada sin cancelacion previa. |
| **RBAC** | Role-Based Access Control. Control de acceso basado en roles. |
| **SaaS** | Software as a Service. Modelo de distribucion de software donde el proveedor aloja la aplicacion y el cliente accede via internet. |
| **SLA** | Service Level Agreement. Acuerdo de nivel de servicio. |
| **Slot** | Unidad minima de tiempo disponible para reservas en la agenda de un recurso. |
| **SSO** | Single Sign-On. Autenticacion unica que permite acceder a multiples sistemas con una sola credencial. |
| **Tenant** | Cliente de negocio que contrata la suscripcion de RESERVA+. |
| **Trial** | Periodo de prueba gratuito de 14 dias. |
| **UTC** | Coordinated Universal Time. Zona horaria de referencia universal. |
| **Webhook** | Mecanismo de notificacion push donde la plataforma envia informacion a un endpoint configurado por el tenant cuando ocurre un evento. |
| **White-label** | Producto ofrecido sin la marca del proveedor, permitiendo al cliente presentarlo como propio. |

### 9.2 Preguntas Frecuentes - Negocios

**P: Puedo tener una politica de cancelacion diferente para cada servicio que ofrezco?**
R: En los planes Starter y Pro, la politica de cancelacion es unica para todo el negocio. En el plan Business, es posible configurar politicas diferentes por servicio o por recurso.

**P: Que pasa si un cliente cancela y yo no tenia configurada una politica?**
R: Si no configuraste una politica, se aplica automaticamente la plantilla "Moderada" que es la politica por defecto de la plataforma.

**P: Puedo bloquear a un cliente que cancela mucho?**
R: Puedes configurar restricciones basadas en el nivel de confiabilidad del EndUser. Puedes requerir confirmacion manual para EndUsers con nivel "Regular" o "Bajo", o bloquear reservas automaticas para EndUsers con nivel "Bajo". No es posible bloquear a un EndUser especifico de forma directa en el MVP.

**P: Si cancelo una reserva por mi parte, me afecta de alguna manera?**
R: Las cancelaciones por parte del negocio se registran en tus metricas internas. En el MVP, estas metricas son visibles solo para vos. No afectan tu suscripcion ni tu visibilidad.

**P: Puedo cambiar mi politica de cancelacion en cualquier momento?**
R: Si, pero el cambio aplica solo a reservas nuevas. Las reservas existentes mantienen la politica que estaba vigente al momento de su creacion.

**P: Que pasa con las reservas de mis clientes si cancelo mi suscripcion?**
R: Las reservas dentro de tu periodo pagado se mantienen. Las reservas futuras (posteriores al fin de tu periodo) se cancelan automaticamente 3 dias antes del vencimiento, y tus clientes son notificados.

**P: Puedo exportar mis datos si decido irme de RESERVA+?**
R: Si, en cualquier momento podras exportar tus datos (reservas, clientes, configuraciones, metricas) en formato CSV y JSON desde el panel de administracion.

**P: Que pasa si no pago mi suscripcion a tiempo?**
R: Se reintenta el cobro automaticamente durante 3 dias. Si no se logra, tenes 7 dias adicionales antes de que se restrinja la creacion de nuevas reservas. El servicio se suspende completamente despues de 17 dias de impago. Tus datos se retienen por 90 dias adicionales.

### 9.3 Preguntas Frecuentes - EndUsers

**P: Puedo cancelar mi reserva en cualquier momento?**
R: Si, siempre podes cancelar. Sin embargo, dependiendo de la politica del negocio donde reservaste y de cuanto tiempo falta para tu turno, la cancelacion puede tener consecuencias en tu perfil de confiabilidad.

**P: Que es el perfil de confiabilidad?**
R: Es un indicador que los negocios pueden ver cuando reservas. Se basa en tu historial de asistencia, cancelaciones tardias y no-shows. Si siempre asistis o cancelas con tiempo, tu nivel sera "Excelente" y no tendras ninguna restriccion.

**P: Que pasa si el negocio cancela mi reserva?**
R: Recibiras una notificacion inmediata con el motivo y la posibilidad de reprogramar a otro horario. La cancelacion por parte del negocio nunca afecta tu perfil de confiabilidad.

**P: Puedo disputar un no-show que considero incorrecto?**
R: Si, tenes 48 horas desde que se registro el no-show para iniciar una disputa desde la plataforma. El negocio tiene 72 horas para responder.

**P: Como elimino mi cuenta y mis datos?**
R: Desde "Mi cuenta > Privacidad > Eliminar mis datos". Se verifica tu identidad, se te informa el impacto (reservas activas se cancelaran), y tras 7 dias de enfriamiento se ejecuta la eliminacion permanente.

**P: Puedo reservar en varios negocios al mismo tiempo?**
R: Si, podes tener reservas activas en multiples negocios. El limite es de 5 reservas activas por negocio y 20 en total en la plataforma.

**P: Si cambio de opinion despues de reservar, tengo algun plazo especial?**
R: Si, conforme a la legislacion argentina de comercio electronico, tenes derecho de arrepentimiento dentro de los 10 dias corridos posteriores a la reserva, independientemente de la politica del negocio.

**P: El negocio puede ver mi historial de reservas en OTROS negocios?**
R: No. El negocio solo puede ver tu nivel de confiabilidad general (Excelente, Bueno, Regular, Bajo) y tu historial de reservas dentro de su propio negocio. No tiene acceso a tus reservas en otros negocios.

### 9.4 Historial de Versiones

| Version | Fecha | Descripcion |
|---------|-------|-------------|
| 1.0 | 18/03/2026 | Version inicial. Politica de cancelacion unica con matriz de tiempo fija. Modelo de sena + tarifa de servicio. Integracion con Mercado Pago. |
| 2.0 | (no publicada) | Borrador intermedio con ajustes menores. No llego a produccion. |
| 3.0 | 30/03/2026 | Reescritura completa para RESERVA+ v3. Modelo SaaS B2B2C multi-tenant. Politicas de cancelacion configurables por negocio. Eliminacion de pagos online del MVP. Incorporacion de politica de suscripcion (Starter/Pro/Business). Framework para pagos online post-MVP. Compliance GDPR-like y legislacion argentina. Derechos de eliminacion de datos del EndUser. Terminos B2B y B2C. Implementacion tecnica del motor de reglas. |

---

*Este documento es propiedad de RESERVA+ y se actualiza periodicamente. La version vigente es siempre la publicada en la plataforma. Ante discrepancias entre este documento y los terminos aceptados electronicamente por las partes, prevalecen los terminos aceptados electronicamente.*

*Para consultas sobre este documento: [legal@reservaplus.com]*
*Para solicitudes de datos personales: [privacidad@reservaplus.com]*
*Para soporte tecnico: [soporte@reservaplus.com]*
