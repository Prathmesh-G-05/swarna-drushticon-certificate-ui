import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function AccountInformation() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Information</CardTitle>

        <CardDescription>
          View the administrator account information.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="admin-name">
            Admin Name
          </Label>

          <Input
            id="admin-name"
            placeholder="Admin name will appear here"
            readOnly
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="admin-email">
            Admin Email
          </Label>

          <Input
            id="admin-email"
            placeholder="Admin email will appear here"
            readOnly
          />
        </div>

        <p className="text-xs text-muted-foreground">
          Account information will be loaded from the authenticated admin profile.
        </p>
      </CardContent>
    </Card>
  );
}