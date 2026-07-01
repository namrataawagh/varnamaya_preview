import Link from "next/link";
import { Satellite } from "lucide-react";

const TECH_STACK = [
  "SwinIR",
  "SegFormer",
  "Pix2PixHD",
  "Rasterio",
  "GDAL",
  "PyTorch",
  "Landsat 8/9",
] as const;

export default function Footer() {
  return (
    <footer className="w-full border-t border-[var(--color-brand-border)] bg-[var(--color-brand-secondary)] py-8 mt-12">
      <div className="container mx-auto px-4 space-y-6">
        <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-4 max-w-3xl mx-auto">
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-3 text-center">
            Framework
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs border border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)] bg-[var(--color-brand-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Satellite className="w-5 h-5 text-[var(--color-brand-text-secondary)]" />
            <span className="font-heading font-bold text-lg text-[var(--color-brand-text-secondary)]">वर्ण</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[var(--color-brand-text-secondary)]">
            <Link href="/new-analysis" className="hover:text-[var(--color-brand-accent)] transition-colors">
              Colorization
            </Link>
            <Link href="/dashboard" className="hover:text-[var(--color-brand-accent)] transition-colors">
              Flood Analysis
            </Link>
            <Link href="/results" className="hover:text-[var(--color-brand-accent)] transition-colors">
              Metrics
            </Link>
            <Link href="/architecture" className="hover:text-[var(--color-brand-accent)] transition-colors">
              Architecture
            </Link>
            <Link href="/about" className="hover:text-[var(--color-brand-accent)] transition-colors">
              About
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
