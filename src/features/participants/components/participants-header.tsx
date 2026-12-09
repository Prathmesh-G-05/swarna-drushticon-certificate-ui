
"use client";

import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ParticipantsHeaderProps {
  onAddParticipant: () => void;
}

export function ParticipantsHeader({
  onAddParticipant,
}: ParticipantsHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Participants</h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage and view registered participants.
        </p>
      </div>

      <Button onClick={onAddParticipant}>
        <UserPlus className="mr-2 size-4" />
        Add Participant
      </Button>
    </div>
  );
}
