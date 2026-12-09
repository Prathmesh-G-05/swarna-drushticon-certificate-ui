import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function GeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>General Settings</CardTitle>

        <CardDescription>
          Basic information about the certificate management application.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="application-name">Application Name</Label>

          <Input
            id="application-name"
            value="Swarna Drushticon Certificate Management"
            readOnly
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="module-name">Module</Label>

          <Input id="module-name" value="Certificate Management" readOnly />
        </div>

        <p className="text-xs text-muted-foreground">
          Application information is currently read-only.
        </p>
      </CardContent>
    </Card>
  );
}
