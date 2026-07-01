import {
  ArrowDown,
  ImageIcon,
  Settings,
  Sparkles,
  Layers,
  Palette,
  ScanSearch,
  Map,
  XCircle,
} from "lucide-react";

const PIPELINE_MODULES = [
  {
    icon: ImageIcon,
    name: "Input IR",
    purpose: "Landsat 8/9 Band 10 thermal infrared GeoTIFF ingestion.",
  },
  {
    icon: Settings,
    name: "Preprocessing",
    purpose: "Radiometric normalization, tiling, and geospatial alignment.",
  },
  {
    icon: Sparkles,
    name: "SwinIR",
    purpose: "Image Super Resolution — enhances edges and spatial details.",
  },
  {
    icon: Layers,
    name: "SegFormer",
    purpose: "Semantic Segmentation — pixel-wise land-cover guidance for colorization.",
  },
  {
    icon: Palette,
    name: "Pix2PixHD",
    purpose: "IR → RGB Translation — high-fidelity cross-modal color reconstruction.",
  },
  {
    icon: ScanSearch,
    name: "Pixel Confidence Estimation",
    purpose: "Uncertainty calibration from entropy and spectral-physics residual.",
  },
  {
    icon: ImageIcon,
    name: "Enhanced RGB Reconstruction",
    purpose: "Final colorized output with georeferencing preserved.",
  },
  {
    icon: Map,
    name: "Flood Analysis",
    purpose: "Optional downstream inundation mapping on enhanced RGB imagery.",
    optional: true,
  },
] as const;

export default function Architecture() {
  return (
    <div className="container mx-auto px-4 pt-32 pb-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Framework Architecture</h1>
        <p className="text-xl text-[var(--color-brand-text-secondary)]">
          End-to-end modular pipeline for satellite IR colorization.
        </p>
      </div>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-8">AI Pipeline</h2>
        <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-6 md:p-8 max-w-2xl mx-auto">
          {PIPELINE_MODULES.map((module, index) => {
            const Icon = module.icon;
            const isLast = index === PIPELINE_MODULES.length - 1;

            return (
              <div key={module.name}>
                <div
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-transform hover:-translate-y-0.5 ${
                    "optional" in module && module.optional
                      ? "border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]/30 border-dashed"
                      : "border-[var(--color-brand-accent)]/20 bg-[var(--color-brand-primary)]"
                  }`}
                >
                  <span className="flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-card)] shrink-0">
                    <Icon className="w-5 h-5 text-[var(--color-brand-accent)]" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold">{module.name}</h3>
                      {"optional" in module && module.optional ? (
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)]">
                          Optional
                        </span>
                      ) : null}
                    </div>
                    <p className="text-sm text-[var(--color-brand-text-secondary)] mt-1">{module.purpose}</p>
                  </div>
                </div>
                {!isLast ? (
                  <div className="flex justify-center py-2">
                    <ArrowDown className="w-4 h-4 text-[var(--color-brand-accent)]" />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-8">Novel Contributions</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Pixel-Level Confidence Engine",
              desc: "Deterministic per-pixel trust scores from SegFormer's classification entropy and Pix2PixHD's spectral-physics residual. Near-zero added compute — no new model, just math on outputs already in memory.",
            },
            {
              title: "Physics-Guided Spectral Consistency",
              desc: "Enforces NDVI, MNDWI, and NDBI constraints during training and inference. Vegetation stays green. Water stays blue.",
              code: "NDVI = (Band5 - Band4) / (Band5 + Band4)\nMNDWI = (Band3 - Band6) / (Band3 + Band6)\nNDBI = (Band6 - Band5) / (Band6 + Band5)",
            },
            {
              title: "Detection-Guided Loss (Round 2)",
              desc: "Frozen YOLOv11 acts as training oracle, directly optimizing colorization for downstream object detection accuracy.",
            },
            {
              title: "Sovereign-Ready Deployment",
              desc: "Every layer of the stack has a drop-in ISRO-grade alternative, deployable on approved government infrastructure without re-architecting.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] rounded-xl p-6 relative transition-transform hover:-translate-y-0.5"
            >
              <div className="absolute top-4 right-4 bg-[var(--color-brand-accent)]/20 text-[var(--color-brand-accent)] text-xs font-bold px-2 py-1 rounded">
                NOVEL
              </div>
              <h3 className="text-xl font-bold mb-3 pr-16">{item.title}</h3>
              <p className="text-[var(--color-brand-text-secondary)] mb-4">{item.desc}</p>
              {item.code ? (
                <pre className="bg-[var(--color-brand-primary)] p-4 rounded text-xs text-green-400 font-mono overflow-x-auto">
                  {item.code}
                </pre>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-3">Beyond Core Scope</h2>
        <p className="text-sm text-[var(--color-brand-text-secondary)] mb-8 max-w-3xl">
          Applied extensions built on top of the core colorization pipeline — not required for SR→RGB inference.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Flood Inundation Extent Mapping",
              desc: "An architecturally independent module that turns colorized output into confidence-bound inundation area, land-cover breakdown, and severity classification.",
            },
            {
              title: "Agentic Closed-Loop Control",
              desc: "A self-auditing agent monitors drift and anomalies and can recommend retraining or rollback — but every production change requires a signed, human-approved token. Never autonomous.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-[var(--color-brand-secondary)] border border-[var(--color-brand-border)] rounded-xl p-5 transition-transform hover:-translate-y-0.5"
            >
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--color-brand-text-secondary)]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-8">Why Not Alternatives</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--color-brand-card)] border-b border-[var(--color-brand-border)]">
                <th className="p-4 font-bold">Alternative</th>
                <th className="p-4 font-bold">Why Not Selected</th>
              </tr>
            </thead>
            <tbody>
              {[
                { alt: "CycleGAN", reason: "Poor spatial coherence; hallucinates non-existent objects." },
                { alt: "ESRGAN", reason: "Focuses only on super-resolution, cannot perform cross-modal mapping." },
                { alt: "HAT", reason: "Too computationally expensive for < 2s inference requirement." },
                { alt: "DeepLabV3+", reason: "Semantic masking only; no generative capabilities for RGB." },
                { alt: "Diffusion Models", reason: "Inference takes > 10s per tile; stochasticity reduces geographic fidelity." },
              ].map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-[var(--color-brand-border)] hover:bg-[var(--color-brand-card)]/50 transition-colors"
                >
                  <td className="p-4 font-mono text-sm">{row.alt}</td>
                  <td className="p-4 text-[var(--color-brand-text-secondary)] flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-[var(--color-brand-error)] shrink-0" />
                    {row.reason}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-heading font-bold mb-8">Tech Stack</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { layer: "Geospatial Layer", techs: ["GDAL", "Rasterio", "rioxarray", "NumPy"] },
            { layer: "Enhancement Layer", techs: ["SwinIR", "OpenCV", "Albumentations"] },
            { layer: "Colorization Layer", techs: ["Pix2PixHD", "ResNet-34", "SegFormer"] },
            { layer: "Loss Layer", techs: ["VGG16", "YOLOv11", "Custom Spectral Loss"] },
            { layer: "Evaluation Layer", techs: ["TorchMetrics", "pytorch-fid", "LPIPS"] },
            { layer: "Deployment Layer", techs: ["FastAPI", "Next.js", "Docker", "ONNX"] },
          ].map((group, i) => (
            <div
              key={i}
              className="bg-[var(--color-brand-card)] p-6 rounded-xl border border-[var(--color-brand-border)] transition-transform hover:-translate-y-0.5"
            >
              <h3 className="font-bold text-[var(--color-brand-accent)] mb-4">{group.layer}</h3>
              <ul className="space-y-2">
                {group.techs.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-[var(--color-brand-text-secondary)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-text-secondary)]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
