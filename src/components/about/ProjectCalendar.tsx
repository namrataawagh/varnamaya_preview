"use client";

import * as React from "react";
import { Calendar } from "@/components/ui/calendar";

const julyFirst = new Date(2026, 6, 1);

export function ProjectCalendar() {
  const [date, setDate] = React.useState<Date | undefined>(julyFirst);

  return (
    <div className="h-fit w-fit rounded-xl border border-[var(--color-brand-border)] bg-black">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={julyFirst}
        startMonth={julyFirst}
        endMonth={new Date(2026, 7, 31)}
      />
    </div>
  );
}
