import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

const requiredColumns = ["Name", "Mobile", "Category", "Participation"];

const optionalColumns = ["Email", "Presentation Title"];

export function ImportInstructions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Excel File Requirements</CardTitle>

        <CardDescription>
          Make sure your spreadsheet contains the following columns.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Required Columns</h3>

            <Badge>Required</Badge>
          </div>

          <div className="flex flex-wrap gap-2">
            {requiredColumns.map((column) => (
              <Badge key={column} variant="secondary">
                {column}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Optional Columns</h3>

            <Badge variant="outline">Optional</Badge>
          </div>

          <div className="flex flex-wrap gap-2">
            {optionalColumns.map((column) => (
              <Badge key={column} variant="outline">
                {column}
              </Badge>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-muted p-4">
          <p className="text-sm text-muted-foreground">
            Category: Faculty or Delegate. Participation: Conference, Workshop
            or Both.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
