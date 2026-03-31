import { ReactNode } from "react";
import { UserHeader } from "@/components/user-header";

export default function CuentaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <UserHeader />
      {children}
    </div>
  );
}
