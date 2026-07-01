"use client";

import { useEffect, useState } from "react";
import WorkflowPage from "@/components/workflow/WorkflowPage";
import ColorizationInputPanel from "@/components/colorization/ColorizationInputPanel";
import ColorizationPipelineStack from "@/components/colorization/ColorizationPipelineStack";
import ColorizationMetricsBar from "@/components/colorization/ColorizationMetricsBar";
import { DEMO_RESULTS, runPredict, type AnalysisResults } from "@/lib/pipelineImages";

const PIPELINE_STEPS = 7;

export default function NewAnalysis() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [results, setResults] = useState<AnalysisResults | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!processing) {
      setProcessingStep(0);
      return;
    }

    const interval = setInterval(() => {
      setProcessingStep((prev) => (prev < PIPELINE_STEPS - 1 ? prev + 1 : prev));
    }, 650);

    return () => clearInterval(interval);
  }, [processing]);

  const handleProcess = async () => {
    if (processing) return;

    setProcessing(true);
    setError(null);
    setResults(null);
    setProcessingStep(0);

    try {
      const output = await runPredict(file ?? new File([], "demo.tif"));
      setProcessingStep(PIPELINE_STEPS - 1);
      await new Promise((resolve) => setTimeout(resolve, 400));
      setResults(output);
    } catch {
      setError("Pipeline unavailable — showing demo output.");
      setProcessingStep(PIPELINE_STEPS - 1);
      await new Promise((resolve) => setTimeout(resolve, 400));
      setResults(DEMO_RESULTS);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <WorkflowPage
      title="IR → RGB Colorization"
      subtitle="SwinIR → SegFormer → Pix2PixHD → Pixel Confidence Estimation"
      leftPanel={
        <ColorizationInputPanel
          file={file}
          onFileSelect={setFile}
          processing={processing}
          error={error}
          onRun={handleProcess}
        />
      }
      rightPanel={
        <>
          <ColorizationPipelineStack
            results={results}
            processing={processing}
            processingStep={processingStep}
          />
          <ColorizationMetricsBar results={results} />
        </>
      }
    />
  );
}
