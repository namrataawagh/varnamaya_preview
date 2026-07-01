"use client";

import { useEffect, useRef, useState } from "react";
import WorkflowPage from "@/components/workflow/WorkflowPage";
import FloodInputPanel from "@/components/flood/FloodInputPanel";
import FloodResultsGrid from "@/components/flood/FloodResultsGrid";
import FloodStatisticsPanel from "@/components/flood/FloodStatisticsPanel";
import { FALLBACK, runPredict } from "@/lib/pipelineImages";
import type { FloodAnalysisResult } from "@/lib/floodExport";
import { DEFAULT_FLOOD_STATISTICS } from "@/components/flood/floodMockData";

const PROCESSING_STEP_COUNT = 7;
const STEP_INTERVAL_MS = 650;

async function runFloodAnalysis(
  preFile: File,
  postFile: File,
  threshold: number,
  opacity: number
): Promise<FloodAnalysisResult> {
  const [pre, post] = await Promise.all([runPredict(preFile), runPredict(postFile)]);

  const formData = new FormData();
  formData.append("pre_image", preFile);
  formData.append("post_image", postFile);
  formData.append("threshold", String(threshold));
  formData.append("opacity", String(opacity));

  const res = await fetch("/api/flood/analyze", { method: "POST", body: formData });
  if (!res.ok) throw new Error("Flood analyze failed");

  const json = await res.json();
  const data = json.data ?? {};

  return {
    pre_ir: pre.ir,
    post_ir: post.ir,
    pre_rgb: pre.rgb,
    post_rgb: post.rgb,
    semantic_mask: post.mask,
    change_detection: data.change_detection ?? post.confidence,
    flood_overlay: data.flood_overlay ?? post.rgb,
    confidence_map: post.confidence ?? FALLBACK.confidence,
    statistics: data.statistics ?? DEFAULT_FLOOD_STATISTICS,
    pipeline: data.pipeline ?? { pre_inference_ms: 1180, post_inference_ms: 1240 },
  };
}

const DEMO_FLOOD: FloodAnalysisResult = {
  pre_ir: FALLBACK.ir,
  post_ir: FALLBACK.ir,
  pre_rgb: FALLBACK.rgb,
  post_rgb: FALLBACK.rgb,
  semantic_mask: FALLBACK.mask,
  change_detection: FALLBACK.confidence,
  flood_overlay: FALLBACK.rgb,
  confidence_map: FALLBACK.confidence,
  statistics: DEFAULT_FLOOD_STATISTICS,
  pipeline: { pre_inference_ms: 1180, post_inference_ms: 1240 },
};

export default function Dashboard() {
  const [preFile, setPreFile] = useState<File | null>(null);
  const [postFile, setPostFile] = useState<File | null>(null);
  const [threshold, setThreshold] = useState(0.3);
  const [opacity, setOpacity] = useState(70);
  const [processing, setProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [results, setResults] = useState<FloodAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const stepTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
    };
  }, []);

  const startStepAnimation = () => {
    setProcessingStep(0);
    if (stepTimerRef.current) clearInterval(stepTimerRef.current);

    stepTimerRef.current = setInterval(() => {
      setProcessingStep((prev) => {
        if (prev >= PROCESSING_STEP_COUNT - 1) {
          if (stepTimerRef.current) clearInterval(stepTimerRef.current);
          return prev;
        }
        return prev + 1;
      });
    }, STEP_INTERVAL_MS);
  };

  const handleAnalyze = async () => {
    if (!preFile || !postFile || processing) return;

    setProcessing(true);
    setError(null);
    setResults(null);
    startStepAnimation();

    try {
      const output = await runFloodAnalysis(preFile, postFile, threshold, opacity);
      setProcessingStep(PROCESSING_STEP_COUNT - 1);
      await new Promise((resolve) => setTimeout(resolve, 400));
      setResults(output);
    } catch {
      setError("Flood analysis unavailable — showing demo output.");
      setProcessingStep(PROCESSING_STEP_COUNT - 1);
      await new Promise((resolve) => setTimeout(resolve, 400));
      setResults(DEMO_FLOOD);
    } finally {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
      setProcessing(false);
    }
  };

  return (
    <WorkflowPage
      title="Flood Analysis"
      subtitle="Compare two dates — pipeline runs on pre and post scenes"
      badge="Beta"
      infoBanner={
        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-warning)]/30 rounded-xl p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-brand-warning)] mb-1">
            Downstream Application
          </p>
          <p className="text-sm text-[var(--color-brand-text-secondary)]">
            This module demonstrates how enhanced RGB imagery improves semantic flood mapping. This is{" "}
            <span className="text-[var(--color-brand-text-primary)]">not</span> part of the core colorization
            pipeline.
          </p>
        </div>
      }
      leftPanel={
        <FloodInputPanel
          preFile={preFile}
          postFile={postFile}
          onPreSelect={setPreFile}
          onPostSelect={setPostFile}
          threshold={threshold}
          onThresholdChange={setThreshold}
          opacity={opacity}
          onOpacityChange={setOpacity}
          processing={processing}
          error={error}
          onAnalyze={handleAnalyze}
        />
      }
      rightPanel={
        <FloodResultsGrid
          results={results}
          processing={processing}
          processingStep={processingStep}
          overlayOpacity={opacity}
          hasFiles={Boolean(preFile && postFile)}
        />
      }
      bottomPanel={
        <FloodStatisticsPanel results={results} threshold={threshold} opacity={opacity} />
      }
    />
  );
}
