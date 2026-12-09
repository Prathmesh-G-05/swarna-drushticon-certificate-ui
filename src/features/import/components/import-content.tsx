import { ImportHeader } from "./import-header";
import { ExcelUploadSection } from "./excel-upload-section";
import { ImportInstructions } from "./import-instructions";
import { ImportSummary } from "./import-summary";
import { ImportPreview } from "./import-preview";

export function ImportContent() {
  return (
    <div className="space-y-8">
      <ImportHeader />

      <div className="grid gap-6 lg:grid-cols-2">
        <ExcelUploadSection />
        <ImportInstructions />
      </div>

      <ImportSummary />

      <ImportPreview />
    </div>
  );
}
