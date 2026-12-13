"use client";

import React, { useState, useEffect } from "react";
import {
  Database,
  Server,
  Smartphone,
  CheckCircle2,
  ShieldCheck,
  FileSpreadsheet,
  Layers,
  Lock,
} from "lucide-react";
import { soundManager } from "../AudioClick";
import { RoomTourStep } from "./RoomShell";

export const MY_FINANCE_TOUR_STEPS: RoomTourStep[] = [
  {
    title: "1. DOUBLE-ENTRY LEDGER // EXACT DECIMALS & TRIGGERS",
    stageBadge: "STEP 1: LEDGER",
    focusTarget: "ledger_console",
    rotX: 18,
    rotY: 0,
    zoomZ: 30,
    description:
      "Double-entry, append-only INR ledger: money is stored as exact decimals (never floating point). Posted records are never edited or deleted, only reversed or corrected; PostgreSQL 18 triggers enforce the rules.",
    techHighlight: "Django 5.2 LTS · PostgreSQL 18 · Exact Decimals · Database Triggers",
  },
  {
    title: "2. INTEGRITY & QUALITY // 18 INVARIANTS & ~1,270 TESTS",
    stageBadge: "STEP 2: VERIFICATION",
    focusTarget: "invariants_panel",
    rotX: 22,
    rotY: 45,
    zoomZ: -10,
    description:
      "A read-only integrity command verifies 18 ledger invariants across balances, loans, refunds, budgets, goals, receivables, and imports. Backed by about 1,000 backend pytest tests and about 270 mobile tests.",
    techHighlight: "Python 3.13 · pytest (~1,000 backend) · ~270 Mobile Tests · JWT Secure Storage",
  },
  {
    title: "3. OFFLINE-FIRST MOBILE // EXPO SDK 58 & SYNC",
    stageBadge: "STEP 3: MOBILE APP",
    focusTarget: "mobile_device",
    rotX: 22,
    rotY: -35,
    zoomZ: 55,
    description:
      "Works without internet via expo-sqlite and TanStack Query, syncing safely with idempotent requests and conflict handling across accounts, transactions, categories, budgets, savings goals, loans, receivables, and reports.",
    techHighlight: "React Native · Expo SDK 58 · TypeScript (strict) · expo-router · NativeWind",
  },
  {
    title: "4. IMPORT QUEUE & ROADMAP // 12 PHASES ACROSS 4 RELEASES",
    stageBadge: "STEP 4: PROCESS & NEXT",
    focusTarget: "import_queue",
    rotX: 20,
    rotY: 15,
    zoomZ: 85,
    description:
      "Bank statement import (in progress): upload statement, review queue with no auto-posting without approval, duplicate detection, and balance reconciliation. Built in 12 phases across 4 releases; planned next: AI assistant (Gemini) and production deployment.",
    techHighlight: "12 Phases / 4 Releases · Written Spec & Review · Case Study on Request",
  },
];

interface MyFinanceRoomProps {
  currentStep: RoomTourStep;
  currentStepIndex: number;
  hoveredProp: string | null;
  setHoveredProp: (id: string | null) => void;
  onSelectPropStep: (stepIdx: number) => void;
  activeModule: "ledger" | "features" | "import" | "quality";
  onModuleChange: (mode: "ledger" | "features" | "import" | "quality") => void;
}

const MODULE_PANELS: Array<{
  key: "ledger" | "features" | "import" | "quality";
  label: string;
  sub: string;
  tag: string;
}> = [
  { key: "ledger", label: "Double-Entry & 18 Invariants", sub: "Exact decimals · Append-only · DB triggers", tag: "POSTGRES 18" },
  { key: "features", label: "8 Modules & Offline Sync", sub: "Accounts, txns, budgets, goals, loans, reports", tag: "EXPO SDK 58" },
  { key: "import", label: "Statement Import Queue", sub: "Review queue · Approval gate · Dedup · Reconcile", tag: "IN PROGRESS" },
  { key: "quality", label: "~1,270 Tests & Process Note", sub: "12 phases · 4 releases · Next: Gemini AI & prod", tag: "IN DEV" },
];

export const MyFinanceRoom: React.FC<MyFinanceRoomProps> = ({
  currentStep,
  hoveredProp,
  setHoveredProp,
  onSelectPropStep,
  activeModule,
  onModuleChange,
}) => {
  const [pulseStep, setPulseStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseStep((prev) => (prev + 1) % MODULE_PANELS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="relative w-full h-full flex items-center justify-center p-4"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Floor Grid */}
      <div
        className="absolute w-[640px] h-[540px] rounded-full border border-cyan-500/20 pointer-events-none"
        style={{
          transform: "rotateX(90deg) translateZ(-160px)",
          background:
            "radial-gradient(circle, rgba(0, 240, 255, 0.08) 0%, rgba(0, 0, 0, 0) 70%)",
        }}
      />

      {/* Center Console: Ledger Engine, Invariants & Module Panels */}
      <div
        onMouseEnter={() => setHoveredProp("DJANGO 5.2 + POSTGRESQL 18 ENGINE")}
        onMouseLeave={() => setHoveredProp(null)}
        onClick={() => {
          soundManager.playClick(1000);
          onSelectPropStep(0);
        }}
        className={`relative w-[310px] sm:w-[370px] rounded-2xl bg-[#071018]/95 border p-4 cursor-pointer transition-all duration-300 shadow-2xl ${
          currentStep.focusTarget === "ledger_console" || hoveredProp === "DJANGO 5.2 + POSTGRESQL 18 ENGINE"
            ? "border-cyan-400 shadow-[0_0_35px_rgba(0,240,255,0.3)]"
            : "border-cyan-900/60"
        }`}
        style={{ transform: "translateZ(20px)" }}
      >
        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-cyan-900/50">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white">
              MYFINANCE // IN DEVELOPMENT
            </span>
          </div>
          <span className="flex items-center gap-1 font-mono text-[9.5px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-full font-bold">
            <CheckCircle2 className="w-3 h-3" />
            18 INVARIANTS
          </span>
        </div>

        <div className="space-y-1.5 font-mono text-[10px]">
          {MODULE_PANELS.map((m, idx) => {
            const isSelected = activeModule === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundManager.playSnap();
                  onModuleChange(m.key);
                }}
                className={`w-full text-left p-2 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-cyan-950/60 border-cyan-400/70 text-white"
                    : "bg-black/60 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        pulseStep === idx ? "bg-cyan-400 animate-ping" : "bg-cyan-500/70"
                      }`}
                    />
                    {m.label}
                  </span>
                  <span className="text-[8.5px] text-cyan-400 shrink-0">{m.tag}</span>
                </div>
                <div className="text-[9px] text-zinc-400 mt-0.5">{m.sub}</div>
              </button>
            );
          })}
        </div>

        {/* Process Note Footer inside Room */}
        <div className="mt-3 pt-2 border-t border-cyan-950 flex flex-col gap-1 font-mono text-[9px] text-zinc-400">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-zinc-300">
              <Database className="w-3 h-3 text-cyan-400" />
              Django 5.2 LTS · DRF · Python 3.13
            </span>
            <span className="text-emerald-400 font-bold">~1,000 pytest</span>
          </div>
          <div className="text-[8.5px] text-cyan-300/90">
            Process: 12 phases across 4 releases with written spec &amp; review per step.
          </div>
        </div>
      </div>

      {/* Right Floating Offline-First Mobile Device Card (Expo SDK 58) */}
      <div
        onMouseEnter={() => setHoveredProp("OFFLINE-FIRST MOBILE (EXPO SDK 58)")}
        onMouseLeave={() => setHoveredProp(null)}
        onClick={() => {
          soundManager.playClick(1050);
          onSelectPropStep(2);
        }}
        className={`hidden sm:flex flex-col justify-between w-[195px] h-[270px] rounded-2xl bg-[#050b12]/95 border p-3 ml-5 cursor-pointer transition-all duration-300 shadow-2xl ${
          currentStep.focusTarget === "mobile_device" || hoveredProp === "OFFLINE-FIRST MOBILE (EXPO SDK 58)"
            ? "border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
            : "border-zinc-800"
        }`}
        style={{ transform: "translateZ(65px) rotateY(-12deg)" }}
      >
        <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5">
          <span className="font-mono text-[9px] font-bold text-emerald-400 flex items-center gap-1">
            <Smartphone className="w-3 h-3" />
            EXPO SDK 58
          </span>
          <span className="font-mono text-[8px] text-emerald-300 font-bold">~270 TESTS</span>
        </div>

        <div className="space-y-1.5 my-auto font-mono text-[9px]">
          <div className="p-2 rounded bg-black/70 border border-zinc-800">
            <div className="text-zinc-400 text-[8px] flex items-center gap-1">
              <Layers className="w-2.5 h-2.5 text-cyan-400" />
              OFFLINE STORAGE
            </div>
            <div className="text-white font-bold mt-0.5">expo-sqlite + TanStack Query</div>
          </div>
          <div className="p-2 rounded bg-black/70 border border-zinc-800">
            <div className="text-zinc-400 text-[8px] flex items-center gap-1">
              <ShieldCheck className="w-2.5 h-2.5 text-emerald-400" />
              SAFE SYNC &amp; AUTH
            </div>
            <div className="text-white font-bold mt-0.5">Idempotent · Secure JWT</div>
          </div>
          <div className="p-2 rounded bg-black/70 border border-zinc-800">
            <div className="text-zinc-400 text-[8px] flex items-center gap-1">
              <Lock className="w-2.5 h-2.5 text-amber-400" />
              REPOSITORY
            </div>
            <div className="text-amber-300 font-bold mt-0.5">Private · Case study on request</div>
          </div>
        </div>

        <div className="pt-1.5 border-t border-zinc-800 font-mono text-[8px] text-zinc-400 flex items-center justify-between">
          <span>TS (strict)</span>
          <span className="text-cyan-400">expo-router · NativeWind</span>
        </div>
      </div>

      {/* Left Floating Statement Import & Roadmap Panel */}
      <div
        onMouseEnter={() => setHoveredProp("BANK STATEMENT IMPORT QUEUE & ROADMAP")}
        onMouseLeave={() => setHoveredProp(null)}
        onClick={() => {
          soundManager.playClick(950);
          onSelectPropStep(3);
        }}
        className={`hidden md:flex flex-col gap-2 w-[180px] rounded-xl bg-[#071018]/90 border p-3 mr-5 cursor-pointer transition-all duration-300 ${
          currentStep.focusTarget === "import_queue" || hoveredProp === "BANK STATEMENT IMPORT QUEUE & ROADMAP"
            ? "border-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.25)]"
            : "border-zinc-800"
        }`}
        style={{ transform: "translateZ(50px) rotateY(14deg)" }}
      >
        <div className="flex items-center gap-1.5 font-mono text-[9px] text-cyan-300 font-bold">
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span>IMPORT (IN PROGRESS)</span>
        </div>
        <p className="font-mono text-[8.5px] text-zinc-400 leading-relaxed">
          Review queue, approval gate before posting, duplicate detection, and balance reconciliation.
        </p>
        <div className="pt-1.5 border-t border-zinc-800 font-mono text-[8px] text-emerald-300">
          Planned next: AI assistant (Gemini) &amp; production deployment.
        </div>
      </div>
    </div>
  );
};
