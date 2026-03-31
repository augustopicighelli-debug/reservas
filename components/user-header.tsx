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
