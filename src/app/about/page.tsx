import { ProjectCalendar } from "@/components/about/ProjectCalendar";

const developmentTimeline = [
  {
    title: "Phase 1: Data Pipeline",
    desc: "Jul 2–Jul 8 — Data Acquisition & Preprocessing Complete.",
  },
  {
    title: "Phase 2: Model Setup",
    desc: "Jul 8–Jul 15 — Core AI Pipeline Ready.",
  },
  {
    title: "Phase 3: Model Development & Training",
    desc: "Jul 12–Jul 27 — Model Training & Optimization Complete.",
  },
  {
    title: "Phase 4: Production Security Integration",
    desc: "Jul 24–Aug 1 — Production Security Integration Complete.",
  },
  {
    title: "Phase 5: Integration & Testing",
    desc: "Jul 30–Aug 4 — End-to-End System Validation.",
  },
  {
    title: "Phase 6: Final Demo",
    desc: "Aug 4–Aug 5 — ISRO Final Demonstration.",
  },
];

const USPS = [
  {
    highlight: "Physics-Guided Semantic Colorization Framework (PGSCF)",
    detail: null,
  },
  {
    highlight: "Pixel-Level Confidence Engine",
    detail: "for trustworthy AI outputs",
  },
  {
    highlight: "Sensor-Independent Architecture",
    detail: "adaptable to ISRO satellite missions",
  },
  {
    highlight: "AI Output Provenance",
    detail: "for complete traceability of generated imagery",
  },
  {
    highlight: "Modular Flood Mapping Plugin",
    detail: "for rapid flood inundation analysis and disaster response",
  },
];

const SOLUTION_COMPONENTS = [
  {
    title: "SwinIR super-resolution",
    desc: "Addresses the enhancement objective — measured directly by PSNR and SSIM.",
  },
  {
    title: "SegFormer semantic mask + spectral-consistency loss",
    desc: "Preserves semantic integrity by anchoring generated colors to independently computed physical quantities (NDVI, MNDWI, NDBI) rather than adversarial realism alone.",
  },
  {
    title: "Pixel-Level Confidence Engine",
    desc: "Ensures no hallucinations — provides a quantified, per-pixel signal for validation, addressing the gap in standard Pix2Pix-only submissions that rely on subjective visual checks.",
  },
];

export default function About() {
  return (
    <div className="container mx-auto px-4 pt-32 pb-16 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">About Varnamaya</h1>
        <p className="text-xl text-[var(--color-brand-text-secondary)]">
          ISRO Bharatiya Antariksh Hackathon 2026 — Problem Statement 10
        </p>
      </div>

      <div className="space-y-6 mb-24">
        <section className="bg-[var(--color-brand-card)] p-6 md:p-8 rounded-xl border border-[var(--color-brand-border)] transition-transform hover:-translate-y-0.5">
          <h2 className="text-xl font-heading font-bold mb-3">Problem Statement</h2>
          <p className="text-[var(--color-brand-text-secondary)] leading-relaxed">
            Infrared image colorization and enhancement for improved object interpretation
          </p>
        </section>

        <section className="bg-[var(--color-brand-card)] p-6 md:p-8 rounded-xl border border-[var(--color-brand-border)] transition-transform hover:-translate-y-0.5">
          <h2 className="text-xl font-heading font-bold mb-3">Our Solution</h2>
          <p className="text-[var(--color-brand-text-secondary)] leading-relaxed mb-6">
            Varnamaya (वर्ण) is a physics-guided semantic colorization framework (PGSCF) that converts
            single-channel Landsat 8/9 thermal IR imagery (Band 10) into a super-resolved, semantically
            consistent, colorized RGB output.
          </p>
          <p className="text-sm text-[var(--color-brand-text-secondary)] mb-4">
            Three components map directly to the evaluation axes:
          </p>
          <ol className="space-y-4">
            {SOLUTION_COMPONENTS.map((item, index) => (
              <li key={item.title} className="flex gap-3">
                <span className="text-[var(--color-brand-accent)] font-mono text-sm font-bold shrink-0">
                  {index + 1}.
                </span>
                <div>
                  <p className="font-medium text-[var(--color-brand-accent)]">{item.title}</p>
                  <p className="text-sm text-[var(--color-brand-text-secondary)] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-[var(--color-brand-card)] p-6 md:p-8 rounded-xl border border-[var(--color-brand-border)] transition-transform hover:-translate-y-0.5">
          <h2 className="text-xl font-heading font-bold mb-4">Unique Selling Propositions (USP)</h2>
          <ul className="space-y-3">
            {USPS.map((usp) => (
              <li key={usp.highlight} className="flex gap-2 text-[var(--color-brand-text-secondary)] leading-relaxed">
                <span className="text-[var(--color-brand-accent)] shrink-0 mt-1.5">•</span>
                <span>
                  <span className="text-[var(--color-brand-accent)] font-medium">{usp.highlight}</span>
                  {usp.detail ? <> {usp.detail}</> : null}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[var(--color-brand-card)] p-6 md:p-8 rounded-xl border border-[var(--color-brand-border)] transition-transform hover:-translate-y-0.5">
          <h2 className="text-xl font-heading font-bold mb-3">Downstream Applications</h2>
          <p className="text-[var(--color-brand-text-secondary)] leading-relaxed">
            Flood inundation mapping demonstrates how enhanced RGB imagery improves semantic change detection —
            an optional module built on top of the core colorization deliverable, not part of the primary
            inference path.
          </p>
        </section>
      </div>

      <section className="mb-24">
        <h2 className="text-2xl font-heading font-bold mb-8 text-center">The Team</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "Nikita Shevate", university: "AISSMS" },
            { name: "Namrata Wagh", university: "MIT ADT" },
            { name: "Prachi Wani", university: "MIT ADT" },
            { name: "Shreya Shashtrimath", university: "AISSMS" },
          ].map((member, i) => (
            <div
              key={i}
              className="bg-[var(--color-brand-card)] p-6 rounded-xl border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent)] transition-colors text-center"
            >
              <h3 className="font-bold">{member.name}</h3>
              <p className="text-sm text-[var(--color-brand-accent)] mt-2">{member.university}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <section className="flex justify-center md:mt-14 md:justify-start">
          <ProjectCalendar />
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold mb-8">Development Timeline</h2>
          <div className="space-y-6">
            {developmentTimeline.map((milestone, i) => (
              <div key={milestone.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-3 h-3 rounded-full mt-1.5 ${i < developmentTimeline.length - 1 ? "bg-[var(--color-brand-success)]" : "bg-[var(--color-brand-accent)]"}`}
                  />
                  {i < developmentTimeline.length - 1 ? (
                    <div className="w-px h-full bg-[var(--color-brand-border)] mt-2" />
                  ) : null}
                </div>
                <div className="pb-6">
                  <h4 className="font-bold mb-1">{milestone.title}</h4>
                  <p className="text-sm text-[var(--color-brand-text-secondary)]">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
