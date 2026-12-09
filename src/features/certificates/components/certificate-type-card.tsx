import type { LucideIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface CertificateTypeCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function CertificateTypeCard({
  title,
  description,
  icon: Icon,
}: CertificateTypeCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>

        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground">
          Certificate configuration will be available here.
        </p>
      </CardContent>
    </Card>
  );
}
