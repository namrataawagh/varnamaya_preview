export default function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-[10px] text-[var(--color-brand-text-secondary)]">
      <span className={`w-2 h-2 rounded-full shrink-0 ${color}`} />
      <span>{label}</span>
    </div>
  );
}
