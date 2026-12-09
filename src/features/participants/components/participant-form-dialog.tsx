"use client";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  createParticipant,
  updateParticipant,
  type CreateParticipantInput,
  type Participant,
} from "@/services/participant.service";

interface ParticipantFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  participant?: Participant | null;
}

const initialForm: CreateParticipantInput = {
  name: "",
  mobile: "",
  email: "",
  category: "Delegate",
  conferenceEligible: true,
  workshopEligible: false,
  presentationTitle: "",
};

export function ParticipantFormDialog({
  open,
  onOpenChange,
  onSuccess,
  participant = null,
}: ParticipantFormDialogProps) {
  const [form, setForm] = useState<CreateParticipantInput>(() => {
    if (participant) {
      return {
        name: participant.name,
        mobile: participant.mobile,
        email: participant.email ?? "",
        category: participant.category,
        conferenceEligible: participant.conferenceEligible,
        workshopEligible: participant.workshopEligible,
        presentationTitle: participant.presentationTitle ?? "",
      };
    }

    return initialForm;
  });
  const [loading, setLoading] = useState(false);

  const isEditing = Boolean(participant);

  const updateField = <K extends keyof CreateParticipantInput>(
    field: K,
    value: CreateParticipantInput[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      toast.error("Please enter a valid name and 10-digit mobile number.");
      return;
    }

    if (!form.conferenceEligible && !form.workshopEligible) {
      toast.error("Select at least one certificate.");
      return;
    }

    const payload: CreateParticipantInput = {
      ...form,
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      email: form.email?.trim() || null,
      presentationTitle: form.presentationTitle?.trim() || null,
    };

    try {
      setLoading(true);

      if (participant) {
        await updateParticipant(participant.id, payload);
        toast.success("Participant updated successfully.");
      } else {
        await createParticipant(payload);
        toast.success("Participant added successfully.");
      }

      setForm(initialForm);
      onOpenChange(false);
      onSuccess();
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        typeof error.response === "object" &&
        error.response !== null &&
        "data" in error.response &&
        typeof error.response.data === "object" &&
        error.response.data !== null &&
        "message" in error.response.data &&
        typeof error.response.data.message === "string"
          ? error.response.data.message
          : `Unable to ${isEditing ? "update" : "add"} participant.`;

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!loading) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Participant" : "Add Participant"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update participant details and certificate eligibility."
              : "Enter participant details and certificate eligibility."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="participant-name">Full Name *</Label>
            <Input
              id="participant-name"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Enter full name"
              required
              maxLength={150}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="participant-mobile">Mobile Number *</Label>
            <Input
              id="participant-mobile"
              value={form.mobile}
              onChange={(event) =>
                updateField(
                  "mobile",
                  event.target.value.replace(/\D/g, "").slice(0, 10),
                )
              }
              placeholder="Enter 10-digit mobile number"
              inputMode="numeric"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="participant-email">Email</Label>
            <Input
              id="participant-email"
              type="email"
              value={form.email ?? ""}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="Enter email address"
              maxLength={150}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="participant-category">Category *</Label>
            <select
              id="participant-category"
              value={form.category}
              onChange={(event) => updateField("category", event.target.value)}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
              required
            >
              <option value="Faculty">Faculty</option>
              <option value="Delegate">Delegate</option>
            </select>
          </div>

          <div className="space-y-3">
            <Label>Certificate Eligibility *</Label>

            <label className="flex items-center gap-3 text-sm">
              <Checkbox
                checked={form.conferenceEligible}
                onCheckedChange={(checked) =>
                  updateField("conferenceEligible", checked === true)
                }
              />
              Conference Certificate
            </label>

            <label className="flex items-center gap-3 text-sm">
              <Checkbox
                checked={form.workshopEligible}
                onCheckedChange={(checked) =>
                  updateField("workshopEligible", checked === true)
                }
              />
              Workshop Certificate
            </label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="participant-presentation">Presentation Title</Label>
            <Input
              id="participant-presentation"
              value={form.presentationTitle ?? ""}
              onChange={(event) =>
                updateField("presentationTitle", event.target.value)
              }
              placeholder="Enter presentation title"
              maxLength={255}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : isEditing
                  ? "Update Participant"
                  : "Add Participant"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
