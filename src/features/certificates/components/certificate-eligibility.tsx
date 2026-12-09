import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

const eligibilityRules = [
  {
    title: "Conference Certificate",
    description:
      "Available to participants who are eligible for the conference.",
    status: "Configuration pending",
  },
  {
    title: "Workshop Certificate",
    description: "Available to participants who are eligible for the workshop.",
    status: "Configuration pending",
  },
];

export function CertificateEligibility() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Certificate Eligibility</CardTitle>
        <CardDescription>
          Overview of certificate eligibility requirements.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {eligibilityRules.map((rule) => (
          <div
            key={rule.title}
            className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <h3 className="text-sm font-semibold">{rule.title}</h3>

              <p className="text-sm text-muted-foreground">
                {rule.description}
              </p>
            </div>

            <Badge variant="secondary">{rule.status}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
