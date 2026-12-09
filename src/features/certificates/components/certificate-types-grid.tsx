import { Award, Presentation } from "lucide-react";

import { CertificateTypeCard } from "./certificate-type-card";

export function CertificateTypesGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <CertificateTypeCard
        title="Conference Certificate"
        description="Certificate for conference participation."
        icon={Award}
      />

      <CertificateTypeCard
        title="Workshop Certificate"
        description="Certificate for workshop participation."
        icon={Presentation}
      />
    </div>
  );
}
