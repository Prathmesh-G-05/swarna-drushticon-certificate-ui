import type { ReactNode } from "react";

import { AdminLayout } from "@/components/layout/admin-layout";
import { AdminAuthGuard } from "@/components/auth/admin-auth-guard";

interface AdminRouteLayoutProps {
  children: ReactNode;
}

export default function AdminRouteLayout({ children }: AdminRouteLayoutProps) {
  return (
    <AdminAuthGuard>
      <AdminLayout>{children}</AdminLayout>
    </AdminAuthGuard>
  );
}
