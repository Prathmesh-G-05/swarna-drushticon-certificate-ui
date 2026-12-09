
"use client";

import { useState } from "react";
import { toast } from "sonner";

import { ImportHeader } from "./import-header";
import { ExcelUploadSection } from "./excel-upload-section";
import { ImportInstructions } from "./import-instructions";
import { ImportSummary } from "./import-summary";
import { ImportPreview } from "./import-preview";

import {
  previewParticipantImport,
  confirmParticipantImport,
} from "@/services/participant-import.service";

import type {
  ParticipantImportPreview,
  ParticipantImportResult,
} from "@/services/participant-import.service";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ImportContent() {
  const [preview, setPreview] =
    useState<ParticipantImportPreview | null>(null);

  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const [selectedFileName, setSelectedFileName] = useState("");

  const [importResult, setImportResult] =
    useState<ParticipantImportResult | null>(null);

  // Excel Preview API
  const handleFileSelect = async (file: File) => {
    if (!file.name.toLowerCase().endsWith(".xlsx")) {
      toast.error("Only .xlsx files are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must not exceed 5 MB.");
      return;
    }

    try {
      setLoading(true);
      setPreview(null);
      setImportResult(null);
      setSelectedFileName(file.name);

      const result = await previewParticipantImport(file);

      setPreview(result);

      toast.success("Excel preview generated successfully.");
    } catch (error) {
      setSelectedFileName("");

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to generate Excel preview.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Confirm Import API
  const handleConfirmImport = async () => {
    if (!preview || confirming) return;

    try {
      setConfirming(true);

      const result = await confirmParticipantImport(preview.batchId);

      setImportResult(result);

      toast.success("Participant import completed successfully.");

      setPreview(null);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to confirm participant import.",
      );
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="space-y-8">
      <ImportHeader />

      <div className="grid gap-6 lg:grid-cols-2">
        <ExcelUploadSection
          onFileSelect={handleFileSelect}
          loading={loading || confirming}
          selectedFileName={selectedFileName}
        />

        <ImportInstructions />
      </div>

      {preview && (
        <>
          <ImportSummary summary={preview.summary} />

          <ImportPreview
            rows={preview.rows}
            onConfirm={handleConfirmImport}
            confirming={confirming}
          />
        </>
      )}

      {importResult && (
        <Card>
          <CardHeader>
            <CardTitle>Import Completed Successfully</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">
                  Total Rows
                </p>
                <p className="mt-2 text-2xl font-bold tabular-nums">
                  {importResult.totalRows}
                </p>
              </div>

              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">
                  Imported Rows
                </p>
                <p className="mt-2 text-2xl font-bold tabular-nums">
                  {importResult.importedRows}
                </p>
              </div>

              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">
                  Merged Rows
                </p>
                <p className="mt-2 text-2xl font-bold tabular-nums">
                  {importResult.mergedRows}
                </p>
              </div>

              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">
                  Skipped Rows
                </p>
                <p className="mt-2 text-2xl font-bold tabular-nums">
                  {importResult.skippedRows}
                </p>
              </div>

              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">
                  Conflict Rows
                </p>
                <p className="mt-2 text-2xl font-bold tabular-nums">
                  {importResult.conflictRows}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
