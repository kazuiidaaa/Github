"use client";

import { useEffect, useState } from "react";
import { getDocumentSignedUrl } from "./store";
import type { DocumentRecord } from "./types";

/** 原本の表示用URL。Supabase 利用時は、短時間だけ有効な署名付きURLを取得する。取得に失敗したら failed を返す（画面で知らせるため） */
export function useDocumentUrl(doc: DocumentRecord): { url?: string; failed: boolean } {
  const [signed, setSigned] = useState<{ path: string; url?: string } | null>(null);
  const path = doc.storagePath;

  useEffect(() => {
    if (!path || doc.dataUrl) return;
    let cancelled = false;
    getDocumentSignedUrl(path)
      .then((url) => {
        if (!cancelled) setSigned({ path, url });
      })
      .catch(() => {
        if (!cancelled) setSigned({ path });
      });
    return () => {
      cancelled = true;
    };
  }, [path, doc.dataUrl]);

  if (doc.dataUrl) return { url: doc.dataUrl, failed: false };
  if (!signed || signed.path !== path) return { failed: false };
  return { url: signed.url, failed: !signed.url };
}
