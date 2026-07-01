"use client";

import * as React from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton as DayButtonType,
} from "react-day-picker";

import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function DayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButtonType>) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-md text-sm font-normal transition-colors focus-visible:outline-none",
        modifiers.outside
          ? "text-[var(--color-brand-text-secondary)]/40"
          : "text-[var(--color-brand-text-primary)]",
        modifiers.selected
          ? "bg-white font-medium text-black hover:bg-white hover:text-black"
          : "hover:bg-white/10",
        className
      )}
      {...props}
    />
  );
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "dropdown",
  formatters,
  components,
  ...props
}: CalendarProps) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      className={cn("h-auto p-3", className)}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString("default", { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn("relative flex flex-col", defaultClassNames.months),
        month: cn("flex flex-col gap-2", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 z-10 flex items-center justify-between",
          defaultClassNames.nav
        ),
        button_previous: cn(
          "inline-flex size-7 items-center justify-center rounded-md text-[var(--color-brand-text-primary)] opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none disabled:opacity-30",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          "inline-flex size-7 items-center justify-center rounded-md text-[var(--color-brand-text-primary)] opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none disabled:opacity-30",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-7 items-center justify-center px-7",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative inline-flex items-center gap-0.5 rounded-md has-focus:ring-1 has-focus:ring-[var(--color-brand-border)]",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 cursor-pointer opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "pointer-events-none select-none font-medium text-[var(--color-brand-text-primary)]",
          captionLayout === "label"
            ? "text-sm"
            : "flex h-7 items-center gap-0.5 text-sm [&>svg]:size-3.5 [&>svg]:opacity-50",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn(defaultClassNames.weekdays),
        weekday: cn(
          "w-9 p-0 text-center text-[0.8rem] font-normal text-[var(--color-brand-text-secondary)]",
          defaultClassNames.weekday
        ),
        weeks: cn(defaultClassNames.weeks),
        week: cn(defaultClassNames.week),
        day: cn("w-9 p-0 text-center", defaultClassNames.day),
        selected: cn("bg-transparent", defaultClassNames.selected),
        day_button: cn(defaultClassNames.day_button),
        outside: cn(defaultClassNames.outside),
        disabled: cn("opacity-30", defaultClassNames.disabled),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        DayButton,
        Chevron: ({ className, orientation, ...chevronProps }) => {
          if (orientation === "left") {
            return <ChevronLeft className={cn("size-4", className)} {...chevronProps} />;
          }
          if (orientation === "right") {
            return <ChevronRight className={cn("size-4", className)} {...chevronProps} />;
          }
          return <ChevronDown className={cn("size-3.5 opacity-50", className)} {...chevronProps} />;
        },
        ...components,
      }}
      {...props}
    />
  );
}

Calendar.displayName = "Calendar";

export { Calendar };
