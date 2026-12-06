"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useSessionState } from "@/lib/auth";
import { LoadingNotice } from "@/components/LoadingNotice";
import { useDemo } from "@/lib/demo";
import { configIssues } from "@/lib/env";
import { isMobileLoginPath, isMobilePath, isMobileResetPath, MOBILE_LOGIN } from "@/components/mobile/paths";
import { useT } from "@/lib/i18n/LanguageProvider";
import { isMisconfigured, isSupabaseEnabled } from "@/lib/supabase";

const MIN_LOADING_MS = 1800;

/** Supabase 利用時、未ログインの場合はログイン画面へ移動する（データ自体は行単位の保護で守られる） */
export function AuthGate({ children }: { children: ReactNode }) {
  const { session, failed } = useSessionState();
  const t = useT();
  const demo = useDemo();
  const pathname = usePathname();
  const router = useRouter();
  // 最初の確認中は、読み込みの動きが一瞬で消えないよう、少しの間だけ見せる（開いたときの1回だけ）
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setHeld(true), MIN_LOADING_MS);
    return () => clearTimeout(timer);
  }, []);
  const onLogin = pathname === "/login" || isMobileLoginPath(pathname);
  // /m 配下（iPhone 版）では、ログイン画面も iPhone 版へ誘導する。判定（session）と画面を出す条件は PC 版と同じ
  const mobile = isMobilePath(pathname);
  // 再設定メールのリンク先は、未ログイン（リンクの期限切れ）でも、画面側で案内を出すため移動させない。「ご利用にあたって」（/about）も、ログイン前に読めるようにする
  const onReset = pathname === "/reset-password" || isMobileResetPath(pathname) || pathname === "/about";

  useEffect(() => {
    if (!isSupabaseEnabled || demo) return;
    if (session === null && !onLogin && !onReset) router.replace(mobile ? MOBILE_LOGIN : "/login");
    if (session && onLogin) router.replace(mobile ? "/m/cases" : "/");
  }, [session, onLogin, onReset, mobile, router, demo]);

  if (isMisconfigured) {
    // 本番で設定に問題がある場合は、仮データ方式へ切り替えず、画面全体を停止する
    return (
      <div role="alert" className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        <p className="mb-2 font-semibold">{t("common.configStopped")}</p>
        <ul className="list-disc pl-5">
          {configIssues.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <p className="mt-2">{t("common.configContactAdmin")}</p>
      </div>
    );
  }
  if (!isSupabaseEnabled || demo) return <>{children}</>;
  if (session === undefined && failed && !onLogin) {
    return (
      <div role="alert" className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        <p className="mb-2 font-semibold">{t("common.sessionCheckFailed")}</p>
        <p>{t("common.sessionCheckFailedGuide")}</p>
        <div className="mt-3 flex gap-3">
          <button type="button" onClick={() => window.location.reload()} className="mac-button rounded-full border border-red-300 px-3 py-1 font-bold">
            {t("common.reload")}
          </button>
          <Link href="/login" className="mac-button rounded-full bg-red-700 px-3 py-1 font-bold text-white">
            {t("common.toLogin")}
          </Link>
        </div>
      </div>
    );
  }
  if (session === undefined && failed) return <>{children}</>;
  if (session === undefined || !held) return <LoadingNotice />;
  // ログイン画面へ移る間も、空白にせず読み込みの表示を続ける
  if (!session && !onLogin && !onReset) return <LoadingNotice />;
  return <>{children}</>;
}
