"use client";

import { FancyLoader } from "@/components/FancyLoader";
import { useT } from "@/lib/i18n/LanguageProvider";

/**
 * 初回の読み込み中に出す小さなスピナーと文字（SwiftUI の ProgressView）。role="status" で支援技術にも伝える。
 * 動きを減らす設定（prefers-reduced-motion）では動かさず、静止した絵と文字だけにする。
 *
 * props:
 * - label  文字。省略時は「読み込み中……」（caseList.loading）
 */
export function LoadingSpinner({ label }: { label?: string }) {
  const t = useT();
  return (
    <div role="status" className="flex flex-col items-center gap-3 px-4 py-10 text-sm text-slate-600">
      <FancyLoader />
      <p>{label ?? t("caseList.loading")}</p>
    </div>
  );
}
