"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, ArrowLeft, CheckCircle, ArrowRight } from "lucide-react";

// ─── Página de registro / conversión ─────────────────────────────────────────

export default function RegistroPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Simula el envío del formulario
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  }

  // Pantalla de éxito post-submit
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-violet-50 to-white flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-violet-600" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-3">
            ¡Ya estás dentro!
          </h1>
          <p className="text-neutral-500 mb-8">
            Te avisamos cuando tu cuenta esté lista. Mientras tanto, mirá cómo
            queda el perfil de un negocio real.
          </p>
          <Link
            href="/esencia-studio"
            className="inline-flex items-center gap-2 bg-violet-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-violet-700 transition-colors"
          >
            Ver demo en vivo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 to-white">
      {/* Header mínimo */}
      <header className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight text-neutral-900">
            RESERVA<span className="text-violet-600">+</span>
          </span>
        </Link>
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Link>
      </header>

      {/* Contenido */}
      <main className="max-w-md mx-auto px-6 pt-12 pb-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <Zap className="w-3.5 h-3.5" />
          Gratis para siempre en el plan básico
        </div>

        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Creá tu página de reservas
        </h1>
        <p className="text-neutral-500 mb-8">
          En 10 minutos tenés todo listo. Sin tarjeta de crédito.
        </p>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">
              Nombre del negocio
            </label>
            <input
              type="text"
              required
              placeholder="Ej: Esencia Studio"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">
              Tu nombre
            </label>
            <input
              type="text"
              required
              placeholder="Ej: Daniela Rodríguez"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="vos@negocio.com"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">
              WhatsApp{" "}
              <span className="text-neutral-400 font-normal">(opcional)</span>
            </label>
            <input
              type="tel"
              placeholder="+54 11 1234-5678"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 text-white py-4 rounded-xl font-semibold text-base hover:bg-violet-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              "Creando tu cuenta..."
            ) : (
              <>
                Crear mi cuenta gratis
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Garantías */}
        <div className="mt-6 flex flex-col gap-2">
          {[
            "Sin tarjeta de crédito",
            "Cancelás cuando quieras",
            "Listo en 10 minutos",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-neutral-500">
              <CheckCircle className="w-4 h-4 text-violet-400 flex-shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
