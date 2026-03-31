"use client";

import { ReactNode } from "react";
import { UserProvider } from "@/contexts/user-context";
import { BookingsProvider } from "@/contexts/bookings-context";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <UserProvider>
      <BookingsProvider>{children}</BookingsProvider>
    </UserProvider>
  );
}
