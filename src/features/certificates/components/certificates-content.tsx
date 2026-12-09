import { CertificatesHeader } from "./certificates-header";
import { CertificateTypesGrid } from "./certificate-types-grid";
import { CertificateEligibility } from "./certificate-eligibility";

export function CertificatesContent() {
  return (
    <div className="space-y-8">
      <CertificatesHeader />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Certificate Types</h2>

        <CertificateTypesGrid />
      </section>

      <section>
        <CertificateEligibility />
      </section>
    </div>
  );
}
