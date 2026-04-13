import Link from "next/link";
import {
  Calendar,
  Star,
  Clock,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Smartphone,
  BarChart3,
  Bell,
  Globe,
  ChevronRight,
} from "lucide-react";

// ─── Datos estáticos de la landing ───────────────────────────────────────────

const STATS = [
  { value: "1.200+", label: "negocios activos" },
  { value: "48.000+", label: "reservas por mes" },
  { value: "4.9 ★", label: "rating promedio" },
  { value: "0 llamadas", label: "de confirmación" },
];

const STEPS = [
  {
    num: "01",
    title: "Creás tu página",
    desc: "Cargás tus servicios, horarios y profesionales en menos de 10 minutos. Sin código.",
  },
  {
    num: "02",
    title: "Compartís el link",
    desc: "Mandás el link por WhatsApp, lo ponés en tu bio de Instagram o en Google.",
  },
  {
    num: "03",
    title: "Los clientes reservan solos",
    desc: "Eligen profesional, día y hora. Vos recibís la notificación y listo.",
  },
];

const FEATURES = [
  {
    icon: Calendar,
    title: "Agenda en tiempo real",
    desc: "Tus clientes ven solo los horarios disponibles. Sin solapamientos, sin errores.",
  },
  {
    icon: Bell,
    title: "Recordatorios automáticos",
    desc: "Notificaciones por email antes del turno. Menos ausencias, más ingresos.",
  },
  {
    icon: Smartphone,
    title: "100% mobile",
    desc: "Tus clientes reservan desde el celular en 30 segundos, sin descargar nada.",
  },
  {
    icon: Shield,
    title: "Política de cancelación",
    desc: "Definís con cuántas horas de anticipación se puede cancelar. Vos mandás.",
  },
  {
    icon: BarChart3,
    title: "Panel de gestión",
    desc: "Ves todas tus reservas, historial de clientes y métricas clave en un solo lugar.",
  },
  {
    icon: Globe,
    title: "Perfil público SEO",
    desc: "Tu página indexa en Google. Nuevos clientes te encuentran sin pagar ads.",
  },
];

const TESTIMONIALS = [
  {
    name: "Daniela R.",
    role: "Dueña · Estudio de uñas · Palermo",
    avatar: "DR",
    rating: 5,
    text: "Antes perdía 2 horas al día confirmando turnos por WhatsApp. Ahora mis clientas reservan solas a las 2 de la mañana si quieren.",
  },
  {
    name: "Marcos V.",
    role: "Dueño · Barbería · San Telmo",
    avatar: "MV",
    rating: 5,
    text: "Duplicamos la ocupación de Manu porque el perfil apareció en Google. No hice nada, solo activé RESERVA+.",
  },
  {
    name: "Flor M.",
    role: "Propietaria · Centro de estética · Belgrano",
    avatar: "FM",
    rating: 5,
    text: "Lo configuré en 15 minutos y al otro día ya tenía reservas. No puedo creer que antes lo hacía todo a mano.",
  },
];

const PLANS = [
  {
    name: "Gratis",
    price: "$0",
    period: "para siempre",
    desc: "Para empezar sin riesgo.",
    cta: "Empezar gratis",
    ctaStyle: "border border-violet-600 text-violet-600 hover:bg-violet-50",
    features: [
      "1 profesional",
      "Hasta 30 reservas/mes",
      "Perfil público básico",
      "Recordatorios por email",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$8.900",
    period: "/ mes",
    desc: "Para negocios en crecimiento.",
    cta: "Empezar 14 días gratis",
    ctaStyle: "bg-violet-600 text-white hover:bg-violet-700",
    features: [
      "Profesionales ilimitados",
      "Reservas ilimitadas",
      "Perfil SEO optimizado",
      "Recordatorios + WhatsApp",
      "Panel de analytics",
      "Política de cancelación custom",
      "Soporte prioritario",
    ],
    highlighted: true,
  },
];

// ─── Componentes pequeños ─────────────────────────────────────────────────────

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur border-b border-neutral-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight text-neutral-900">
            RESERVA<span className="text-violet-600">+</span>
          </span>
        </div>

        {/* Links desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-600">
          <a href="#como-funciona" className="hover:text-neutral-900 transition-colors">
            Cómo funciona
          </a>
          <a href="#features" className="hover:text-neutral-900 transition-colors">
            Funciones
          </a>
          <a href="#precios" className="hover:text-neutral-900 transition-colors">
            Precios
          </a>
        </nav>

        {/* CTAs */}
        <div className="flex items-center gap-3">
          <Link
            href="/esencia-studio"
            className="hidden md:block text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            Ver demo
          </Link>
          <Link
            href="#precios"
            className="text-sm bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700 transition-colors font-medium"
          >
            Empezar gratis
          </Link>
        </div>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-violet-50/60 to-white">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <Zap className="w-3.5 h-3.5" />
          Reservas online en 10 minutos
        </div>

        {/* Headline principal */}
        <h1 className="text-4xl md:text-6xl font-bold text-neutral-900 leading-tight mb-6">
          Tus clientes reservan solos.{" "}
          <span className="text-violet-600">Vos atendés.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-neutral-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Creá tu página de reservas en minutos. Sin llamadas, sin WhatsApps de
          confirmación, sin errores de agenda.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <Link
            href="#precios"
            className="inline-flex items-center justify-center gap-2 bg-violet-600 text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-violet-700 transition-colors shadow-lg shadow-violet-200"
          >
            Crear mi página gratis
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/esencia-studio"
            className="inline-flex items-center justify-center gap-2 border border-neutral-200 text-neutral-700 px-8 py-4 rounded-xl text-base font-medium hover:border-neutral-300 hover:bg-neutral-50 transition-colors"
          >
            Ver ejemplo real
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Prueba social bajo los CTAs */}
        <div className="flex items-center justify-center gap-2 text-sm text-neutral-500">
          <div className="flex -space-x-2">
            {["bg-violet-400", "bg-pink-400", "bg-amber-400", "bg-emerald-400"].map(
              (color, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 rounded-full border-2 border-white ${color}`}
                />
              )
            )}
          </div>
          <span>
            <strong className="text-neutral-700">+1.200 negocios</strong> ya lo usan
          </span>
        </div>
      </div>

      {/* Mock del producto (browser) */}
      <div className="max-w-3xl mx-auto mt-16">
        <div className="bg-white rounded-2xl shadow-2xl shadow-neutral-200 border border-neutral-100 overflow-hidden">
          {/* Chrome del browser */}
          <div className="bg-neutral-50 border-b border-neutral-100 px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-neutral-400 ml-2">
              reservaplus.app/esencia-studio
            </div>
          </div>

          {/* Header del perfil de negocio */}
          <div className="p-6 bg-gradient-to-b from-violet-600 to-violet-700 text-white">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center text-2xl font-bold">
                ES
              </div>
              <div>
                <h3 className="text-xl font-bold">Esencia Studio</h3>
                <p className="text-violet-200 text-sm">Peluquería · Villa Crespo, CABA</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3.5 h-3.5 fill-yellow-300 text-yellow-300" />
                  <span className="text-sm font-medium">4.8</span>
                  <span className="text-violet-300 text-xs">(48 reseñas)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Cards de selección de profesional */}
          <div className="p-6">
            <p className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-4">
              Elegí tu profesional
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "Cami", role: "Estilista", time: "45 min", color: "bg-violet-100 text-violet-700" },
                { name: "Sofi", role: "Colorista", time: "90 min", color: "bg-pink-100 text-pink-700" },
                { name: "Manu", role: "Barbero", time: "30 min", color: "bg-amber-100 text-amber-700" },
              ].map((p) => (
                <div
                  key={p.name}
                  className="border border-neutral-100 rounded-xl p-3 hover:border-violet-300 cursor-pointer transition-colors"
                >
                  <div
                    className={`w-10 h-10 rounded-full ${p.color} flex items-center justify-center font-bold text-sm mb-2`}
                  >
                    {p.name[0]}
                  </div>
                  <p className="font-semibold text-sm text-neutral-800">{p.name}</p>
                  <p className="text-xs text-neutral-500">{p.role}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Clock className="w-3 h-3 text-neutral-400" />
                    <span className="text-xs text-neutral-400">{p.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────

function Stats() {
  return (
    <section className="py-14 bg-violet-600">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-violet-200 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Cómo funciona ────────────────────────────────────────────────────────────

function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Simple y rápido
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
            En 3 pasos tenés todo listo
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map((step) => (
            <div key={step.num}>
              <div className="w-16 h-16 rounded-2xl bg-violet-50 flex items-center justify-center mb-5">
                <span className="text-2xl font-bold text-violet-600">{step.num}</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">{step.title}</h3>
              <p className="text-neutral-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA intermedio */}
        <div className="text-center mt-14">
          <Link
            href="#precios"
            className="inline-flex items-center gap-2 bg-violet-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-violet-700 transition-colors"
          >
            Empezar ahora
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────

function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-neutral-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Todo lo que necesitás
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
            Herramientas pensadas para negocios reales
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-neutral-100 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-50 transition-all"
              >
                <div className="w-11 h-11 bg-violet-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-violet-600" />
                </div>
                <h3 className="font-bold text-neutral-900 mb-2">{f.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonios ──────────────────────────────────────────────────────────────

function Testimonials() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Lo que dicen los negocios
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
            Resultados reales, no promesas
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-neutral-50 rounded-2xl p-6 border border-neutral-100"
            >
              <StarRating count={t.rating} />
              <p className="text-neutral-700 mt-4 mb-5 leading-relaxed text-sm">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-sm font-bold text-violet-700">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm text-neutral-900">{t.name}</p>
                  <p className="text-xs text-neutral-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Precios ──────────────────────────────────────────────────────────────────

function Pricing() {
  return (
    <section id="precios" className="py-24 px-6 bg-neutral-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Sin sorpresas
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
            Empezá gratis, escalá cuando quieras
          </h2>
          <p className="text-neutral-500 mt-3">
            Sin tarjeta de crédito. Sin contrato de permanencia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border relative ${
                plan.highlighted
                  ? "bg-violet-600 border-violet-600 text-white shadow-2xl shadow-violet-200"
                  : "bg-white border-neutral-200 text-neutral-900"
              }`}
            >
              {/* Badge "más popular" */}
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  MÁS POPULAR
                </div>
              )}

              <p
                className={`font-semibold text-sm mb-1 ${
                  plan.highlighted ? "text-violet-200" : "text-neutral-500"
                }`}
              >
                {plan.name}
              </p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span
                  className={`text-sm ${
                    plan.highlighted ? "text-violet-200" : "text-neutral-500"
                  }`}
                >
                  {plan.period}
                </span>
              </div>
              <p
                className={`text-sm mb-6 ${
                  plan.highlighted ? "text-violet-200" : "text-neutral-500"
                }`}
              >
                {plan.desc}
              </p>

              <Link
                href="/esencia-studio"
                className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors mb-6 ${plan.ctaStyle}`}
              >
                {plan.cta}
              </Link>

              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <CheckCircle
                      className={`w-4 h-4 flex-shrink-0 ${
                        plan.highlighted ? "text-violet-300" : "text-violet-500"
                      }`}
                    />
                    <span
                      className={
                        plan.highlighted ? "text-violet-100" : "text-neutral-700"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Final ────────────────────────────────────────────────────────────────

function FinalCTA() {
  return (
    <section className="py-24 px-6 bg-violet-600">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Dejá de perder tiempo en el teléfono.
        </h2>
        <p className="text-violet-200 text-lg mb-10">
          Más de 1.200 negocios ya automatizaron sus reservas. Podés empezar
          hoy, gratis, sin tarjeta.
        </p>
        <Link
          href="#precios"
          className="inline-flex items-center gap-2 bg-white text-violet-700 px-10 py-4 rounded-xl font-bold text-base hover:bg-violet-50 transition-colors shadow-lg"
        >
          Crear mi página ahora
          <ArrowRight className="w-5 h-5" />
        </Link>
        <p className="text-violet-300 text-sm mt-5">
          Sin tarjeta · Listo en 10 min · Cancelás cuando quieras
        </p>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-10 px-6 bg-neutral-900 text-neutral-400">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-violet-600 rounded flex items-center justify-center">
            <Zap className="w-3 h-3 text-white" />
          </div>
          <span className="font-semibold text-white">
            RESERVA<span className="text-violet-400">+</span>
          </span>
        </div>
        <p>© 2026 ReservaPlus. Todos los derechos reservados.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-white transition-colors">Términos</a>
          <a href="#" className="hover:text-white transition-colors">Privacidad</a>
          <a href="#" className="hover:text-white transition-colors">Contacto</a>
        </div>
      </div>
    </footer>
  );
}

// ─── Página ───────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
