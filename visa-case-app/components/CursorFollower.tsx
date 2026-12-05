"use client";

import { useEffect, useRef } from "react";

/** カーソルを少し遅れて追う輪。マウス操作の端末だけで動かし、動きを減らす設定では出さない。 */
export function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0;
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.translate = `${x}px ${y}px`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!el.dataset.on) {
        x = tx;
        y = ty;
        el.dataset.on = "true";
      }
      el.dataset.hover = String(e.target instanceof Element && !!e.target.closest("a,button,select,summary,label,[role=button]"));
      // カードの光も、カーソルの位置に合わせる
      const card = e.target instanceof Element ? e.target.closest<HTMLElement>(".mac-card") : null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${tx - r.left}px`);
        card.style.setProperty("--my", `${ty - r.top}px`);
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => delete el.dataset.on;
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="cursor-follower" />;
}
