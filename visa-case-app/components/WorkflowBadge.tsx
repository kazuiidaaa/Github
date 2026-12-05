"use client";

import { useLabels } from "@/lib/i18n/labels";
import type { WorkflowStatus } from "@/lib/types";
import { Badge } from "./ui";

type Tone = "yellow" | "gray";

const TONES: Partial<Record<WorkflowStatus, Tone>> = {
  review_required: "yellow",
};

/** 案件のワークフロー状態。色は対応が必要な状態だけに使い、図形とテキストでも示す。 */
export function WorkflowBadge({ status }: { status: WorkflowStatus }) {
  const labels = useLabels();
  const tone = TONES[status] ?? "gray";
  return (
    <Badge tone={tone}>{labels.workflow(status)}</Badge>
  );
}
