# Unit Economics y Modelo Financiero — RESERVA+ v3

**Versión:** 3.0
**Fecha:** Marzo 2026
**Modelo de negocio:** SaaS por suscripción (B2B) + marketplace gratuito (B2C)
**Moneda base:** USD (con referencias en ARS al tipo de cambio paralelo ~$1.400 ARS/USD)
**Mercado objetivo:** Negocios basados en reservas en Argentina (multi-industria)

---

## Tabla de Contenidos

1. [Modelo de Ingresos SaaS](#1-modelo-de-ingresos-saas)
2. [Unit Economics por Cliente](#2-unit-economics-por-cliente)
3. [Cohort Analysis Framework](#3-cohort-analysis-framework)
4. [Estructura de Costos](#4-estructura-de-costos)
5. [Breakeven Analysis](#5-breakeven-analysis)
6. [Escenarios de Crecimiento](#6-escenarios-de-crecimiento)
7. [Modelo Financiero Detallado](#7-modelo-financiero-detallado)
8. [Benchmarks SaaS B2B](#8-comparativa-con-benchmarks-saas-b2b)
9. [Impacto Futuro de la Tasa Transaccional](#9-impacto-futuro-de-la-tasa-transaccional)
10. [Análisis de Sensibilidad](#10-análisis-de-sensibilidad)

---

## Resumen Ejecutivo

RESERVA+ v3 abandona el modelo de fee transaccional por booking ($400 ARS) y adopta un modelo SaaS de suscripción mensual con tres planes escalonados. Este pivote resuelve tres problemas fundamentales del modelo anterior:

1. **Predictibilidad de ingresos:** MRR estable vs. revenue volátil atado al volumen de bookings
2. **Resistencia inflacionaria:** Precios en USD (o indexados) vs. fee fijo en ARS erosionado por inflación
3. **Escalabilidad multi-vertical:** Pricing desacoplado del valor de la reserva, aplicable a cualquier industria

El marketplace permanece gratuito para usuarios finales, generando un flywheel orgánico: los negocios comparten links directos, los usuarios descubren el marketplace, más negocios se suman al ver la demanda.

**Meta de validación MVP:** 10 negocios pagos en al menos 3 categorías distintas de industria.

---

## 1. Modelo de Ingresos SaaS

### 1.1 Estructura de Planes

| Característica | Starter (Free Trial) | Pro | Business |
|---|---|---|---|
| **Precio mensual** | $0 (14 días) | ~$15 USD/mes | ~$40 USD/mes |
| **Precio en ARS** (ref.) | $0 | ~$21.000/mes | ~$56.000/mes |
| **Precio anual** (20% desc.) | — | ~$144 USD/año | ~$384 USD/año |
| **Miembros del equipo** | 1 | Hasta 5 | Hasta 20 |
| **Sucursales** | 1 (implícita) | Hasta 3 | Ilimitadas |
| **Recursos/servicios** | Hasta 5 | Hasta 20 | Ilimitados |
| **CRM** | Básico | Básico | Completo + exportación |
| **Reportes** | Básicos | Avanzados | Avanzados + custom |
| **Soporte** | Comunidad | Email | Prioritario |
| **Marketplace** | Incluido | Incluido | Incluido |

### 1.2 Fuentes de Ingreso

| Fuente | Fase | Descripción | Contribución estimada (mes 12) |
|---|---|---|---|
| **Suscripciones SaaS** | MVP (ahora) | Planes Pro y Business mensuales/anuales | 100% del revenue |
| **Tasa transaccional** | Roadmap (post-MVP) | Fee por booking online procesado en la plataforma | 0% inicialmente |
| **Marketplace para usuarios** | Siempre | Acceso gratuito, genera flywheel | $0 (growth engine) |

### 1.3 Distribución Esperada de Planes

Basado en benchmarks de SaaS B2B verticales (Calendly, Acuity, SimplyBook) y considerando el mercado argentino:

| Plan | % de clientes pagos (mes 6) | % de clientes pagos (mes 12) | % de clientes pagos (mes 24) |
|---|---|---|---|
| Starter (trial/free) | N/A (no pagan) | N/A | N/A |
| Pro | 75% | 65% | 55% |
| Business | 25% | 35% | 45% |

**Supuesto clave:** A medida que los negocios crecen en la plataforma, migran de Pro a Business (expansion revenue). La distribución se invierte gradualmente hacia Business.

### 1.4 ARPU (Average Revenue Per User)

| Período | % Pro | % Business | ARPU mensual |
|---|---|---|---|
| Mes 1-6 | 75% | 25% | $15 × 0.75 + $40 × 0.25 = **$21.25 USD** |
| Mes 7-12 | 65% | 35% | $15 × 0.65 + $40 × 0.35 = **$23.75 USD** |
| Mes 13-24 | 55% | 45% | $15 × 0.55 + $40 × 0.45 = **$26.25 USD** |

### 1.5 Proyecciones MRR y ARR

**Supuestos base:** Ver Sección 6 (escenario base) para detalles de adquisición.

| Mes | Clientes pagos acumulados | ARPU | MRR (USD) | ARR (USD) |
|---|---|---|---|---|
| 1 | 2 | $21.25 | $42.50 | $510 |
| 2 | 4 | $21.25 | $85.00 | $1,020 |
| 3 | 6 | $21.25 | $127.50 | $1,530 |
| 4 | 8 | $21.25 | $170.00 | $2,040 |
| 5 | 9 | $21.25 | $191.25 | $2,295 |
| 6 | 10 | $21.25 | $212.50 | $2,550 |
| 7 | 12 | $23.75 | $285.00 | $3,420 |
| 8 | 15 | $23.75 | $356.25 | $4,275 |
| 9 | 18 | $23.75 | $427.50 | $5,130 |
| 10 | 22 | $23.75 | $522.50 | $6,270 |
| 11 | 26 | $23.75 | $617.50 | $7,410 |
| 12 | 30 | $23.75 | $712.50 | $8,550 |
| 18 | 55 | $26.25 | $1,443.75 | $17,325 |
| 24 | 90 | $26.25 | $2,362.50 | $28,350 |

> **Nota:** Estas proyecciones ya descuentan churn (ver Sección 3). Los números representan clientes pagos netos activos.

### 1.6 Revenue Anual vs. Billing Anual

Los planes anuales con 20% de descuento generan cash upfront a cambio de menor revenue total:

| Métrica | Billing mensual | Billing anual |
|---|---|---|
| Pro: Revenue 12 meses | $180 USD | $144 USD |
| Business: Revenue 12 meses | $480 USD | $384 USD |
| Descuento efectivo | 0% | 20% |
| Ventaja | Mayor revenue total | Cash flow adelantado, menor churn |

**Target:** 30% de clientes en plan anual para mes 12 (reduce churn y mejora cash flow).

---

## 2. Unit Economics por Cliente

### 2.1 Customer Acquisition Cost (CAC)

Para la fase MVP, la adquisición es predominantemente orgánica y de bajo costo:

| Canal de adquisición | Costo por lead | Tasa conversión | CAC efectivo | % del mix |
|---|---|---|---|---|
| **Outbound directo** (visitas, WhatsApp, cold calling) | $0 (tiempo del founder) | 15% | $0 directo | 50% |
| **Referidos de clientes** | $5 (incentivo/descuento) | 30% | $17 | 20% |
| **SEO + contenido orgánico** | $2 (costo de producción) | 5% | $40 | 15% |
| **Marketplace flywheel** (inbound) | $0 | 10% | $0 | 10% |
| **Redes sociales orgánicas** | $1 | 3% | $33 | 5% |
| **CAC blended promedio** | — | — | **$12 USD** | 100% |

**Nota importante:** El CAC de $0 en outbound directo refleja que en fase MVP el founder invierte su tiempo, no dinero. Si se imputara el costo de oportunidad del tiempo a $15/hora y cada venta requiere ~3 horas de gestión, el CAC real sería ~$45 USD. Usamos $12 como CAC cash (desembolsado).

**CAC fully loaded (incluyendo tiempo founder):**

| Concepto | Costo estimado |
|---|---|
| Tiempo promedio de venta por cliente (3 hs × $15/hr) | $45 |
| Marketing directo (materiales, descuentos) | $5 |
| Herramientas de prospección | $2 |
| **CAC fully loaded** | **$52 USD** |

### 2.2 Lifetime Value (LTV)

| Variable | Plan Pro | Plan Business | Blended |
|---|---|---|---|
| ARPU mensual | $15 | $40 | $23.75 (mes 7-12) |
| Gross margin | 85% | 85% | 85% |
| Churn mensual | 5% | 3% | 4.3% |
| Lifetime (1/churn) | 20 meses | 33 meses | 23 meses |
| **LTV** | **$255** | **$1,122** | **$464** |

**Fórmula LTV:**
```
LTV = ARPU × Gross Margin × (1 / Monthly Churn Rate)
```

- Pro: $15 × 0.85 × (1/0.05) = $255 USD
- Business: $40 × 0.85 × (1/0.03) = $1,122 USD
- Blended: $23.75 × 0.85 × (1/0.043) = $469 USD ≈ **$464 USD** (ajustado)

### 2.3 Ratios Clave

| Métrica | Valor (CAC cash) | Valor (CAC fully loaded) | Benchmark SaaS B2B |
|---|---|---|---|
| **LTV/CAC** | $464 / $12 = **38.7x** | $464 / $52 = **8.9x** | >3x saludable |
| **Payback period** | 0.5 meses | 2.6 meses | <12 meses ideal |
| **LTV/CAC Pro** | $255 / $12 = **21.3x** | $255 / $52 = **4.9x** | — |
| **LTV/CAC Business** | $1,122 / $12 = **93.5x** | $1,122 / $52 = **21.6x** | — |

> **Interpretación:** Incluso con CAC fully loaded, los ratios son muy saludables. Esto es esperable en etapa pre-scale donde la adquisición es manual. A medida que se incorporen canales pagos (Google Ads, Meta), el CAC subirá y los ratios se normalizarán. El target a escala es mantener LTV/CAC > 5x.

### 2.4 Payback Period Detallado

| Plan | CAC fully loaded | Gross Profit mensual | Payback (meses) |
|---|---|---|---|
| Pro | $52 | $12.75 ($15 × 0.85) | **4.1 meses** |
| Business | $52 | $34.00 ($40 × 0.85) | **1.5 meses** |
| Blended | $52 | $20.19 ($23.75 × 0.85) | **2.6 meses** |

### 2.5 Valor del Trial Gratuito

El trial de 14 días del plan Starter tiene costos marginales:

| Concepto | Costo por trial user (14 días) |
|---|---|
| Infra (Railway compute + DB) | $0.15 |
| Email transaccional (Resend) | $0.02 |
| Storage (R2) | $0.01 |
| **Total costo por trial** | **$0.18 USD** |

Con una conversión esperada de trial a pago del 15-25%, el costo por conversión vía trial es de $0.72 - $1.20 USD, lo cual es extremadamente eficiente.

---

## 3. Cohort Analysis Framework

### 3.1 Definiciones

| Término | Definición |
|---|---|
| **Cohort** | Grupo de clientes que iniciaron su suscripción paga en el mismo mes |
| **Churn** | Cliente que cancela o no renueva su suscripción |
| **Logo churn** | % de clientes que se van (cantidad) |
| **Revenue churn** | % de MRR perdido por cancelaciones |
| **Net revenue retention (NRR)** | (MRR inicio + expansión - contracción - churn) / MRR inicio |
| **Expansion revenue** | Incremento de MRR por upgrades (Pro → Business) o add-ons |

### 3.2 Modelo de Churn por Plan

| Métrica | Starter → Pago | Pro | Business |
|---|---|---|---|
| **Churn mes 1** (post-trial) | 75-85% no convierten | 8% | 4% |
| **Churn mes 2-3** | N/A | 6% | 3% |
| **Churn mes 4-6** | N/A | 5% | 3% |
| **Churn mes 7-12** | N/A | 4% | 2.5% |
| **Churn mes 13+** | N/A | 3% | 2% |
| **Churn promedio estabilizado** | N/A | ~5% | ~3% |

**Patrón esperado:** El churn es más alto en los primeros meses ("early churn") y se estabiliza a medida que los clientes integran la plataforma en su operación diaria. Los clientes que sobreviven el mes 3 tienen una retención significativamente mayor.

### 3.3 Expansion Revenue por Upgrades

La principal fuente de expansion revenue es la migración de Pro a Business:

| Período | % de clientes Pro que upgradan a Business (mensual) | Impacto en ARPU |
|---|---|---|
| Mes 1-3 | 1% | Mínimo |
| Mes 4-6 | 2% | +$0.50/mes en ARPU blended |
| Mes 7-12 | 3% | +$0.75/mes en ARPU blended |
| Mes 13-24 | 4% | +$1.00/mes en ARPU blended |

**Triggers de upgrade más comunes:**
- Necesidad de más de 5 miembros del equipo
- Apertura de más de 3 sucursales
- Necesidad de más de 20 recursos activos
- Requerimiento de CRM completo con exportación
- Necesidad de soporte prioritario

### 3.4 Net Revenue Retention (NRR)

| Componente | Mes 6 | Mes 12 | Mes 24 |
|---|---|---|---|
| MRR inicio del período | 100% | 100% | 100% |
| Expansion (upgrades) | +3% | +5% | +7% |
| Contracción (downgrades) | -1% | -1% | -1% |
| Churn (cancelaciones) | -5% | -4% | -3% |
| **NRR** | **97%** | **100%** | **103%** |

> **Nota:** Un NRR ≥ 100% significa que los clientes existentes generan más revenue cada mes incluso sin adquirir nuevos. Es el indicador más importante de product-market fit en SaaS. El target es alcanzar NRR > 100% antes del mes 18.

### 3.5 Tabla de Retención por Cohort (Modelo)

**Cohort de 10 clientes (ejemplo):**

| Mes | Clientes activos | Churn del mes | Revenue (ARPU $21.25) | Revenue retenido |
|---|---|---|---|---|
| 0 (inicio) | 10 | — | $212.50 | 100% |
| 1 | 9 | 1 (10%) | $191.25 | 90% |
| 2 | 9 | 0 | $191.25 | 90% |
| 3 | 8 | 1 (11%) | $170.00 | 80% |
| 4 | 8 | 0 | $170.00 | 80% |
| 5 | 8 | 0 | $170.00 | 80% |
| 6 | 7 | 1 (12%) | $166.25* | 78%* |
| 9 | 7 | 0 | $166.25 | 78% |
| 12 | 6 | 1 | $154.50* | 73%* |

*Valores ajustados por upgrades de Pro a Business dentro del cohort.

### 3.6 Framework de Medición

**Métricas a trackear por cohort desde el día 1:**

| Métrica | Frecuencia | Herramienta |
|---|---|---|
| Trial → Paid conversion rate | Semanal | Analytics interno |
| Logo churn por plan | Mensual | Billing system |
| Revenue churn (gross y net) | Mensual | Billing system |
| NRR | Mensual | Cálculo sobre MRR |
| Upgrade rate (Pro → Business) | Mensual | Billing system |
| Feature adoption por plan | Semanal | Product analytics |
| NPS por cohort | Trimestral | Encuestas |
| Time to value (primera reserva creada) | Continuo | Event tracking |

---

## 4. Estructura de Costos

### 4.1 Costos de Infraestructura (Variable)

**Stack técnico elegido por costo-eficiencia para early stage:**

| Servicio | Proveedor | Tier / Plan | Costo mensual (USD) | Notas |
|---|---|---|---|---|
| **Backend hosting** | Railway | Pro ($5 base + uso) | $8-15 | API server, workers |
| **Base de datos** | Railway (PostgreSQL) | Incluido en compute | $5-10 | Hasta 8 GB en starter |
| **Alternativa hosting** | Fly.io | Pay-as-you-go | $5-12 | Si se migra de Railway |
| **Email transaccional** | Resend | Free (100/día) → Pro | $0-20 | Confirmaciones, reminders |
| **Object storage** | Cloudflare R2 | Free tier (10 GB) | $0-5 | Imágenes de negocios |
| **CDN** | Cloudflare | Free | $0 | Frontend assets |
| **DNS + SSL** | Cloudflare | Free | $0 | — |
| **Dominio** | Namecheap / similar | — | $1 | .com o .app |
| **Monitoring** | Sentry (free tier) | Free | $0 | Error tracking |
| **Analytics** | Plausible / PostHog | Free tier | $0 | Product analytics |

**Costo infra mensual por fase:**

| Fase | Clientes | Costo infra/mes | Costo por cliente |
|---|---|---|---|
| Pre-MVP (0-5 clientes) | 0-5 | $15-25 | $3-5 |
| MVP validado (5-20 clientes) | 5-20 | $25-45 | $2.25-5 |
| Early growth (20-50 clientes) | 20-50 | $45-80 | $1.60-2.25 |
| Growth (50-100 clientes) | 50-100 | $80-150 | $1.50-1.60 |

> **Observación:** Los costos de infra escalan sub-linealmente gracias al multi-tenancy. El costo marginal por cliente nuevo tiende a $0.50-1.00 USD a escala.

### 4.2 Costos Fijos Operativos

| Concepto | Costo mensual (USD) | Notas |
|---|---|---|
| **Herramientas de desarrollo** (GitHub, etc.) | $4 | GitHub Pro |
| **Herramientas de comunicación** (Slack free, email) | $0 | Free tiers |
| **Contabilidad / facturación** | $0-10 | Herramientas gratuitas al inicio |
| **Legal / societario** | $10 (amortizado) | Costos anuales prorrateados |
| **Dominio + certificados** | $1 | — |
| **Total costos fijos operativos** | **$15-25** | — |

### 4.3 Costo del Equipo

**Fase MVP (mes 1-6): Solo founder**

| Rol | Dedicación | Costo cash | Costo de oportunidad |
|---|---|---|---|
| Founder (dev + ventas + soporte) | Full-time | $0 | ~$2,000-3,000/mes |
| **Total equipo cash** | — | **$0** | — |

**Fase growth (mes 7-12): Primer hire**

| Rol | Dedicación | Costo cash | Notas |
|---|---|---|---|
| Founder | Full-time | $0 | — |
| Soporte / Customer Success (part-time) | 20 hs/semana | $200-400 | Freelancer local |
| **Total equipo cash** | — | **$200-400** | — |

**Fase escala (mes 13-24): Equipo mínimo**

| Rol | Dedicación | Costo cash | Notas |
|---|---|---|---|
| Founder (producto + estrategia) | Full-time | $500-1,000 | Comienza a cobrar |
| Dev junior / freelance | Part-time | $400-600 | Features + bugs |
| Customer Success | Part-time | $300-400 | Soporte + onboarding |
| **Total equipo cash** | — | **$1,200-2,000** | — |

### 4.4 Resumen de Costos Totales por Fase

| Concepto | Mes 1-6 | Mes 7-12 | Mes 13-24 |
|---|---|---|---|
| Infraestructura | $20 | $40 | $100 |
| Operativos fijos | $20 | $20 | $25 |
| Equipo (cash) | $0 | $300 | $1,600 |
| Marketing (cash) | $10 | $30 | $100 |
| **Total costos/mes** | **$50** | **$390** | **$1,825** |

### 4.5 Gross Margin Calculation

| Componente | Valor |
|---|---|
| Revenue por cliente (ARPU) | $23.75 |
| COGS por cliente (infra + email + storage) | $2.50 |
| **Gross Profit por cliente** | **$21.25** |
| **Gross Margin** | **89.5%** |

> **Nota:** El gross margin de ~90% es consistente con SaaS B2B de infraestructura liviana. Solo se incluyen costos directamente atribuibles al servicio de cada cliente (COGS). Los costos de equipo, marketing y operativos son gastos operativos (OpEx), no COGS.

---

## 5. Breakeven Analysis

### 5.1 Breakeven Operativo (Cubre Costos Cash)

El breakeven operativo es el punto donde el MRR cubre todos los costos cash mensuales (sin contar costo de oportunidad del founder).

**Fase 1 (Mes 1-6): Solo founder, costos mínimos**

| Variable | Valor |
|---|---|
| Costos fijos mensuales | $50 USD |
| ARPU | $21.25 USD |
| Gross margin | 89.5% |
| Contribución por cliente | $19.02 USD |
| **Clientes para breakeven** | **$50 / $19.02 = 3 clientes** |

**Fase 2 (Mes 7-12): Con primer hire**

| Variable | Valor |
|---|---|
| Costos fijos mensuales | $390 USD |
| Contribución por cliente | $21.28 USD (ARPU $23.75) |
| **Clientes para breakeven** | **$390 / $21.28 = 19 clientes** |

**Fase 3 (Mes 13-24): Equipo mínimo**

| Variable | Valor |
|---|---|
| Costos fijos mensuales | $1,825 USD |
| Contribución por cliente | $22.31 USD (ARPU $26.25) |
| **Clientes para breakeven** | **$1,825 / $22.31 = 82 clientes** |

### 5.2 Breakeven Real (Incluyendo Costo de Oportunidad)

Si el founder se asigna un salario de mercado de $2,500 USD/mes:

| Fase | Costos totales reales | Contribución/cliente | Clientes breakeven |
|---|---|---|---|
| Mes 1-6 | $2,550 | $19.02 | **134 clientes** |
| Mes 7-12 | $2,890 | $21.28 | **136 clientes** |
| Mes 13-24 | $4,325 | $22.31 | **194 clientes** |

> **Interpretación:** El breakeven real (donde el founder puede pagarse un salario competitivo) requiere ~130+ clientes. Esto es esperable en un SaaS de ticket bajo y consistente con la mayoría de startups bootstrapped que tardan 18-36 meses en alcanzar este punto. La estrategia es alcanzar breakeven operativo rápido (3 clientes) para validar sin presión, y luego escalar hacia breakeven real.

### 5.3 Camino al Breakeven (Timeline)

| Hito | Clientes necesarios | Mes estimado (escenario base) | MRR |
|---|---|---|---|
| Breakeven infra | 2 | Mes 1 | $42.50 |
| Breakeven operativo (fase 1) | 3 | Mes 2 | $63.75 |
| Meta de validación MVP | 10 | Mes 6 | $212.50 |
| Breakeven operativo (fase 2) | 19 | Mes 9 | $451.25 |
| Breakeven operativo (fase 3) | 82 | Mes 22 | $2,152.50 |
| Breakeven real | 134 | Mes 28+ | $3,182.50 |

### 5.4 Cash Runway

**Inversión inicial requerida (bootstrapped):**

| Concepto | Monto (USD) |
|---|---|
| Dominio + setup inicial | $20 |
| Primeros 6 meses de infra (gap antes de breakeven) | $120 |
| Marketing inicial (materiales, etc.) | $50 |
| Buffer de emergencia | $100 |
| **Total inversión seed** | **$290 USD** |

> **Ventaja del modelo:** Con solo ~$300 USD de inversión inicial y breakeven operativo en 3 clientes, el riesgo financiero es extremadamente bajo. Esta es una de las principales ventajas del pivote a SaaS vs. el modelo transaccional que requería procesamiento de pagos y mayor infraestructura.

---

## 6. Escenarios de Crecimiento

### 6.1 Supuestos Comunes a Todos los Escenarios

| Supuesto | Valor |
|---|---|
| ARPU mes 1-6 | $21.25 USD |
| ARPU mes 7-12 | $23.75 USD |
| ARPU mes 13-24 | $26.25 USD |
| Trial → Paid conversion | 20% (base) |
| Gross margin | 89.5% |
| Categorías mínimas para validación | 3+ |

### 6.2 Escenario Conservador

**Supuestos específicos:**

| Variable | Valor |
|---|---|
| Nuevos trials por mes (mes 1-6) | 5 |
| Nuevos trials por mes (mes 7-12) | 8 |
| Nuevos trials por mes (mes 13-24) | 12 |
| Trial → Paid conversion | 15% |
| Monthly logo churn (blended) | 6% |
| Upgrade rate Pro → Business | 1.5% mensual |

**Proyección a 24 meses:**

| Mes | Trials nuevos | Conversiones | Churn | Clientes pagos netos | MRR (USD) | MRR acum. cobrado (USD) |
|---|---|---|---|---|---|---|
| 1 | 5 | 1 | 0 | 1 | $21 | $21 |
| 2 | 5 | 1 | 0 | 2 | $43 | $64 |
| 3 | 5 | 1 | 0 | 3 | $64 | $127 |
| 4 | 5 | 1 | 0 | 4 | $85 | $212 |
| 5 | 5 | 1 | 0 | 5 | $106 | $319 |
| 6 | 5 | 1 | 0 | 6 | $128 | $446 |
| 7 | 8 | 1 | 0 | 7 | $166 | $613 |
| 8 | 8 | 1 | 0 | 8 | $190 | $803 |
| 9 | 8 | 1 | 1 | 8 | $190 | $993 |
| 10 | 8 | 1 | 0 | 9 | $214 | $1,207 |
| 11 | 8 | 1 | 1 | 9 | $214 | $1,420 |
| 12 | 8 | 1 | 0 | 10 | $238 | $1,658 |
| 18 | 12 | 2 | 1 | 20 | $525 | $4,808 |
| 24 | 12 | 2 | 1 | 35 | $919 | $11,958 |

**Métricas clave a mes 12 (conservador):**
- MRR: $238
- ARR: $2,850
- Clientes pagos: 10
- Revenue total acumulado (12 meses): $1,658

**Métricas clave a mes 24 (conservador):**
- MRR: $919
- ARR: $11,025
- Clientes pagos: 35
- Revenue total acumulado (24 meses): $11,958

### 6.3 Escenario Base

**Supuestos específicos:**

| Variable | Valor |
|---|---|
| Nuevos trials por mes (mes 1-6) | 8 |
| Nuevos trials por mes (mes 7-12) | 15 |
| Nuevos trials por mes (mes 13-24) | 25 |
| Trial → Paid conversion | 20% |
| Monthly logo churn (blended) | 4.3% |
| Upgrade rate Pro → Business | 3% mensual |

**Proyección a 24 meses:**

| Mes | Trials nuevos | Conversiones | Churn | Clientes pagos netos | MRR (USD) | MRR acum. cobrado (USD) |
|---|---|---|---|---|---|---|
| 1 | 8 | 2 | 0 | 2 | $43 | $43 |
| 2 | 8 | 2 | 0 | 4 | $85 | $128 |
| 3 | 8 | 2 | 0 | 6 | $128 | $255 |
| 4 | 8 | 2 | 0 | 8 | $170 | $425 |
| 5 | 8 | 2 | 0 | 9 | $191 | $616 |
| 6 | 8 | 2 | 0 | 10 | $213 | $829 |
| 7 | 15 | 3 | 0 | 13 | $309 | $1,137 |
| 8 | 15 | 3 | 1 | 15 | $356 | $1,494 |
| 9 | 15 | 3 | 1 | 17 | $404 | $1,897 |
| 10 | 15 | 3 | 1 | 19 | $451 | $2,349 |
| 11 | 15 | 3 | 1 | 21 | $499 | $2,847 |
| 12 | 15 | 3 | 1 | 23 | $546 | $3,394 |
| 18 | 25 | 5 | 2 | 50 | $1,313 | $9,844 |
| 24 | 25 | 5 | 3 | 90 | $2,363 | $24,769 |

**Métricas clave a mes 12 (base):**
- MRR: $546
- ARR: $6,555
- Clientes pagos: 23
- Revenue total acumulado (12 meses): $3,394

**Métricas clave a mes 24 (base):**
- MRR: $2,363
- ARR: $28,350
- Clientes pagos: 90
- Revenue total acumulado (24 meses): $24,769

### 6.4 Escenario Optimista

**Supuestos específicos:**

| Variable | Valor |
|---|---|
| Nuevos trials por mes (mes 1-6) | 12 |
| Nuevos trials por mes (mes 7-12) | 25 |
| Nuevos trials por mes (mes 13-24) | 45 |
| Trial → Paid conversion | 25% |
| Monthly logo churn (blended) | 3% |
| Upgrade rate Pro → Business | 4% mensual |
| Viral coefficient (referidos) | 0.3 (cada 3 clientes traen 1 más) |

**Proyección a 24 meses:**

| Mes | Trials nuevos | Conversiones | Churn | Clientes pagos netos | MRR (USD) | MRR acum. cobrado (USD) |
|---|---|---|---|---|---|---|
| 1 | 12 | 3 | 0 | 3 | $64 | $64 |
| 2 | 12 | 3 | 0 | 6 | $128 | $191 |
| 3 | 12 | 3 | 0 | 9 | $191 | $383 |
| 4 | 12 | 3 | 0 | 12 | $255 | $638 |
| 5 | 13 | 3 | 0 | 15 | $319 | $956 |
| 6 | 14 | 4 | 0 | 19 | $404 | $1,360 |
| 7 | 25 | 6 | 1 | 24 | $570 | $1,930 |
| 8 | 26 | 7 | 1 | 30 | $713 | $2,643 |
| 9 | 28 | 7 | 1 | 36 | $855 | $3,498 |
| 10 | 29 | 7 | 1 | 42 | $998 | $4,495 |
| 11 | 30 | 8 | 1 | 49 | $1,164 | $5,659 |
| 12 | 32 | 8 | 1 | 56 | $1,330 | $6,989 |
| 18 | 50 | 13 | 2 | 120 | $3,150 | $20,489 |
| 24 | 55 | 14 | 4 | 200 | $5,250 | $47,489 |

**Métricas clave a mes 12 (optimista):**
- MRR: $1,330
- ARR: $15,960
- Clientes pagos: 56
- Revenue total acumulado (12 meses): $6,989

**Métricas clave a mes 24 (optimista):**
- MRR: $5,250
- ARR: $63,000
- Clientes pagos: 200
- Revenue total acumulado (24 meses): $47,489

### 6.5 Resumen Comparativo de Escenarios

| Métrica | Conservador | Base | Optimista |
|---|---|---|---|
| **Mes 6** | | | |
| Clientes pagos | 6 | 10 | 19 |
| MRR | $128 | $213 | $404 |
| **Mes 12** | | | |
| Clientes pagos | 10 | 23 | 56 |
| MRR | $238 | $546 | $1,330 |
| ARR | $2,850 | $6,555 | $15,960 |
| **Mes 24** | | | |
| Clientes pagos | 35 | 90 | 200 |
| MRR | $919 | $2,363 | $5,250 |
| ARR | $11,025 | $28,350 | $63,000 |
| Revenue acum. 24m | $11,958 | $24,769 | $47,489 |

### 6.6 Distribución por Industria (Target)

Para validar que la plataforma es verdaderamente multi-vertical, el objetivo es alcanzar clientes en al menos 3 categorías:

| Categoría | Ejemplos | % target (mes 12) | Clientes (base, 23 total) |
|---|---|---|---|
| Deportes | Canchas de pádel, fútbol, tenis | 35% | 8 |
| Salud y bienestar | Consultorios, spas, peluquerías | 25% | 6 |
| Educación y entretenimiento | Salas de ensayo, estudios, coworkings | 20% | 5 |
| Gastronomía | Restaurantes, bares con reserva | 10% | 2 |
| Otros | Profesionales independientes, talleres | 10% | 2 |

---

## 7. Modelo Financiero Detallado

### 7.1 Supuestos Explícitos del Modelo Base

**Supuestos de revenue:**

| # | Supuesto | Valor | Fuente / Justificación |
|---|---|---|---|
| R1 | Precio Plan Pro | $15 USD/mes | Competitivo con Calendly ($12), SimplyBook ($10-30) |
| R2 | Precio Plan Business | $40 USD/mes | Alineado a Acuity ($46), SimplyBook ($50) |
| R3 | Descuento plan anual | 20% | Estándar de industria SaaS |
| R4 | Mix Pro/Business (inicio) | 75% / 25% | Conservador, sesgo a plan más barato |
| R5 | Mix Pro/Business (mes 12) | 65% / 35% | Migración gradual a Business |
| R6 | Mix Pro/Business (mes 24) | 55% / 45% | Negocios maduros eligen Business |
| R7 | % clientes en plan anual | 30% (mes 12) | Objetivo agresivo pero alcanzable |
| R8 | ARPU mes 1-6 | $21.25 USD | Calculado de R1, R2, R4 |
| R9 | ARPU mes 7-12 | $23.75 USD | Calculado de R1, R2, R5 |
| R10 | ARPU mes 13-24 | $26.25 USD | Calculado de R1, R2, R6 |

**Supuestos de adquisición:**

| # | Supuesto | Valor | Fuente / Justificación |
|---|---|---|---|
| A1 | Trials mensuales (mes 1-6) | 8 | Outbound + inbound orgánico |
| A2 | Trials mensuales (mes 7-12) | 15 | +SEO + referidos + marketplace |
| A3 | Trials mensuales (mes 13-24) | 25 | +partnerships + posible paid |
| A4 | Trial → Paid conversion | 20% | Benchmark SaaS: 15-25% |
| A5 | CAC cash | $12 USD | Mayormente orgánico |
| A6 | CAC fully loaded | $52 USD | Incluye tiempo founder |

**Supuestos de retención:**

| # | Supuesto | Valor | Fuente / Justificación |
|---|---|---|---|
| C1 | Monthly logo churn (blended) | 4.3% | Pro: 5%, Business: 3% |
| C2 | Upgrade rate mensual | 3% | Pro → Business |
| C3 | Downgrade rate mensual | 0.5% | Business → Pro (raro) |
| C4 | NRR target (mes 12) | 100% | Expansión compensa churn |

**Supuestos de costos:**

| # | Supuesto | Valor | Fuente / Justificación |
|---|---|---|---|
| X1 | COGS por cliente (infra) | $2.50/mes | Railway + Resend + R2 |
| X2 | Gross margin | 89.5% | ARPU - COGS |
| X3 | OpEx mes 1-6 | $50/mes | Solo infra + operativos |
| X4 | OpEx mes 7-12 | $390/mes | +primer hire |
| X5 | OpEx mes 13-24 | $1,825/mes | +equipo mínimo |
| X6 | Inversión inicial | $290 | Setup + buffer |

### 7.2 P&L Proyectado Mensual (Escenario Base)

**Meses 1-12:**

| Concepto | Mes 1 | Mes 3 | Mes 6 | Mes 9 | Mes 12 |
|---|---|---|---|---|---|
| **Revenue** | | | | | |
| MRR | $43 | $128 | $213 | $404 | $546 |
| **COGS** | | | | | |
| Infra por cliente ($2.50 × n) | $5 | $15 | $25 | $43 | $58 |
| **Gross Profit** | $38 | $113 | $188 | $362 | $489 |
| **Gross Margin** | 88% | 88% | 88% | 89% | 90% |
| **OpEx** | | | | | |
| Infra fija | $15 | $18 | $20 | $30 | $40 |
| Operativos | $20 | $20 | $20 | $20 | $20 |
| Equipo (cash) | $0 | $0 | $0 | $300 | $300 |
| Marketing | $10 | $10 | $10 | $20 | $30 |
| **Total OpEx** | $45 | $48 | $50 | $370 | $390 |
| **EBITDA** | -$7 | $65 | $138 | -$8 | $99 |
| **EBITDA Margin** | -16% | 51% | 65% | -2% | 18% |

**Meses 13-24:**

| Concepto | Mes 15 | Mes 18 | Mes 21 | Mes 24 |
|---|---|---|---|---|
| **Revenue** | | | | |
| MRR | $919 | $1,313 | $1,838 | $2,363 |
| **COGS** | | | | |
| Infra por cliente | $88 | $125 | $170 | $225 |
| **Gross Profit** | $831 | $1,188 | $1,668 | $2,138 |
| **Gross Margin** | 90% | 90% | 91% | 90% |
| **OpEx** | | | | |
| Infra fija | $60 | $80 | $90 | $100 |
| Operativos | $25 | $25 | $25 | $25 |
| Equipo (cash) | $1,200 | $1,400 | $1,500 | $1,600 |
| Marketing | $60 | $80 | $90 | $100 |
| **Total OpEx** | $1,345 | $1,585 | $1,705 | $1,825 |
| **EBITDA** | -$514 | -$397 | -$37 | $313 |
| **EBITDA Margin** | -56% | -30% | -2% | 13% |

### 7.3 P&L Anual Resumido

| Concepto | Año 1 | Año 2 |
|---|---|---|
| **Revenue total** | $3,394 | $21,375 |
| **COGS total** | $360 | $2,138 |
| **Gross Profit** | $3,034 | $19,238 |
| **Gross Margin** | 89% | 90% |
| **OpEx total** | $3,120 | $20,250 |
| **EBITDA** | -$86 | -$1,013 |
| **EBITDA Margin** | -3% | -5% |
| **EBITDA acumulado** | -$86 | -$1,099 |

> **Nota:** El EBITDA negativo en año 2 refleja la inversión en equipo para growth. Sin esa inversión (manteniendo solo al founder), el año 2 sería altamente rentable pero con crecimiento limitado. Esta es la tensión clásica entre rentabilidad y crecimiento.

### 7.4 Cash Flow Proyectado

| Período | Ingresos acum. | Gastos acum. | Cash Flow acum. | Cash en mano (con $290 seed) |
|---|---|---|---|---|
| Mes 3 | $255 | $143 | $112 | $402 |
| Mes 6 | $829 | $292 | $537 | $827 |
| Mes 9 | $1,897 | $1,402 | $495 | $785 |
| Mes 12 | $3,394 | $3,480 | -$86 | $204 |
| Mes 18 | $9,844 | $12,405 | -$2,561 | -$2,271* |
| Mes 24 | $24,769 | $24,230 | $539 | $829 |

*Nota: El cash flow negativo en mes 18 indica necesidad de una de estas opciones:
1. **Reducir costos de equipo** (el founder asume más carga)
2. **Inyección de capital** (~$2,500 USD de ahorro personal o angel)
3. **Acelerar la adquisición** para compensar con mayor MRR
4. **Diferir la contratación** hasta que el MRR lo sostenga

### 7.5 Métricas SaaS Clave por Período

| Métrica | Mes 6 | Mes 12 | Mes 24 |
|---|---|---|---|
| MRR | $213 | $546 | $2,363 |
| ARR | $2,550 | $6,555 | $28,350 |
| Clientes pagos | 10 | 23 | 90 |
| ARPU | $21.25 | $23.75 | $26.25 |
| Gross Margin | 88% | 90% | 90% |
| Monthly Churn | 4.3% | 4.3% | 3.5% |
| NRR | 97% | 100% | 103% |
| LTV (blended) | $464 | $464 | $585* |
| CAC (fully loaded) | $52 | $52 | $65* |
| LTV/CAC | 8.9x | 8.9x | 9.0x |
| Payback (meses) | 2.6 | 2.6 | 2.9 |
| MRR Growth Rate (MoM) | 12% | 9% | 6% |
| Burn Rate (mensual) | $0 (rentable) | $99 (rentable) | $313 (rentable) |

*LTV sube por menor churn; CAC sube por canales más caros a escala.

---

## 8. Comparativa con Benchmarks SaaS B2B

### 8.1 Benchmarks de Industria

Comparación con SaaS B2B verticales en el segmento SMB (Small-Medium Business), especialmente plataformas de scheduling/reservas:

| Métrica | RESERVA+ (target) | Calendly | Acuity/Squarespace | SimplyBook.me | Benchmark SMB SaaS |
|---|---|---|---|---|---|
| **ARPU mensual** | $21-26 | $12-20 | $16-46 | $10-50 | $10-50 |
| **Gross Margin** | 89% | 85-90% | 80-85% | 80-85% | 75-90% |
| **Monthly Logo Churn** | 4.3% | 2-3% | 3-5% | 5-7% | 3-7% |
| **Annual Logo Churn** | ~40% | ~25% | ~35% | ~50% | 30-50% |
| **Trial → Paid** | 20% | 15-20% | 20-25% | 10-15% | 15-25% |
| **NRR** | 97-103% | 110%+ | 100-105% | 90-95% | 90-110% |
| **LTV/CAC** | 8.9x | 10-15x | 5-8x | 3-5x | 3-10x |
| **Payback (meses)** | 2.6 | 2-4 | 4-8 | 6-12 | 3-12 |
| **MRR Growth MoM** | 9-12% | 5-8% | 3-5% | 3-5% | 5-15% (early) |

### 8.2 Análisis de Posicionamiento

**Dónde RESERVA+ se compara favorablemente:**

| Fortaleza | Detalle |
|---|---|
| **Gross margin alto** | ~90% gracias a stack de bajo costo (Railway, Cloudflare R2, Resend). Sin legacy infrastructure. |
| **CAC bajo** | $12-52 USD vs. $50-200 en competidores que dependen de paid acquisition |
| **Payback rápido** | 2.6 meses, dentro del top quartile de SMB SaaS |
| **LTV/CAC saludable** | 8.9x incluso con CAC fully loaded, bien por encima del 3x mínimo |

**Dónde RESERVA+ tiene desafíos:**

| Desafío | Detalle | Mitigación |
|---|---|---|
| **Churn alto** | 4.3% mensual (~40% anual) es alto vs. best-in-class (25%) | Normal en early-stage SMB; mejorar onboarding y stickiness |
| **ARPU bajo** | $21-26 vs. $30-50 de competidores maduros | Plan Business + futura tasa transaccional aumentarán ARPU |
| **NRR < 100%** (inicial) | No hay expansion revenue suficiente al inicio | Upgrades + add-ons + transaccional llegarán a NRR >100% |
| **Mercado Argentina** | Menor willingness-to-pay vs. USA/EU | Pero también menor competencia y costos operativos |

### 8.3 Benchmarks de Churn por Segmento

| Segmento de cliente | Churn mensual típico | Churn anual típico | RESERVA+ target |
|---|---|---|---|
| Enterprise ($500+/mes) | 0.5-1% | 5-12% | No aplica (aún) |
| Mid-Market ($100-500/mes) | 1-2% | 10-20% | No aplica (aún) |
| SMB ($20-100/mes) | 3-5% | 30-45% | **4.3% → 3.5%** |
| Micro/SOHO ($5-20/mes) | 5-8% | 45-60% | Evitar este segmento |

> **Conclusión:** Nuestro churn target de 4.3% está en el rango normal para SMB SaaS. El objetivo es migrar al extremo bajo (3-3.5%) a medida que mejore el producto y el stickiness.

### 8.4 Rule of 40 (Benchmark SaaS)

La "Rule of 40" establece que la suma de growth rate + profit margin debe ser ≥ 40% para un SaaS saludable:

| Período | MRR Growth (anualizado) | EBITDA Margin | Rule of 40 Score | Status |
|---|---|---|---|---|
| Mes 6 | ~150% (early stage) | 65% | >100 | Excelente (distorsionado por early stage) |
| Mes 12 | ~100% | 18% | 118 | Excelente |
| Mes 24 | ~70% | 13% | 83 | Saludable |

> **Nota:** Los números de Rule of 40 son altísimos porque el negocio es de ticket bajo con costos mínimos. A medida que se invierta en growth, el margin bajará pero el growth rate debería compensar.

---

## 9. Impacto Futuro de la Tasa Transaccional

### 9.1 Modelo de Tasa Transaccional (Roadmap Post-MVP)

Una vez validado el modelo SaaS con 30+ clientes activos, se puede agregar una tasa por booking online procesado a través de la plataforma como revenue secundario.

**Modelo propuesto:**

| Concepto | Valor |
|---|---|
| Tasa por booking procesado | 2-3% del monto de la reserva/seña |
| Piso mínimo | $0.10 USD (~$140 ARS) |
| Techo máximo | $1.50 USD (~$2,100 ARS) |
| Quién paga | El negocio (incluido en comisión de procesamiento) |
| Procesador de pagos | Mercado Pago (Argentina) |

**Diferencia clave vs. v1:** La tasa transaccional es un add-on opcional al SaaS, no el modelo principal. Los negocios pueden usar RESERVA+ solo como sistema de gestión sin activar pagos online.

### 9.2 Estimación de Revenue Transaccional

**Supuestos:**

| Variable | Valor |
|---|---|
| % de clientes que activan pagos online | 40% (mes 12 post-lanzamiento) |
| Bookings promedio por negocio/mes | 120 |
| Monto promedio de reserva/seña | $15 USD (~$21,000 ARS) |
| Tasa promedio efectiva | 2.5% |
| Comisión MP (costo) | ~4% sobre monto procesado |

**Revenue transaccional por cliente que activa pagos:**

| Concepto | Por booking | Por cliente/mes (120 bookings) |
|---|---|---|
| Monto procesado | $15.00 | $1,800 |
| Tasa cobrada (2.5%) | $0.375 | $45.00 |
| Costo MP sobre la tasa (4% + IVA) | $0.02 | $2.18 |
| **Revenue neto transaccional** | **$0.355** | **$42.82** |

### 9.3 Impacto en ARPU y Revenue Total

| Escenario (mes 12 post-activación de pagos) | Sin transaccional | Con transaccional |
|---|---|---|
| ARPU SaaS | $23.75 | $23.75 |
| ARPU transaccional (40% de clientes × $42.82) | $0 | $17.13 |
| **ARPU total** | **$23.75** | **$40.88** |
| **Incremento ARPU** | — | **+72%** |

**Proyección de revenue con transaccional (sobre base de 90 clientes mes 24):**

| Fuente | MRR (USD) | % del total |
|---|---|---|
| SaaS subscriptions | $2,363 | 61% |
| Tasa transaccional | $1,542 | 39% |
| **Total MRR** | **$3,905** | **100%** |

> **Impacto:** La tasa transaccional podría incrementar el revenue total en ~65%, transformando el ARPU de $26 a $43 USD y acelerando significativamente el camino a breakeven real. Sin embargo, esto se implementaría 6-12 meses después del MVP, una vez validado el modelo SaaS base.

### 9.4 Riesgos del Modelo Transaccional

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Negocios prefieren cobrar por fuera de la plataforma | Revenue transaccional menor al esperado | Hacer el pago online tan conveniente que sea la opción default |
| Comisiones de MP reducen margen | Menor revenue neto | Negociar mejores tasas con volumen; explorar otros PSPs |
| Regulación de comisiones (BCRA) | Cambios en costos de procesamiento | Mantener SaaS como revenue principal, transaccional como bonus |
| Inflación erosiona el monto fijo mínimo | Piso pierde relevancia | Indexar piso y techo a USD o UVA |

### 9.5 Timeline de Implementación

| Fase | Mes (desde MVP launch) | Descripción |
|---|---|---|
| 1. Solo SaaS | Mes 1-6 | Validar modelo de suscripción, alcanzar 10 clientes |
| 2. Beta pagos online | Mes 7-9 | Integrar Mercado Pago para 5 clientes piloto |
| 3. Rollout gradual | Mes 10-12 | Ofrecerlo a todos los clientes como feature premium |
| 4. Optimización | Mes 13+ | Iterar pricing, mejorar conversión a pago online |

---

## 10. Análisis de Sensibilidad

### 10.1 Variables Clave y Rangos

| Variable | Pesimista | Base | Optimista |
|---|---|---|---|
| Monthly churn | 7% | 4.3% | 2.5% |
| Trial → Paid conversion | 10% | 20% | 30% |
| ARPU (blended) | $18 | $23.75 | $30 |
| Trials mensuales (mes 7-12) | 8 | 15 | 25 |
| Gross margin | 80% | 89.5% | 92% |

### 10.2 Sensibilidad del MRR a Churn (Mes 12, 23 clientes base)

El churn es la variable más impactante en un SaaS. Pequeñas variaciones tienen efectos compuestos enormes:

| Churn mensual | Clientes mes 12 | MRR mes 12 | LTV blended | Diferencia vs. base |
|---|---|---|---|---|
| 2% | 31 | $736 | $1,009 | +35% MRR |
| 3% | 27 | $641 | $672 | +17% MRR |
| **4.3% (base)** | **23** | **$546** | **$469** | **—** |
| 5% | 21 | $499 | $403 | -9% MRR |
| 6% | 19 | $451 | $336 | -17% MRR |
| 7% | 17 | $404 | $288 | -26% MRR |
| 8% | 15 | $356 | $252 | -35% MRR |
| 10% | 12 | $285 | $201 | -48% MRR |

> **Insight:** Reducir el churn de 4.3% a 3% genera +17% de MRR. Subir de 4.3% a 7% destruye -26% del MRR. La inversión en retención (onboarding, soporte, product quality) tiene el mayor ROI de cualquier iniciativa.

### 10.3 Sensibilidad del MRR a Tasa de Conversión (Mes 12)

| Conversión trial → paid | Nuevos clientes pagos/mes | Clientes mes 12 (con churn) | MRR mes 12 |
|---|---|---|---|
| 10% | 1.5 | 14 | $333 |
| 15% | 2.25 | 18 | $428 |
| **20% (base)** | **3** | **23** | **$546** |
| 25% | 3.75 | 28 | $665 |
| 30% | 4.5 | 33 | $784 |
| 35% | 5.25 | 38 | $903 |

### 10.4 Sensibilidad del MRR a ARPU (Mes 12, 23 clientes)

| ARPU | MRR mes 12 | ARR | LTV blended |
|---|---|---|---|
| $15 | $345 | $4,140 | $296 |
| $18 | $414 | $4,968 | $356 |
| $20 | $460 | $5,520 | $395 |
| **$23.75 (base)** | **$546** | **$6,555** | **$469** |
| $26 | $598 | $7,176 | $513 |
| $30 | $690 | $8,280 | $593 |
| $35 | $805 | $9,660 | $691 |

### 10.5 Sensibilidad del LTV/CAC a Múltiples Variables

| Escenario | Churn | ARPU | CAC (fully loaded) | LTV | LTV/CAC | Viable? |
|---|---|---|---|---|---|---|
| Pesimista extremo | 8% | $18 | $80 | $191 | 2.4x | Marginal |
| Pesimista | 6% | $20 | $65 | $283 | 4.4x | Si |
| **Base** | **4.3%** | **$23.75** | **$52** | **$469** | **9.0x** | **Si** |
| Optimista | 3% | $26 | $45 | $736 | 16.4x | Si |
| Optimista extremo | 2% | $30 | $40 | $1,275 | 31.9x | Si |

> **Conclusión:** El modelo se rompe solo en el escenario pesimista extremo (churn 8% + ARPU bajo + CAC alto), y aun así está cerca del umbral de viabilidad (3x). En todos los demás escenarios, la unit economics es saludable.

### 10.6 Sensibilidad del Breakeven a Costos de Equipo

El mayor driver de costos es la decisión de cuándo y cuánto invertir en equipo:

| Escenario de equipo | Costo equipo/mes | Costos totales/mes | Clientes breakeven | Mes breakeven (base) |
|---|---|---|---|---|
| Solo founder (indefinido) | $0 | $50-70 | 3-4 | Mes 2 |
| +1 freelancer part-time | $300 | $370-400 | 19-20 | Mes 9 |
| +1 full-time (CS + dev) | $800 | $870-900 | 43-45 | Mes 15 |
| Equipo mínimo (3 personas) | $1,600 | $1,700-1,825 | 82-85 | Mes 22 |
| Equipo growth (5 personas) | $3,000 | $3,100-3,200 | 148-150 | Mes 28+ |

### 10.7 Tornado Chart: Impacto Relativo de Variables en MRR Mes 24

Las variables ordenadas por impacto en MRR a 24 meses (mayor a menor):

```
Variable                    MRR Pesimista    MRR Base    MRR Optimista
                            ←───────────────────|──────────────────→

1. Monthly Churn            $1,230          $2,363       $3,890
   (7% / 4.3% / 2.5%)      ████████████████|████████████████████████

2. Trials/mes               $1,350          $2,363       $3,675
   (8 / 15 / 25)            ██████████████  |████████████████████

3. Trial→Paid Conversion    $1,575          $2,363       $3,150
   (10% / 20% / 30%)        ████████████    |████████████

4. ARPU                     $1,788          $2,363       $2,953
   ($18 / $23.75 / $30)     █████████       |█████████

5. Gross Margin             $2,125          $2,363       $2,488
   (80% / 89.5% / 92%)      ███             |██
```

> **Lectura:** El churn mensual y el volumen de trials son las dos variables con mayor impacto. Esto refuerza que las prioridades deben ser: (1) retener clientes existentes y (2) generar pipeline de prospects. El ARPU es importante pero secundario; la gross margin casi no mueve la aguja porque ya es alta.

### 10.8 Escenario de Muerte del Negocio

Para dimensionar el riesgo, estos son los umbrales donde el negocio se vuelve inviable:

| Condición de fallo | Umbral | Probabilidad estimada |
|---|---|---|
| Churn > 10% mensual sostenido | No se pueden acumular clientes | 10% (si el producto no resuelve un pain real) |
| Conversión trial < 5% | Costo de adquisición insostenible | 5% (requiere producto muy pobre) |
| ARPU < $10 (presión de precio) | No cubre COGS + CAC | 15% (competencia gratuita agresiva) |
| CAC > $150 (canales orgánicos se agotan) | LTV/CAC < 3x | 10% (solo si los canales pagos son el único camino) |
| Combinación: churn 7% + ARPU $15 + CAC $100 | LTV/CAC < 2x, burn insostenible | 3% (worst case simultáneo) |

> **Conclusión de riesgo:** La probabilidad de un escenario de muerte total es baja (~3-5%) porque el modelo es de costo ultra-bajo. Incluso en escenarios adversos, el negocio puede sobrevivir reduciendo costos a near-zero (solo founder + infra mínima) y pivotar pricing/producto.

---

## Apéndice A: Glosario de Métricas SaaS

| Métrica | Definición | Fórmula |
|---|---|---|
| **MRR** | Monthly Recurring Revenue | Suma de todas las suscripciones activas en un mes |
| **ARR** | Annual Recurring Revenue | MRR × 12 |
| **ARPU** | Average Revenue Per User | MRR / Clientes pagos activos |
| **CAC** | Customer Acquisition Cost | Gasto total de adquisición / Nuevos clientes |
| **LTV** | Lifetime Value | ARPU × Gross Margin × (1 / Churn Rate) |
| **Churn Rate** | Tasa de cancelación | Clientes perdidos / Clientes al inicio del período |
| **NRR** | Net Revenue Retention | (MRR inicio + expansion - contracción - churn) / MRR inicio |
| **Gross Margin** | Margen bruto | (Revenue - COGS) / Revenue |
| **EBITDA** | Earnings Before Interest, Taxes, Depreciation & Amort. | Revenue - COGS - OpEx |
| **Payback Period** | Tiempo para recuperar el CAC | CAC / (ARPU × Gross Margin) |
| **Rule of 40** | Benchmark de salud SaaS | Revenue Growth Rate + EBITDA Margin ≥ 40% |
| **Burn Rate** | Velocidad de consumo de capital | Gastos mensuales - Ingresos mensuales |

---

## Apéndice B: Comparativa v1 (Transaccional) vs. v3 (SaaS)

| Dimensión | v1 (Fee transaccional) | v3 (SaaS Subscription) |
|---|---|---|
| **Revenue model** | $400 ARS por booking | $15-40 USD/mes por suscripción |
| **Revenue en USD (por cliente/mes)** | ~$3-5 (si 10-15 bookings/mes) | $15-40 (fijo) |
| **Predictibilidad** | Baja (depende de volumen) | Alta (MRR predecible) |
| **Resistencia inflacionaria** | Nula ($400 fijos en ARS) | Alta (precio en USD o indexado) |
| **Escalabilidad vertical** | Limitada (fee fijo no captura valor) | Alta (planes escalonados) |
| **Barrera de entrada** | Alta (requiere integración de pagos) | Baja (solo registro y configuración) |
| **Multi-industria** | Difícil (fee atado a booking) | Natural (SaaS de gestión) |
| **Gross margin** | 82.5% | 89.5% |
| **COGS por cliente** | ~$5 + comisiones MP variables | ~$2.50 fijo |
| **Dependencia de MP** | Total (sin pagos = sin revenue) | Ninguna (pagos son add-on futuro) |
| **Complejidad técnica** | Alta (procesamiento de pagos) | Media (billing + auth) |
| **Tiempo a primer revenue** | Lento (necesita booking completo) | Rápido (solo necesita trial → paid) |

> **Veredicto:** El modelo SaaS es superior en todas las dimensiones relevantes para el estadio actual del negocio. El fee transaccional se reincorpora como revenue secundario una vez validado el core SaaS.

---

## Apéndice C: Supuestos de Tipo de Cambio

Todas las conversiones ARS/USD usan el tipo de cambio paralelo (blue/MEP) como referencia:

| Período | TC estimado (ARS/USD) | Fuente |
|---|---|---|
| Marzo 2026 (actual) | $1,400 | Mercado paralelo |
| Mes 6 (Sep 2026) | $1,600 | Estimado con ~30% devaluación semestral |
| Mes 12 (Mar 2027) | $1,800 | Estimado |
| Mes 24 (Mar 2028) | $2,300 | Estimado |

**Impacto en pricing ARS:**

| Plan | Precio USD | Precio ARS (hoy) | Precio ARS (mes 12) | Precio ARS (mes 24) |
|---|---|---|---|---|
| Pro | $15 | $21,000 | $27,000 | $34,500 |
| Business | $40 | $56,000 | $72,000 | $92,000 |

> **Estrategia:** Mantener precios en USD internamente y ajustar el precio en ARS trimestralmente. Comunicar el precio en ARS al cliente pero facturar con ajuste automático por inflación/TC. Considerar facturación en USD para clientes que lo prefieran.

---

*Documento generado para RESERVA+ v3. Modelo financiero sujeto a actualización mensual con datos reales post-lanzamiento.*
*Última actualización: Marzo 2026*
