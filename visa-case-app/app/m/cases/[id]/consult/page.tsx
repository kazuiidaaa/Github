"use client";

import { useParams } from "next/navigation";
import { ConsultPanel } from "@/components/ConsultPanel";
import { LoadingNotice } from "@/components/LoadingNotice";
import { BackLink } from "@/components/mobile/BackLink";
import { LargeTitleHeader } from "@/components/mobile/LargeTitleHeader";
import { LoadingSpinner } from "@/components/mobile/LoadingSpinner";
import { MobileCaseNotFound } from "@/components/MobileCaseDetail";
import { useT } from "@/lib/i18n/LanguageProvider";
import { useCase, useStoreError, useStoreLoaded } from "@/lib/store";

/** 相談（iPhone 版） */
export default function MobileConsultPage() {
  const t = useT();
  const { id } = useParams<{ id: string }>();
  const record = useCase(id);
  const loaded = useStoreLoaded();
  const error = useStoreError();
  if (!record) {
    return loaded ? <MobileCaseNotFound /> : <div className="px-4 pt-4">{error ? <LoadingNotice /> : <LoadingSpinner />}</div>;
  }
  return (
    <>
      <LargeTitleHeader
        title={t("casePage.tab_consult")}
        leading={<BackLink href={`/m/cases/${record.id}`} label={t("mobileDocuments.backLabel")} ariaLabel={t("mobileDocuments.backAria")} />}
      />
      <div className="px-4 pb-6">
        <ConsultPanel record={record} />
      </div>
    </>
  );
}
