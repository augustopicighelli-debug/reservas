import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const poppins = Poppins({weight: ['400', '500', '600', '700'], subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RESERVA+",
  description: "Reserva tu turno online",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={cn("font-sans", poppins.variable)}>
      <body className={`${inter.className} bg-neutral-50 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
