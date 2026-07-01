import Link from 'next/link';
import Image from 'next/image';
import Globe from '@/components/ui/globe';
import { StarsBackground } from '@/components/ui/stars';

type HowItWorksStep = {
  title: string;
  body: string;
};

type NovelFeature = {
  title: string;
  body: string;
  size: "hero" | "supporting";
};

const howItWorksSteps: HowItWorksStep[] = [
  {
    title: "ETL",
    body: "Ingest Landsat Band 10 GeoTIFF scenes, validate metadata, and queue tiles for processing with AOI routing and priority assignment.",
  },
  {
    title: "Preprocessing",
    body: "Co-register, normalize, and prepare thermal IR tiles — handling geospatial alignment and band calibration automatically.",
  },
  {
    title: "SwinIR",
    body: "Super-resolve thermal textures to recover spatial detail before semantic analysis and colorization.",
  },
  {
    title: "SegFormer",
    body: "Generate per-pixel semantic masks that guide physically grounded color assignment across land-cover classes.",
  },
  {
    title: "Pix2PixHD",
    body: "Map IR signatures to spectrally consistent RGB colors using semantic guidance and physics-anchored constraints.",
  },
  {
    title: "Confidence Engine",
    body: "Compute per-pixel trust scores from SegFormer entropy and spectral-physics residuals — no extra model, just math on existing outputs.",
  },
  {
    title: "Post-processing / Evaluation",
    body: "Route results to the dashboard, flag low-confidence tiles, and trigger flood-response or agentic review when thresholds are breached.",
  },
];

const novelFeatures: NovelFeature[] = [
  {
    size: "hero",
    title: "Pixel-Level Confidence Engine",
    body: "Deterministic per-pixel trust scores from SegFormer's classification entropy and Pix2PixHD's spectral-physics residual. Near-zero added compute — no new model, just math on outputs already in memory.",
  },
  {
    size: "hero",
    title: "Agentic Closed-Loop Control",
    body: "A self-auditing agent monitors drift and anomalies and can recommend retraining or rollback — but every production change requires a signed, human-approved token. Never autonomous.",
  },
  {
    size: "supporting",
    title: "Physics-Guided Spectral Consistency",
    body: "Enforces NDVI, MNDWI, and NDBI constraints during training and inference. Vegetation stays green. Water stays blue.",
  },
  {
    size: "supporting",
    title: "Flood Inundation Extent Mapping",
    body: "An architecturally independent module that turns colorized output into confidence-bound inundation area, land-cover breakdown, and severity classification.",
  },
  {
    size: "supporting",
    title: "Detection-Guided Loss",
    body: "A frozen YOLOv11 oracle directly optimizes colorization for downstream object-detection accuracy, not just visual fidelity.",
  },
  {
    size: "supporting",
    title: "Sovereign-Ready Deployment",
    body: "Every layer of the stack has a drop-in ISRO-grade alternative, deployable on approved government infrastructure without re-architecting.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 min-h-[80vh]">
        <StarsBackground className="absolute inset-0 z-0 bg-transparent" />
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div>
              <h1 className="text-6xl lg:text-8xl font-black tracking-tighter text-white mb-6" style={{ fontFamily: "var(--font-outfit), sans-serif" }}>
                VARNAMAYA
              </h1>
              <h2 className="text-2xl lg:text-3xl text-[var(--color-brand-accent)] font-medium tracking-tight mb-6">
                AI-Powered Infrared-to-Color Satellite Intelligence
              </h2>
              <p className="text-lg text-[var(--color-brand-text-secondary)] leading-relaxed max-w-xl">
                An end-to-end AI framework that enhances, colorizes, and semantically analyzes Landsat 8/9 thermal IR data — built for ISRO BAH 2026.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/new-analysis" className="px-8 py-4 bg-[var(--color-brand-accent)] text-black font-bold rounded-full hover:bg-[var(--color-brand-accent)]/90 hover:shadow-[0_0_20px_rgba(155,255,58,0.4)] transition-all flex items-center justify-center">
                Launch Demo
              </Link>
              <Link href="/dashboard" className="px-8 py-4 bg-[#111111] border border-[#333333] text-white font-bold rounded-full hover:bg-[#222222] transition-all">
                Flood Analysis (Beta)
              </Link>
              <Link href="/architecture" className="px-8 py-4 bg-[#111111] border border-[#333333] text-white font-bold rounded-full hover:bg-[#222222] transition-all hidden sm:inline-flex">
                View Architecture
              </Link>
            </div>
          </div>
          <div className="relative h-[400px] lg:h-[500px] w-full rounded-xl overflow-hidden flex items-center justify-center p-4">
            <Globe />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 container mx-auto px-4">
        <h3 className="text-3xl font-heading font-bold text-center mb-16">How It Works</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {howItWorksSteps.map((item, i) => (
            <div key={item.title} className="bg-[var(--color-brand-card)] p-8 rounded-xl border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent)] transition-colors group h-full flex flex-col">
              <span className="text-xs font-mono text-[var(--color-brand-accent)] mb-3">{String(i + 1).padStart(2, '0')}</span>
              <h4 className="text-xl font-bold mb-4">{item.title}</h4>
              <p className="text-[var(--color-brand-text-secondary)] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Novel Features */}
      <section className="bg-[var(--color-brand-card)]/50 py-24">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-heading font-bold text-center mb-16">Novel Features</h3>
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {novelFeatures
                .filter((item) => item.size === "hero")
                .map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col gap-3 bg-[var(--color-brand-secondary)] p-10 rounded-xl border border-[var(--color-brand-accent)]/35 shadow-[0_0_0_1px_rgba(155,255,58,0.08)]"
                  >
                    <h4 className="text-2xl font-bold">{item.title}</h4>
                    <p className="text-[var(--color-brand-text-secondary)] leading-relaxed">{item.body}</p>
                  </div>
                ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
              {novelFeatures
                .filter((item) => item.size === "supporting")
                .map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col gap-2 bg-[var(--color-brand-secondary)] p-6 rounded-xl border border-[var(--color-brand-accent)]/35 shadow-[0_0_0_1px_rgba(155,255,58,0.08)] h-full"
                  >
                    <h4 className="text-lg font-bold">{item.title}</h4>
                    <p className="text-[var(--color-brand-text-secondary)]">{item.body}</p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="pb-24 container mx-auto px-4 text-center">
        <div className="bg-[var(--color-brand-card)] p-8 rounded-xl border border-[var(--color-brand-border)] inline-block w-full">
           <h4 className="text-sm font-mono text-[var(--color-brand-text-secondary)] mb-6 uppercase tracking-widest">Powered By</h4>
           <div className="flex flex-wrap justify-center gap-3">
              {["PyTorch", "SwinIR", "SegFormer", "Pix2PixHD", "FastAPI", "GDAL", "Rasterio", "Weights & Biases", "Docker", "ONNX"].map(tech => (
                <span key={tech} className="px-4 py-2 bg-[var(--color-brand-secondary)] border border-[var(--color-brand-border)] rounded-full text-sm font-medium">
                  {tech}
                </span>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
}
