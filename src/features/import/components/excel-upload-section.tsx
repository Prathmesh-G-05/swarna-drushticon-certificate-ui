"use client";

import { useRef } from "react";
import { Upload, FileSpreadsheet } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

interface ExcelUploadSectionProps {
  onFileSelect: (file: File) => void;
  loading?: boolean;
  selectedFileName?: string;
}

export function ExcelUploadSection({
  onFileSelect,
  loading = false,
  selectedFileName,
}: ExcelUploadSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    onFileSelect(file);

    // Same file पुन्हा select करता यावी.
    event.target.value = "";
  };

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
            Supported format: .xlsx (Maximum 5 MB)
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx"
            className="hidden"
            onChange={handleFileChange}
            disabled={loading}
          />

          <Button
            type="button"
            className="mt-5"
            disabled={loading}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="mr-2 size-4" />
            {loading ? "Uploading..." : "Choose Excel File"}
          </Button>

          {selectedFileName ? (
            <p className="mt-3 text-sm font-medium text-primary">
              Selected: {selectedFileName}
            </p>
          ) : (
            <p className="mt-3 text-xs text-muted-foreground">
              Select an .xlsx file to generate import preview.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
