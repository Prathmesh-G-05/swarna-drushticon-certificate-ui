import { Upload, FileSpreadsheet } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

export function ExcelUploadSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Excel File</CardTitle>

        <CardDescription>
          Select an Excel spreadsheet containing participant records.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <FileSpreadsheet className="size-7" />
          </div>

          <h3 className="font-semibold">Upload participant spreadsheet</h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Supported formats: .xlsx, .xls
          </p>

          <Button className="mt-5" disabled>
            <Upload className="mr-2 size-4" />
            Choose Excel File
          </Button>

          <p className="mt-3 text-xs text-muted-foreground">
            File upload will be enabled after API integration.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
