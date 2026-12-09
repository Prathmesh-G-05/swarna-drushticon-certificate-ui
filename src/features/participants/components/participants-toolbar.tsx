"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ParticipantsToolbarProps {
  search: string;
  category: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export function ParticipantsToolbar({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}: ParticipantsToolbarProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="w-full space-y-2 sm:max-w-sm">
        <Label htmlFor="participant-search">Search Participants</Label>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            id="participant-search"
            placeholder="Search by name or mobile..."
            className="pl-9"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
      </div>

      <div className="w-full space-y-2 sm:max-w-48">
        <Label>Category</Label>

        <Select
          value={category}
          onValueChange={(value) => {
            if (value !== null) {
              onCategoryChange(value);
            }
          }}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Faculty">Faculty</SelectItem>
            <SelectItem value="Delegate">Delegate</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
