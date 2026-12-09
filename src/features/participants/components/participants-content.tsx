import { ParticipantsHeader } from "./participants-header";
import { ParticipantsToolbar } from "./participants-toolbar";
import { ParticipantsTable } from "./participants-table";

export function ParticipantsContent() {
  return (
    <div className="space-y-6">
      <ParticipantsHeader />

      <ParticipantsToolbar />

      <ParticipantsTable />
    </div>
  );
}
