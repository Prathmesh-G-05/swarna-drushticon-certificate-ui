import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ParticipantsHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Participants</h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage and view registered participants.
        </p>
      </div>

      <Button disabled>
        <UserPlus className="mr-2 size-4" />
        Add Participant
      </Button>
    </div>
  );
}
