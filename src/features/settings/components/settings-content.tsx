import { SettingsHeader } from "./settings-header";
import { GeneralSettings } from "./general-settings";
import { CertificateSettings } from "./certificate-settings";
import { AccountInformation } from "./account-information";

export function SettingsContent() {
  return (
    <div className="space-y-8">
      <SettingsHeader />

      <div className="grid gap-6 xl:grid-cols-2">
        <GeneralSettings />
        <CertificateSettings />
      </div>

      <AccountInformation />
    </div>
  );
}
