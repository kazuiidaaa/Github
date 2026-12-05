"use client";

import { localizeError } from "@/lib/i18n/errorText";
import { useT } from "@/lib/i18n/LanguageProvider";
import { useStoreError } from "@/lib/store";

export function StoreErrorBanner() {
  const error = useStoreError();
  const t = useT();
  if (!error) return null;
  return (
    <p role="alert" className="mb-4 mac-notice rounded-xl bg-red-50 p-3 text-sm text-red-800">
      {localizeError(t, error)}
    </p>
  );
}
