import { ReactNode } from "react";

interface WorkflowPageProps {
  title: string;
  subtitle: string;
  badge?: string;
  infoBanner?: ReactNode;
  leftPanel: ReactNode;
  rightPanel: ReactNode;
  bottomPanel?: ReactNode;
}

export default function WorkflowPage({
  title,
  subtitle,
  badge,
  infoBanner,
  leftPanel,
  rightPanel,
  bottomPanel,
}: WorkflowPageProps) {
  return (
    <div className="container mx-auto px-4 py-8 pt-32 pb-16">
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-heading font-bold">{title}</h1>
            {badge ? (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-[var(--color-brand-warning)]/40 bg-[var(--color-brand-warning)]/10 text-[var(--color-brand-warning)]">
                {badge}
              </span>
            ) : null}
          </div>
          <p className="text-sm text-[var(--color-brand-text-secondary)] mt-2">{subtitle}</p>
        </div>
      </div>

      {infoBanner ? <div className="mb-6">{infoBanner}</div> : null}

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">{leftPanel}</div>
        <div className="lg:col-span-7 space-y-6">{rightPanel}</div>
      </div>

      {bottomPanel ? <div className="mt-8">{bottomPanel}</div> : null}
    </div>
  );
}
