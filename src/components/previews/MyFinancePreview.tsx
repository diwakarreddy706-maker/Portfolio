"use client";

import React, { useState, useEffect, useRef } from "react";
import { Wallet, Smartphone, Server, CheckCircle2, ShieldCheck } from "lucide-react";

const INVARIANT_MODULES = [
  { name: "Double-Entry Ledger", detail: "Exact DECIMAL · Append-Only", status: "ENFORCED" },
  { name: "18 Ledger Invariants", detail: "Read-Only Audit Command", status: "PASSING" },
  { name: "Offline Mobile Sync", detail: "Idempotent · Conflict Safe", status: "IN DEV" },
  { name: "Statement Import Queue", detail: "Review · Dedup · Reconcile", status: "IN PROGRESS" },
];

export const MyFinancePreview: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isIntersecting = true;
    let isTabVisible = !document.hidden;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isIntersecting = entry.isIntersecting;
          setIsOnScreen(isIntersecting && isTabVisible);
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      setIsOnScreen(isIntersecting && isTabVisible);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (isReducedMotion || !isOnScreen) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % INVARIANT_MODULES.length);
    }, 1900);
    return () => clearInterval(interval);
  }, [isReducedMotion, isOnScreen]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col justify-between font-mono select-none"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-zinc-800 text-[10px]">
        <div className="flex items-center gap-1.5">
          <Wallet className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-zinc-200 font-semibold tracking-wider text-[9px] sm:text-[10px]">
            MYFINANCE // INR DOUBLE-ENTRY LEDGER
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[9px] uppercase tracking-wider text-amber-300 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-bold">
            IN DEVELOPMENT
          </span>
          <span className="text-[8px] uppercase tracking-widest text-zinc-500 border border-zinc-800 px-1.5 py-0.5 rounded bg-zinc-900/60 hidden sm:inline">
            DEMO VIEW
          </span>
        </div>
      </div>

      {/* Middle Split: Backend Ledger & Invariants (Left) + Mobile App Card (Right) */}
      <div className="my-auto py-2 grid grid-cols-1 md:grid-cols-12 gap-2.5">
        <div className="md:col-span-7 flex flex-col gap-1.5 justify-center">
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded bg-[#0c141c] border border-cyan-900/60 text-[9px]">
            <span className="flex items-center gap-1.5 text-cyan-300 font-bold">
              <Server className="w-3 h-3 text-cyan-400" />
              DJANGO 5.2 · POSTGRESQL 18
            </span>
            <span className="flex items-center gap-1 text-emerald-400 font-bold">
              <CheckCircle2 className="w-3 h-3" />
              ~1,000 PYTEST
            </span>
          </div>

          <div className="flex flex-col gap-1">
            {INVARIANT_MODULES.map((mod, idx) => {
              const isHighlighted = idx === activeIdx && !isReducedMotion;
              return (
                <div
                  key={mod.name}
                  className={`flex items-center justify-between px-2 py-1 rounded border text-[9px] transition-all duration-300 ${
                    isHighlighted
                      ? "bg-cyan-950/40 border-cyan-500/50 text-white"
                      : "bg-black/60 border-zinc-800 text-zinc-300"
                  }`}
                >
                  <div className="flex items-center gap-1.5 truncate pr-2">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isHighlighted ? "bg-cyan-400 animate-pulse" : "bg-zinc-600"
                      }`}
                    />
                    <span className="font-semibold truncate">{mod.name}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[8px] text-zinc-400 hidden sm:inline">{mod.detail}</span>
                    <span className="text-[8px] text-cyan-300 font-bold">{mod.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Mobile App Card (Expo SDK 58, TS Strict, expo-sqlite) */}
        <div className="md:col-span-5 bg-[#0a1017] border border-cyan-950/80 rounded-xl p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8px] text-cyan-300 border-b border-cyan-950/80 pb-1 mb-1.5">
            <span className="flex items-center gap-1 font-bold">
              <Smartphone className="w-2.5 h-2.5 text-cyan-400" />
              EXPO SDK 58 · TS STRICT
            </span>
            <span className="text-emerald-400 font-bold">~270 TESTS</span>
          </div>

          <div className="space-y-1.5 my-auto">
            <div className="p-1.5 rounded bg-black/70 border border-zinc-800/80 flex items-center justify-between text-[8.5px]">
              <span className="text-zinc-400">MODULES</span>
              <span className="text-white font-semibold">Accounts, Loans, Goals</span>
            </div>
            <div className="p-1.5 rounded bg-black/70 border border-zinc-800/80 flex items-center justify-between text-[8.5px]">
              <span className="text-zinc-400">OFFLINE</span>
              <span className="text-cyan-300 font-semibold">expo-sqlite + Sync</span>
            </div>
            <div className="p-1.5 rounded bg-black/70 border border-zinc-800/80 flex items-center justify-between text-[8.5px]">
              <span className="flex items-center gap-1 text-zinc-400">
                <ShieldCheck className="w-2.5 h-2.5 text-emerald-400" />
                AUTH
              </span>
              <span className="text-emerald-400 font-semibold">JWT + Secure Storage</span>
            </div>
          </div>

          <div className="text-[7.5px] text-zinc-400 text-center border-t border-cyan-950/80 pt-1 mt-1.5">
            12 PHASES · 4 RELEASES · SPEC &amp; REVIEW
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-[9px] text-zinc-400">
        <span>NOT PUBLISHED · CASE STUDY ON REQUEST</span>
        <span className="text-cyan-400 font-semibold">NEXT: GEMINI AI + PROD DEPLOY</span>
      </div>
    </div>
  );
};
