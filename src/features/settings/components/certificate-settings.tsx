import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function CertificateSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Certificate Settings</CardTitle>

        <CardDescription>
          Configure the basic certificate generation preferences.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="conference-certificate">Conference Certificate</Label>

          <Input id="conference-certificate" value="Conference" readOnly />
        </div>

        <div className="space-y-2">
          <Label htmlFor="workshop-certificate">Workshop Certificate</Label>

          <Input id="workshop-certificate" value="Workshop" readOnly />
        </div>

        <p className="text-xs text-muted-foreground">
          Certificate configuration will be editable after backend integration.
        </p>
      </CardContent>
    </Card>
  );
}
