"use client";

import Image from "next/image";
import { CheckCircle2, AlertCircle } from "lucide-react";
import ReactCompareImage from "react-compare-image";

const CALIBRATION_BUCKETS = [
  { label: "< 0.45 (flagged)", pct: 12, color: "bg-[var(--color-brand-error)]" },
  { label: "0.45–0.65", pct: 18, color: "bg-[var(--color-brand-warning)]" },
  { label: "0.65–0.85", pct: 38, color: "bg-[var(--color-brand-accent)]/70" },
  { label: "0.85–1.0", pct: 32, color: "bg-[var(--color-brand-success)]" },
];

const METRICS = [
  {
    label: "PSNR",
    target: "28–32 dB",
    value: "31.4",
    met: true,
    explanation: "Measures reconstruction fidelity. Higher is better.",
  },
  {
    label: "SSIM",
    target: "≥ 0.82",
    value: "0.86",
    met: true,
    explanation: "Measures structural similarity. Higher is better.",
  },
  {
    label: "FID",
    target: "< 35",
    value: "42.1",
    met: false,
    explanation: "Measures realism. Lower is better.",
  },
  {
    label: "LPIPS",
    target: "< 0.18",
    value: "0.14",
    met: true,
    explanation: "Measures perceptual similarity. Lower is better.",
  },
];

const INFERENCE_STATS = [
  { label: "Tile Resolution", value: "512×512" },
  { label: "Inference Time", value: "1.24 s" },
  { label: "GPU", value: "RTX 4090" },
  { label: "Framework", value: "PyTorch" },
  { label: "Model Size", value: "842 MB" },
];

const VALIDATION_GRID = [
  { title: "Input IR", src: "/raw_ir.png", note: "No hallucinations" },
  { title: "Enhanced RGB Reconstruction", src: "/colorized_rgb.png", note: "Sharper edges" },
  { title: "Semantic Land-Cover Map", src: "/semantic_mask.png", note: "Semantic consistency" },
  { title: "Pixel Confidence Estimation", src: "/confidence_map.png", note: "Uncertainty flagged" },
];

export default function Results() {
  return (
    <div className="container mx-auto px-4 pt-32 pb-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Model Metrics</h1>
        <p className="text-xl text-[var(--color-brand-text-secondary)]">
          PSNR, SSIM, FID benchmarks, inference timing, and confidence calibration.
        </p>
      </div>

      <section className="mb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {METRICS.map((m) => (
          <div
            key={m.label}
            className="bg-[var(--color-brand-card)] p-6 rounded-xl border border-[var(--color-brand-border)] flex flex-col transition-transform hover:-translate-y-0.5 h-full"
          >
            <h3 className="font-mono text-[var(--color-brand-text-secondary)] mb-1">{m.label}</h3>
            <p className="text-xs text-[var(--color-brand-text-secondary)] mb-3 min-h-[2.5rem]">{m.explanation}</p>
            <div className="text-3xl font-bold mb-4">{m.value}</div>
            {m.met ? (
              <div className="flex items-center gap-1 text-xs font-bold text-[var(--color-brand-success)] bg-[var(--color-brand-success)]/10 px-3 py-1 rounded-full mt-auto w-fit">
                <CheckCircle2 className="w-4 h-4" /> Target Met
              </div>
            ) : (
              <div className="flex items-center gap-1 text-xs font-bold text-[var(--color-brand-warning)] bg-[var(--color-brand-warning)]/10 px-3 py-1 rounded-full mt-auto w-fit">
                <AlertCircle className="w-4 h-4" /> In Progress
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-3">Inference Statistics</h2>
        <p className="text-sm text-[var(--color-brand-text-secondary)] mb-6">
          Production inference profile on held-out Landsat 8/9 tiles.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {INFERENCE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[var(--color-brand-card)] p-4 rounded-xl border border-[var(--color-brand-border)]"
            >
              <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)]">
                {stat.label}
              </p>
              <p className="text-lg font-bold font-mono mt-1">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-3">Visual Validation</h2>
        <p className="text-sm text-[var(--color-brand-text-secondary)] mb-6">
          Inspect outputs for hallucinations, semantic consistency, and edge fidelity — as required by the problem
          statement.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {VALIDATION_GRID.map((item) => (
            <div
              key={item.title}
              className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-3 flex flex-col h-full"
            >
              <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-2 truncate">
                {item.title}
              </p>
              <div className="relative flex-1 min-h-[140px] rounded-lg border border-[var(--color-brand-border)] overflow-hidden bg-black/20">
                <Image src={item.src} alt={item.title} fill className="object-contain p-1" />
              </div>
              <p className="text-[10px] text-[var(--color-brand-accent)] mt-2">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-8">Ablation Study</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--color-brand-card)] border-b border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)] text-sm">
                <th className="p-4 font-medium">Experiment</th>
                <th className="p-4 font-medium">PSNR ↑</th>
                <th className="p-4 font-medium">SSIM ↑</th>
                <th className="p-4 font-medium">LPIPS ↓</th>
                <th className="p-4 font-medium">FID ↓</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "E1 Baseline (Pix2PixHD only)", psnr: "24.12", ssim: "0.68", lpips: "0.28", fid: "65.4" },
                { name: "E2 + SwinIR", psnr: "26.45", ssim: "0.74", lpips: "0.22", fid: "54.2" },
                { name: "E3 + Encoder", psnr: "28.10", ssim: "0.79", lpips: "0.19", fid: "48.7" },
                { name: "E4 + SegFormer", psnr: "29.85", ssim: "0.83", lpips: "0.16", fid: "45.1" },
                { name: "E5 + Spectral Loss", psnr: "30.90", ssim: "0.85", lpips: "0.15", fid: "43.8" },
                { name: "E6 Full MVP", psnr: "31.42", ssim: "0.86", lpips: "0.14", fid: "42.1" },
                { name: "E7 + Confidence Calibration", psnr: "31.38", ssim: "0.86", lpips: "0.14", fid: "42.3" },
              ].map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-[var(--color-brand-border)] hover:bg-[var(--color-brand-card)]/50 transition-colors"
                >
                  <td
                    className={`p-4 font-medium border-l-4 ${i === 6 ? "border-[var(--color-brand-accent)]" : "border-transparent"}`}
                  >
                    {row.name}
                  </td>
                  <td className="p-4 font-mono">{row.psnr}</td>
                  <td className="p-4 font-mono">{row.ssim}</td>
                  <td className="p-4 font-mono">{row.lpips}</td>
                  <td className="p-4 font-mono">{row.fid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-8">Confidence Calibration (E7)</h2>
        <div className="bg-[var(--color-brand-card)] p-8 rounded-xl border border-[var(--color-brand-border)] max-w-4xl mx-auto">
          <p className="text-sm text-[var(--color-brand-text-secondary)] mb-6">
            Scores derived from SegFormer entropy and spectral-physics residual; flags correlate with analyst overrides
            on held-out tiles.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {[
              { label: "ECE", value: "0.06", sub: "Expected Calibration Error" },
              { label: "Flag precision @ 0.45", value: "87%", sub: "Low-confidence threshold" },
              { label: "Review agreement", value: "91%", sub: "Analyst override correlation" },
            ].map((m) => (
              <div
                key={m.label}
                className="text-center p-4 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-secondary)]"
              >
                <p className="text-xs text-[var(--color-brand-text-secondary)] font-mono">{m.label}</p>
                <p className="text-2xl font-bold mt-1">{m.value}</p>
                <p className="text-[10px] text-[var(--color-brand-text-secondary)] mt-1">{m.sub}</p>
              </div>
            ))}
          </div>
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-2">
            Tile confidence distribution (held-out set)
          </p>
          <div className="flex h-8 rounded-lg overflow-hidden bg-[var(--color-brand-primary)]">
            {CALIBRATION_BUCKETS.map((bucket) => (
              <div
                key={bucket.label}
                className={`${bucket.color}`}
                style={{ width: `${bucket.pct}%` }}
                title={`${bucket.label}: ${bucket.pct}%`}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[10px] text-[var(--color-brand-text-secondary)]">
            {CALIBRATION_BUCKETS.map((bucket) => (
              <span key={bucket.label} className="inline-flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-sm ${bucket.color}`} />
                {bucket.label} ({bucket.pct}%)
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-8">Qualitative Results</h2>
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            { type: "Urban", psnr: "30.12" },
            { type: "Vegetation", psnr: "32.45" },
            { type: "Water Body", psnr: "31.80" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[var(--color-brand-card)] p-4 rounded-xl border border-[var(--color-brand-border)] transition-transform hover:-translate-y-0.5"
            >
              <div className="h-[250px] mb-4 relative rounded-lg overflow-hidden border border-[var(--color-brand-border)]">
                <ReactCompareImage leftImage="/raw_ir.png" rightImage="/colorized_rgb.png" sliderLineColor="#9BFF3A" />
              </div>
              <div className="flex justify-between items-center px-2">
                <span className="font-bold text-sm">{item.type}</span>
                <span className="text-xs font-mono text-[var(--color-brand-text-secondary)]">PSNR: {item.psnr} dB</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-heading font-bold mb-8">Inference Benchmark</h2>
        <div className="bg-[var(--color-brand-card)] p-8 rounded-xl border border-[var(--color-brand-border)] max-w-3xl mx-auto">
          <div className="flex h-12 rounded-lg overflow-hidden w-full bg-[var(--color-brand-primary)]">
            <div className="bg-blue-500 w-[10%]" title="Preprocessing (124ms)" />
            <div className="bg-purple-500 w-[30%]" title="SwinIR (372ms)" />
            <div className="bg-green-500 w-[15%]" title="Encoder (186ms)" />
            <div className="bg-yellow-500 w-[20%]" title="SegFormer (248ms)" />
            <div className="bg-[var(--color-brand-accent)] w-[20%]" title="Pix2PixHD (248ms)" />
            <div className="bg-gray-500 w-[5%]" title="Post-proc (62ms)" />
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-8 text-xs font-mono text-[var(--color-brand-text-secondary)]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded" />
              Pre
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded" />
              SwinIR
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded" />
              Encoder
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded" />
              SegFormer
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[var(--color-brand-accent)] rounded" />
              Pix2PixHD
            </div>
          </div>
          <div className="text-center mt-8">
            <span className="text-sm text-[var(--color-brand-text-secondary)]">Total Inference Time</span>
            <div className="text-3xl font-bold font-mono text-[var(--color-brand-accent)] mt-1">1,240 ms</div>
          </div>
        </div>
      </section>
    </div>
  );
}
