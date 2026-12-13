"use client";

import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Play,
  Pause,
  ShieldAlert,
  Activity,
  CheckCircle2,
  Filter,
  Info,
  ChevronUp,
  ChevronDown,
  Crosshair,
  Wallet,
  Smartphone,
  Database,
} from "lucide-react";
import { soundManager } from "../AudioClick";

export interface ThreeRoomCanvasProps {
  activeProjectId: "my-finance" | "icu-monitoring" | "ets-expense";
  onClose?: () => void;
}

interface CameraWaypoint {
  num: string;
  stageTitle: string;
  badge: string;
  subtitle: string;
  description: string;
  camPos: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
}

interface InteractableObjectMeta {
  id: string;
  name: string;
  category: string;
  specs: string;
  role: string;
  stationIdx: number;
  actionLabel?: string;
  chapterIdx?: number;
}

// ==========================================
// 1. MYFINANCE — SECURE PERSONAL FINANCE STUDIO
// ==========================================
const FINANCE_WAYPOINTS: CameraWaypoint[] = [
  {
    num: "01",
    stageTitle: "1. STUDIO // MYFINANCE (IN ACTIVE DEVELOPMENT)",
    badge: "12 PHASES · 4 RELEASES",
    subtitle: "Django 5.2 LTS · PostgreSQL 18 · Expo SDK 58",
    description:
      "A secure cross-platform personal finance app (INR) with a double-entry, append-only ledger. Built in 12 phases across 4 releases with a written spec and review for every step. Private repo (case study on request).",
    camPos: [0, 2.7, 4.2],
    lookAt: [0, 1.25, 0],
    fov: 46,
  },
  {
    num: "02",
    stageTitle: "2. LEDGER & 18 INVARIANTS // BACKEND CONSOLE",
    badge: "~1,000 PYTEST TESTS",
    subtitle: "Exact Decimals · Append-Only · DB Triggers",
    description:
      "Money is stored as exact decimals (never float); posted records are never edited or deleted, only reversed or corrected; PostgreSQL 18 triggers enforce rules. A read-only command verifies 18 ledger invariants.",
    camPos: [0, 1.58, 1.65],
    lookAt: [0, 1.48, -0.2],
    fov: 40,
  },
  {
    num: "03",
    stageTitle: "3. OFFLINE-FIRST MOBILE // EXPO SDK 58",
    badge: "~270 MOBILE TESTS",
    subtitle: "TS (strict) · expo-sqlite · TanStack Query",
    description:
      "Works without internet via expo-sqlite and syncs safely with idempotent requests and conflict handling across accounts, transactions, categories, budgets, savings goals, loans, receivables, and reports.",
    camPos: [-0.85, 1.48, 1.35],
    lookAt: [-0.72, 1.18, 0.16],
    fov: 38,
  },
  {
    num: "04",
    stageTitle: "4. IMPORT QUEUE & SECURITY VAULT // POSTGRESQL 18",
    badge: "IMPORT IN PROGRESS",
    subtitle: "Review Queue · Strict Security · Next: Gemini AI",
    description:
      "Bank statement import (in progress): upload, review queue, nothing posts without approval, duplicate detection, and reconciliation. Strict security (no secrets in code, tokens only in secure storage). Planned next: AI assistant (Gemini) and production deployment.",
    camPos: [0.85, 1.4, 1.25],
    lookAt: [0.82, 1.14, 0.05],
    fov: 38,
  },
];

// ==========================================
// 2. SMART ICU MONITORING — CLINICAL BAY
// ==========================================
const ICU_WAYPOINTS: CameraWaypoint[] = [
  {
    num: "01",
    stageTitle: "1. ICU BAY // CLINICAL ESTABLISHING SHOT",
    badge: "CRITICAL CARE BAY",
    subtitle: "Real-Time Patient Monitoring Prototype",
    description:
      "Recognizable hospital intensive care room: articulated ICU bed with head inclined at 30° Fowler position, bedside physiological monitor cart, modern mechanical ventilator with dual breathing circuit, and IV infusion stand.",
    camPos: [0, 2.25, 4.0],
    lookAt: [0, 1.15, 0],
    fov: 46,
  },
  {
    num: "02",
    stageTitle: "2. BEDSIDE MONITOR // LIVE ECG & PLETH",
    badge: "PHYSIOLOGICAL TELEMETRY",
    subtitle: "Heart Rate · SpO2 · NIBP · Temperature",
    description:
      "Clinical 19-inch anti-glare display rendering real-time sweeping green ECG and cyan SpO2 plethysmograph waveforms with continuous vital metrics (simulated demo data).",
    camPos: [1.02, 1.48, 1.35],
    lookAt: [0.85, 1.42, 0.05],
    fov: 38,
  },
  {
    num: "03",
    stageTitle: "3. VENTILATOR & IV STAND // O2 & FLUIDS",
    badge: "LIFE SUPPORT SYSTEMS",
    subtitle: "Dual Breathing Circuit · Infusion Pump",
    description:
      "Intensive care ventilator with touchscreen and corrugated blue/white medical silicone breathing tubes, beside a wheeled stainless steel IV infusion pump stand with saline and medication bags.",
    camPos: [-1.45, 1.55, 1.35],
    lookAt: [-1.12, 1.22, -0.15],
    fov: 40,
  },
  {
    num: "04",
    stageTitle: "4. WIDE CLINICAL OVERVIEW // ELEVATED",
    badge: "PATIENT SUITE",
    subtitle: "Standard Hospital Safety Protocol",
    description:
      "Overhead clinical view showcasing cleanroom ceiling lighting, wall-mounted medical gas headwall (O2, Vacuum, Air), safety siderails, and central-locking bed casters.",
    camPos: [-2.5, 2.85, 3.2],
    lookAt: [0.1, 1.12, 0],
    fov: 48,
  },
];

// ==========================================
// 3. ETS — SRI BASAVESHWARA HARVESTING & CO.
// ==========================================
const ETS_WAYPOINTS: CameraWaypoint[] = [
  {
    num: "01",
    stageTitle: "1. OPERATIONS HANGAR // FLEET & OFFICE",
    badge: "HARVEST OPERATIONS",
    subtitle: "Sri Basaveshwara Harvesting & Co.",
    description:
      "A practical agribusiness workshop: agricultural harvesting tractor with deep-lug chevron rear tires, accounts desk with computer running Django ETS, 55-gallon diesel fuel drum, and maintenance tools.",
    camPos: [0, 3.4, 5.2],
    lookAt: [0, 1.35, 0],
    fov: 48,
  },
  {
    num: "02",
    stageTitle: "2. HARVESTING MACHINERY // 3D TRACTOR",
    badge: "FLEET ASSET",
    subtitle: "Heavy-Duty Harvesting Engine",
    description:
      "Agricultural harvesting tractor with signature green chassis, massive chevron-treaded rear drive tires with yellow rims, ROPS safety cab, front ventilation grille, and vertical diesel exhaust stack.",
    camPos: [-1.6, 1.85, 2.2],
    lookAt: [-1.1, 1.28, -0.2],
    fov: 42,
  },
  {
    num: "03",
    stageTitle: "3. ACCOUNTS DESK // DJANGO ETS LEDGER",
    badge: "FINANCIAL ERP",
    subtitle: "Django ORM & Relational MySQL Engine",
    description:
      "Operations desk with workstation PC displaying the live ETS Expense Tracking ledger table, calculating categorized income, fuel costs, and net seasonal balance in real time.",
    camPos: [1.35, 1.52, 1.42],
    lookAt: [1.1, 1.28, -0.1],
    fov: 38,
  },
  {
    num: "04",
    stageTitle: "4. MAINTENANCE & FUEL // EXPENSE PROVENANCE",
    badge: "SERVICE & PARTS",
    subtitle: "Direct Link: Machinery → Operating Costs",
    description:
      "Industrial 55-gallon diesel drum with rotary hand pump and dispensing nozzle, mechanic's roll-cab tool chest, wall pegboard with spare harvester blades, and 3-tier MySQL database cylinder.",
    camPos: [2.5, 2.4, 2.5],
    lookAt: [0.8, 1.18, 0],
    fov: 46,
  },
];

// Sample Ledger Items for ETS (Portfolio Demo Data)
interface EtsRecord {
  id: string;
  type: "income" | "expense";
  desc: string;
  amount: string;
  numAmount: number;
  date: string;
}

const ETS_LEDGER: EtsRecord[] = [
  { id: "1", type: "income", desc: "Commercial Service Contract #4", amount: "+₹1,25,000", numAmount: 125000, date: "OCT 12" },
  { id: "2", type: "expense", desc: "Operational Supplies & Diesel Fuel", amount: "-₹42,000", numAmount: 42000, date: "OCT 13" },
  { id: "3", type: "income", desc: "Agricultural Contract Retainer #12", amount: "+₹85,000", numAmount: 85000, date: "OCT 14" },
  { id: "4", type: "expense", desc: "Harvester Blade Repairs & Belt Kit", amount: "-₹14,500", numAmount: 14500, date: "OCT 15" },
  { id: "5", type: "income", desc: "Commercial Service Retainer #16", amount: "+₹1,35,000", numAmount: 135000, date: "OCT 16" },
  { id: "6", type: "expense", desc: "Field Labor & Lubricant Disbursements", amount: "-₹28,000", numAmount: 28000, date: "OCT 17" },
];

export const ThreeRoomCanvas: React.FC<ThreeRoomCanvasProps> = ({
  activeProjectId,
  onClose,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Tour navigation state
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);
  const [inspectedObject, setInspectedObject] = useState<InteractableObjectMeta | null>(null);
  const isFlyingRef = useRef<boolean>(true);
  const isUserInteractingRef = useRef<boolean>(false);

  // Room 1 (MyFinance) Interactive State
  const [financeModule, setFinanceModule] = useState<"ledger" | "features" | "import" | "quality">("ledger");
  const financeModuleRef = useRef<"ledger" | "features" | "import" | "quality">("ledger");

  useEffect(() => {
    financeModuleRef.current = financeModule;
  }, [financeModule]);

  // Room 2 (Smart ICU) Interactive State
  const [isCriticalAlert, setIsCriticalAlert] = useState<boolean>(false);

  // Room 3 (ETS) Interactive State
  const [etsFilter, setEtsFilter] = useState<"all" | "income" | "expense">("all");

  // Camera coordinates interpolation refs
  const targetCamPos = useRef(new THREE.Vector3(0, 3.2, 5.2));
  const targetLookAt = useRef(new THREE.Vector3(0, 1.28, 0));
  const targetFov = useRef<number>(45);

  const waypoints = useMemo(() => {
    if (activeProjectId === "my-finance") return FINANCE_WAYPOINTS;
    if (activeProjectId === "icu-monitoring") return ICU_WAYPOINTS;
    return ETS_WAYPOINTS;
  }, [activeProjectId]);

  const currentWaypoint = waypoints[currentStepIdx] || waypoints[0];

  useEffect(() => {
    const wp = waypoints[currentStepIdx];
    if (wp) {
      targetCamPos.current.set(...wp.camPos);
      targetLookAt.current.set(...wp.lookAt);
      if (wp.fov) targetFov.current = wp.fov;
      isFlyingRef.current = true;
    }
  }, [currentStepIdx, waypoints]);

  // Reset step and states on room change
  useEffect(() => {
    setCurrentStepIdx(0);
    setIsCriticalAlert(false);
    setFinanceModule("ledger");
    setEtsFilter("all");
    setInspectedObject(null);
    isFlyingRef.current = true;
    setIsInfoOpen(false);
  }, [activeProjectId]);

  // ==============================================================
  // EXACT RECONCILED ETS FINANCIAL CALCULATIONS
  // ==============================================================
  const filteredEtsRecords = useMemo(() => {
    if (etsFilter === "income") return ETS_LEDGER.filter((r) => r.type === "income");
    if (etsFilter === "expense") return ETS_LEDGER.filter((r) => r.type === "expense");
    return ETS_LEDGER;
  }, [etsFilter]);

  const etsGlobalTotals = useMemo(() => {
    let income = 0;
    let expense = 0;
    ETS_LEDGER.forEach((r) => {
      if (r.type === "income") income += r.numAmount;
      else expense += r.numAmount;
    });
    return {
      income,
      expense,
      net: income - expense,
    };
  }, []);

  const etsFilterSubtotal = useMemo(() => {
    let sum = 0;
    filteredEtsRecords.forEach((r) => {
      sum += r.numAmount;
    });

    if (etsFilter === "income") {
      return {
        label: "FILTERED INCOME SUBTOTAL",
        badgeLabel: "INCOME SUBTOTAL",
        amountFormatted: `+₹${sum.toLocaleString("en-IN")}`,
        color: "#10b981",
        recordCount: filteredEtsRecords.length,
        subtext: "3 Verified Revenue Contracts (Sample)",
      };
    }

    if (etsFilter === "expense") {
      return {
        label: "FILTERED EXPENSES SUBTOTAL",
        badgeLabel: "EXPENSES SUBTOTAL",
        amountFormatted: `-₹${sum.toLocaleString("en-IN")}`,
        color: "#f43f5e",
        recordCount: filteredEtsRecords.length,
        subtext: "Diesel Fuel, Blades & Field Labor (Sample)",
      };
    }

    const net = etsGlobalTotals.net;
    return {
      label: "FILTERED NET SUBTOTAL",
      badgeLabel: "ALL RECORDS NET",
      amountFormatted: `+₹${net.toLocaleString("en-IN")}`,
      color: "#10b981",
      recordCount: ETS_LEDGER.length,
      subtext: `Sample Gross: ₹${etsGlobalTotals.income.toLocaleString("en-IN")} | Sample Costs: ₹${etsGlobalTotals.expense.toLocaleString("en-IN")}`,
    };
  }, [etsFilter, filteredEtsRecords, etsGlobalTotals]);

  // ==============================================================
  // THREE.JS HIGH-FIDELITY SCENE WITH 3D HOLOGRAPHIC DOME & ORRERY
  // ==============================================================
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = container.clientWidth;
    let height = container.clientHeight;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(
      activeProjectId === "my-finance"
        ? 0x05070d
        : activeProjectId === "icu-monitoring"
        ? 0x0c141a
        : 0x0c0906
    );

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(...currentWaypoint.camPos);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 2. OrbitControls
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.03;
    controls.minDistance = 0.8;
    controls.maxDistance = 14;

    controls.addEventListener("start", () => {
      isUserInteractingRef.current = true;
    });

    controls.addEventListener("end", () => {
      setTimeout(() => {
        isUserInteractingRef.current = false;
      }, 2000);
    });

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(animationFrameId);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost, false);

    // 3. Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(
      0xffffff,
      activeProjectId === "icu-monitoring" ? 0.76 : 0.44
    );
    scene.add(ambientLight);

    const mainSpot = new THREE.SpotLight(
      0xffffff,
      activeProjectId === "icu-monitoring" ? 3.8 : 3.2
    );
    mainSpot.position.set(
      activeProjectId === "icu-monitoring" ? 0.6 : 4.5,
      7.5,
      activeProjectId === "icu-monitoring" ? 4.2 : 5.5
    );
    mainSpot.angle = Math.PI / 3.4;
    mainSpot.penumbra = 0.35;
    mainSpot.castShadow = true;
    mainSpot.shadow.mapSize.width = 2048;
    mainSpot.shadow.mapSize.height = 2048;
    mainSpot.shadow.bias = -0.0004;
    scene.add(mainSpot);

    const fillSpot = new THREE.PointLight(
      activeProjectId === "my-finance"
        ? 0x00f0ff
        : activeProjectId === "icu-monitoring"
        ? isCriticalAlert
          ? 0xff2244
          : 0x14b8a6
        : 0xf59e0b,
      isCriticalAlert ? 4.4 : activeProjectId === "icu-monitoring" ? 3.2 : 2.4,
      15
    );
    fillSpot.position.set(-3.2, 3.2, -1.8);
    scene.add(fillSpot);

    const rimLight = new THREE.DirectionalLight(
      activeProjectId === "my-finance"
        ? 0x38bdf8
        : activeProjectId === "icu-monitoring"
        ? isCriticalAlert
          ? 0xff4444
          : 0x5eead4
        : 0xfbbf24,
      activeProjectId === "icu-monitoring" ? 1.5 : 0.9
    );
    rimLight.position.set(-5, 4, 4);
    scene.add(rimLight);

    // Subtle atmospheric dust particles
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 11;
      particlePositions[i + 1] = Math.random() * 4.2;
      particlePositions[i + 2] = (Math.random() - 0.5) * 11;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color:
        activeProjectId === "my-finance"
          ? 0x00f0ff
          : activeProjectId === "icu-monitoring"
          ? isCriticalAlert
            ? 0xff4444
            : 0x2dd4bf
          : 0xf59e0b,
      size: 0.028,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Dynamic Canvas Texture References
    let monitorCanvas: HTMLCanvasElement | null = null;
    let monitorCtx: CanvasRenderingContext2D | null = null;
    let dynamicTexture: THREE.CanvasTexture | null = null;
    let phoneCanvas: HTMLCanvasElement | null = null;
    let phoneCtx: CanvasRenderingContext2D | null = null;
    let phoneTexture: THREE.CanvasTexture | null = null;
    let ecgTime = 0;

    // Raycast Registry
    const interactables: Array<{
      mesh: THREE.Object3D;
      meta: InteractableObjectMeta;
    }> = [];

    const registerInteractable = (mesh: THREE.Object3D, meta: InteractableObjectMeta) => {
      mesh.userData = { isInteractable: true, meta };
      interactables.push({ mesh, meta });
    };

    // Room 1 Animation Refs
    let financeCoreCube: THREE.Mesh | null = null;
    let financeOrbitRing: THREE.Mesh | null = null;

    // ==============================================================
    // ROOM 1: MY FINANCE — FULL-STACK DJANGO + REACT NATIVE STUDIO
    // ==============================================================
    if (activeProjectId === "my-finance") {
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(10.5, 10.5),
        new THREE.MeshStandardMaterial({
          color: 0x101318,
          roughness: 0.72,
          metalness: 0.14,
        })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);

      const floorGrid = new THREE.GridHelper(10.5, 21, 0x00f0ff, 0x1c2533);
      floorGrid.position.y = 0.001;
      scene.add(floorGrid);

      // Back Wall with Geometric Panels
      const backWall = new THREE.Mesh(
        new THREE.PlaneGeometry(10.5, 5.2),
        new THREE.MeshStandardMaterial({ color: 0x0b0f17, roughness: 0.9 })
      );
      backWall.position.set(0, 2.6, -4.2);
      backWall.receiveShadow = true;
      scene.add(backWall);

      for (let x = -3.0; x <= 3.0; x += 0.85) {
        for (let y = 1.9; y <= 3.7; y += 0.75) {
          const hex = new THREE.Mesh(
            new THREE.CylinderGeometry(0.36, 0.36, 0.045, 6),
            new THREE.MeshStandardMaterial({ color: 0x15202e, roughness: 0.72 })
          );
          hex.rotation.x = Math.PI / 2;
          hex.position.set(x, y, -4.17);
          scene.add(hex);
        }
      }

      // Developer Desk
      const deskGroup = new THREE.Group();
      const tabletop = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 0.055, 1.1),
        new THREE.MeshStandardMaterial({
          color: 0x2a1d14,
          roughness: 0.6,
          metalness: 0.08,
        })
      );
      tabletop.position.set(0, 0.96, 0);
      tabletop.castShadow = true;
      tabletop.receiveShadow = true;
      deskGroup.add(tabletop);

      const legMat = new THREE.MeshStandardMaterial({ color: 0x111317, metalness: 0.85, roughness: 0.25 });
      const legGeo = new THREE.BoxGeometry(0.08, 0.93, 0.08);
      [-0.98, 0.98].forEach((x) => {
        const leg = new THREE.Mesh(legGeo, legMat);
        leg.position.set(x, 0.465, 0);
        leg.castShadow = true;
        deskGroup.add(leg);

        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.045, 0.88), legMat);
        foot.position.set(x, 0.022, 0);
        foot.castShadow = true;
        deskGroup.add(foot);
      });

      // Ultrawide Backend Console Display
      monitorCanvas = document.createElement("canvas");
      monitorCanvas.width = 800;
      monitorCanvas.height = 380;
      monitorCtx = monitorCanvas.getContext("2d");
      dynamicTexture = new THREE.CanvasTexture(monitorCanvas);

      const monitorGroup = new THREE.Group();
      const armBase = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 16), legMat);
      armBase.position.set(0, 1.2, -0.42);
      armBase.castShadow = true;
      monitorGroup.add(armBase);

      const screenBezel = new THREE.Mesh(
        new THREE.BoxGeometry(1.28, 0.58, 0.045),
        new THREE.MeshStandardMaterial({ color: 0x101318, metalness: 0.82, roughness: 0.22 })
      );
      screenBezel.position.set(0, 1.54, -0.26);
      screenBezel.castShadow = true;
      monitorGroup.add(screenBezel);

      const screenDisplay = new THREE.Mesh(
        new THREE.PlaneGeometry(1.23, 0.53),
        new THREE.MeshBasicMaterial({ map: dynamicTexture })
      );
      screenDisplay.position.set(0, 1.54, -0.236);
      monitorGroup.add(screenDisplay);

      const rearGlow = new THREE.PointLight(0x00f0ff, 1.4, 2.5);
      rearGlow.position.set(0, 1.54, -0.44);
      monitorGroup.add(rearGlow);

      deskGroup.add(monitorGroup);
      registerInteractable(screenBezel, {
        id: "finance-monitor",
        name: "BACKEND CONSOLE // DJANGO 5.2 + 18 INVARIANTS",
        category: "IN ACTIVE DEVELOPMENT",
        specs: "Django 5.2 LTS · DRF · PostgreSQL 18 · Python 3.13 · pytest (~1,000 tests)",
        role: "Double-entry append-only INR ledger with exact decimals, database triggers, and a read-only command checking 18 invariants. Click to cycle module panels.",
        stationIdx: 1,
        actionLabel: "CYCLE MODULE PANEL",
      });

      // Center Floating Double-Entry Ledger Prism
      const coreGroup = new THREE.Group();
      coreGroup.position.set(0, 1.15, 0.08);
      const prism = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.075, 0),
        new THREE.MeshStandardMaterial({
          color: 0x0ea5e9,
          emissive: 0x00f0ff,
          emissiveIntensity: 1.6,
          metalness: 0.7,
          roughness: 0.2,
        })
      );
      coreGroup.add(prism);
      financeCoreCube = prism;
      registerInteractable(prism, {
        id: "finance-core",
        name: "DOUBLE-ENTRY APPEND-ONLY PRISM",
        category: "LEDGER INTEGRITY",
        specs: "Exact Decimals · Reverse/Correct Only · 12 Phases / 4 Releases",
        role: "Represents immutable double-entry postings: money uses exact decimals (never float), enforced by PostgreSQL triggers.",
        stationIdx: 0,
        actionLabel: "OVERVIEW STUDIO",
      });

      const orbitRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.004, 12, 40),
        new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.75 })
      );
      orbitRing.rotation.x = Math.PI / 2.3;
      coreGroup.add(orbitRing);
      financeOrbitRing = orbitRing;
      deskGroup.add(coreGroup);

      // 3D Smartphone on Angled Dock (React Native · Expo · TypeScript)
      phoneCanvas = document.createElement("canvas");
      phoneCanvas.width = 240;
      phoneCanvas.height = 420;
      phoneCtx = phoneCanvas.getContext("2d");
      phoneTexture = new THREE.CanvasTexture(phoneCanvas);

      const phoneStandGroup = new THREE.Group();
      phoneStandGroup.position.set(-0.72, 0.99, 0.16);
      phoneStandGroup.rotation.y = 0.35;

      const dockBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.025, 0.18),
        new THREE.MeshStandardMaterial({ color: 0x181c24, metalness: 0.85, roughness: 0.25 })
      );
      phoneStandGroup.add(dockBase);

      const phoneBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.31, 0.018),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.2 })
      );
      phoneBody.position.set(0, 0.17, 0);
      phoneBody.rotation.x = -0.22;
      phoneBody.castShadow = true;
      phoneStandGroup.add(phoneBody);

      const phoneScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.142, 0.282),
        new THREE.MeshBasicMaterial({ map: phoneTexture })
      );
      phoneScreen.position.set(0, 0.172, 0.01);
      phoneScreen.rotation.x = -0.22;
      phoneStandGroup.add(phoneScreen);

      deskGroup.add(phoneStandGroup);
      registerInteractable(phoneBody, {
        id: "finance-phone",
        name: "OFFLINE-FIRST MOBILE // EXPO SDK 58",
        category: "~270 MOBILE TESTS",
        specs: "React Native · TS (strict) · expo-router · TanStack Query · expo-sqlite · NativeWind",
        role: "Works offline via expo-sqlite and syncs safely with idempotent requests and conflict handling. Tokens stay only in secure storage.",
        stationIdx: 2,
        actionLabel: "INSPECT MOBILE APP",
      });

      // 3-Bay PostgreSQL Storage Vault
      const vaultGroup = new THREE.Group();
      const vaultEnclosure = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.18, 0.34),
        new THREE.MeshStandardMaterial({ color: 0x181c24, metalness: 0.88, roughness: 0.2 })
      );
      vaultEnclosure.position.set(0.82, 1.08, 0.05);
      vaultEnclosure.castShadow = true;
      vaultGroup.add(vaultEnclosure);

      for (let b = 0; b < 3; b++) {
        const slot = new THREE.Mesh(
          new THREE.BoxGeometry(0.22, 0.028, 0.01),
          new THREE.MeshStandardMaterial({ color: 0x090b0e })
        );
        slot.position.set(0.82, 1.13 - b * 0.048, 0.221);
        vaultGroup.add(slot);

        const bayLed = new THREE.Mesh(
          new THREE.SphereGeometry(0.007, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        bayLed.position.set(0.9, 1.13 - b * 0.048, 0.223);
        vaultGroup.add(bayLed);
      }
      deskGroup.add(vaultGroup);
      registerInteractable(vaultEnclosure, {
        id: "finance-db",
        name: "POSTGRESQL 18 VAULT // TRIGGERS & IMPORT QUEUE",
        category: "SECURITY & IMPORTS",
        specs: "DB Triggers · JWT Auth · Import Review Queue (In Progress)",
        role: "Enforces append-only rules and holds uploaded bank statement rows in a review queue: nothing posts without approval, with duplicate detection and balance reconciliation.",
        stationIdx: 3,
        actionLabel: "INSPECT VAULT",
      });

      // Keyboard, Mouse & Mug
      const keyboard = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.022, 0.19),
        new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.45, metalness: 0.35 })
      );
      keyboard.position.set(-0.08, 1.006, 0.36);
      keyboard.castShadow = true;
      deskGroup.add(keyboard);

      const mouse = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.035, 0.13),
        new THREE.MeshStandardMaterial({ color: 0x1f232d, roughness: 0.4 })
      );
      mouse.position.set(0.32, 1.008, 0.36);
      mouse.castShadow = true;
      deskGroup.add(mouse);

      const mug = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.035, 0.09, 16),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.1 })
      );
      mug.position.set(0.56, 1.035, 0.32);
      mug.castShadow = true;
      deskGroup.add(mug);

      scene.add(deskGroup);

      // Ergonomic Office Chair
      const chairGroup = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5;
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.04), legMat);
        leg.position.set(Math.cos(angle) * 0.22, 0.08, Math.sin(angle) * 0.22);
        leg.rotation.y = -angle;
        chairGroup.add(leg);
      }

      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 0.42, 16),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.1 })
      );
      stem.position.set(0, 0.25, 0);
      chairGroup.add(stem);

      const seat = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 0.075, 0.52),
        new THREE.MeshStandardMaterial({ color: 0x181a20, roughness: 0.85 })
      );
      seat.position.set(0, 0.48, 0);
      seat.castShadow = true;
      chairGroup.add(seat);

      const backrest = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.6, 0.04),
        new THREE.MeshStandardMaterial({ color: 0x1e222b, roughness: 0.9 })
      );
      backrest.position.set(0, 0.82, 0.24);
      backrest.rotation.x = 0.08;
      backrest.castShadow = true;
      chairGroup.add(backrest);

      chairGroup.position.set(0, 0, 0.92);
      scene.add(chairGroup);
      registerInteractable(seat, {
        id: "finance-chair",
        name: "DEVELOPER WORKSTATION",
        category: "STUDIO HARDWARE",
        specs: "Backend + Mobile Testing Setup",
        role: "Overview of the My Finance development workstation.",
        stationIdx: 0,
        actionLabel: "OVERVIEW STUDIO",
      });
    }

    // ==============================================================
    // ROOM 2: SMART ICU MONITORING — RECOGNIZABLE HOSPITAL BAY
    // ==============================================================
    if (activeProjectId === "icu-monitoring") {
      // 1. Hygienic Polished Hospital Flooring & Patient Care Inlay
      const floorMat = new THREE.MeshStandardMaterial({
        color: 0x223038,
        roughness: 0.28,
        metalness: 0.12,
      });
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(12.0, 12.0), floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);

      // Contrast Sanitary Inlay Zone under Bed
      const inlayMat = new THREE.MeshStandardMaterial({
        color: 0x18242b,
        roughness: 0.35,
        metalness: 0.08,
      });
      const inlay = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.8), inlayMat);
      inlay.rotation.x = -Math.PI / 2;
      inlay.position.set(0, 0.002, 0.1);
      inlay.receiveShadow = true;
      scene.add(inlay);

      const floorGrid = new THREE.GridHelper(12.0, 24, 0x14b8a6, 0x1e353f);
      floorGrid.position.y = 0.003;
      scene.add(floorGrid);

      // 2. Hospital Architectural Walls (Back, Left, Right)
      const wallMat = new THREE.MeshStandardMaterial({
        color: 0x23323c,
        roughness: 0.65,
      });
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.0, 5.0, 0.15), wallMat);
      backWall.position.set(0, 2.5, -3.9);
      backWall.receiveShadow = true;
      scene.add(backWall);

      const sideWallMat = new THREE.MeshStandardMaterial({
        color: 0x1e2b34,
        roughness: 0.7,
      });
      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.15, 5.0, 8.5), sideWallMat);
      leftWall.position.set(-5.2, 2.5, 0.35);
      leftWall.receiveShadow = true;
      scene.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.15, 5.0, 8.5), sideWallMat);
      rightWall.position.set(5.2, 2.5, 0.35);
      rightWall.receiveShadow = true;
      scene.add(rightWall);

      // Hospital Wall Baseboard / Skirting
      const skirtingMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 });
      const backSkirting = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.16, 0.18), skirtingMat);
      backSkirting.position.set(0, 0.08, -3.88);
      scene.add(backSkirting);

      // Wall Protection Bumper Crash Rails (Prevents bed & equipment impact)
      const bumperMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });
      const crashRail = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.12, 0.05), bumperMat);
      crashRail.position.set(0, 0.82, -3.81);
      scene.add(crashRail);

      const handrailMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.15 });
      const handrail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 10.8, 16), handrailMat);
      handrail.rotation.z = Math.PI / 2;
      handrail.position.set(0, 1.15, -3.79);
      scene.add(handrail);

      // 3. Cleanroom Ceiling & 4x Recessed LED Troffer Light Fixtures
      const ceilingMat = new THREE.MeshStandardMaterial({ color: 0x1a252c, roughness: 0.8 });
      const ceiling = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.15, 8.5), ceilingMat);
      ceiling.position.set(0, 4.8, 0.35);
      scene.add(ceiling);

      const trofferBezelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 });
      const trofferLightMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
      [
        [-1.6, -1.0],
        [1.6, -1.0],
        [-1.6, 1.8],
        [1.6, 1.8],
      ].forEach(([tx, tz]) => {
        const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 0.8), trofferBezelMat);
        bezel.position.set(tx, 4.74, tz);
        scene.add(bezel);

        const diffuser = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.7), trofferLightMat);
        diffuser.rotation.x = Math.PI / 2;
        diffuser.position.set(tx, 4.71, tz);
        scene.add(diffuser);
      });

      // Dedicated Overhead Clinical Examination Light right above the patient bed
      const overheadExamLight = new THREE.PointLight(0xffffff, 2.6, 8.5);
      overheadExamLight.position.set(0, 3.8, 0);
      scene.add(overheadExamLight);

      // 4. Ceiling Privacy Curtain Track & Antimicrobial Cubicle Curtain
      const trackCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(2.4, 4.4, -3.6),
        new THREE.Vector3(2.4, 4.4, 1.2),
        new THREE.Vector3(2.4, 4.4, 2.5),
        new THREE.Vector3(3.8, 4.4, 2.5),
      ]);
      const trackMesh = new THREE.Mesh(
        new THREE.TubeGeometry(trackCurve, 32, 0.018, 8, false),
        handrailMat
      );
      scene.add(trackMesh);

      // Semi-drawn pleated hospital curtain in calming medical teal/sage
      const curtainMat = new THREE.MeshStandardMaterial({
        color: 0x1b434c,
        roughness: 0.85,
        side: THREE.DoubleSide,
      });
      for (let ci = 0; ci < 8; ci++) {
        const pleat = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.1, 12), curtainMat);
        pleat.position.set(2.4 + (ci % 2 === 0 ? 0.025 : -0.025), 2.85, 1.2 + ci * 0.16);
        scene.add(pleat);
      }

      // 5. Architectural Medical Headwall Console Unit
      const headwallMat = new THREE.MeshStandardMaterial({
        color: 0xd1d5db,
        metalness: 0.72,
        roughness: 0.25,
      });
      const headwall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.15, 0.12), headwallMat);
      headwall.position.set(0, 1.95, -3.78);
      headwall.castShadow = true;
      scene.add(headwall);

      // Overbed Indirect Examination Luminaire Strip
      const overbedLightBar = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 0.05, 0.08),
        new THREE.MeshBasicMaterial({ color: 0xf1f5f9 })
      );
      overbedLightBar.position.set(0, 2.55, -3.74);
      scene.add(overbedLightBar);

      // Color-Coded Medical Gas Terminal Outlets (ISO / NFPA Medical Standard)
      // Green = O2, Yellow = Medical Air, White = Vacuum / Suction, Blue = Reserve
      const gasTerminalColors = [
        { col: 0x16a34a, label: "O2", x: -1.75 },
        { col: 0xeab308, label: "AIR", x: -1.35 },
        { col: 0xf8fafc, label: "VAC", x: -0.95 },
        { col: 0x2563eb, label: "N2O", x: -0.55 },
      ];
      gasTerminalColors.forEach(({ col, x }) => {
        // Outer chrome collar
        const collar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, 0.03, 16),
          handrailMat
        );
        collar.rotation.x = Math.PI / 2;
        collar.position.set(x, 1.95, -3.71);
        scene.add(collar);

        // Color-coded gas terminal face
        const terminal = new THREE.Mesh(
          new THREE.CylinderGeometry(0.042, 0.042, 0.035, 16),
          new THREE.MeshStandardMaterial({ color: col, metalness: 0.65, roughness: 0.3 })
        );
        terminal.rotation.x = Math.PI / 2;
        terminal.position.set(x, 1.95, -3.7);
        scene.add(terminal);
      });

      // Wall-Mounted Suction Canister Jar connected to Vacuum outlet
      const canisterMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.75,
        roughness: 0.18,
      });
      const suctionCanister = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.07, 0.28, 16), canisterMat);
      suctionCanister.position.set(-0.95, 1.58, -3.68);
      scene.add(suctionCanister);

      const canisterLid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.082, 0.082, 0.04, 16),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 })
      );
      canisterLid.position.set(-0.95, 1.74, -3.68);
      scene.add(canisterLid);

      // Red Emergency Hospital Electrical Outlets & Dual Sockets
      const emergencyOutletMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });
      for (let ei = 0; ei < 4; ei++) {
        const emSocket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 0.02), emergencyOutletMat);
        emSocket.position.set(0.65 + ei * 0.14, 1.95, -3.71);
        scene.add(emSocket);
      }

      // Nurse Call & Code Blue Panel
      const nurseCallPanel = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.32, 0.025),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
      );
      nurseCallPanel.position.set(1.5, 1.95, -3.71);
      scene.add(nurseCallPanel);

      const codeBlueBtn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 0.02, 16),
        new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.2 })
      );
      codeBlueBtn.rotation.x = Math.PI / 2;
      codeBlueBtn.position.set(1.5, 2.02, -3.69);
      scene.add(codeBlueBtn);

      // 6. High-Fidelity ICU Patient Bed (Articulated 30° Fowler Incline)
      const bedGroup = new THREE.Group();

      // Lower Chassis & Hydraulic Dual Lift Columns
      const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.3 });
      const lowerFrame = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.16, 2.38), frameMat);
      lowerFrame.position.set(0, 0.32, 0);
      lowerFrame.castShadow = true;
      bedGroup.add(lowerFrame);

      // Dual Telescopic Lift Columns
      const colMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.2 });
      [-0.6, 0.6].forEach((cz) => {
        const liftCol = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.3, 16), colMat);
        liftCol.position.set(0, 0.44, cz);
        liftCol.castShadow = true;
        bedGroup.add(liftCol);
      });

      // 4 Heavy-Duty Central Locking Twin-Wheel Hospital Casters
      const casterForkMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.18 });
      const casterWheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.4 });
      [
        [-0.64, 0.12, -0.98],
        [0.64, 0.12, -0.98],
        [-0.64, 0.12, 0.98],
        [0.64, 0.12, 0.98],
      ].forEach(([wx, wy, wz]) => {
        const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 12), casterForkMat);
        fork.position.set(wx, wy + 0.05, wz);
        bedGroup.add(fork);

        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.075, 16), casterWheelMat);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wx, wy, wz);
        wheel.castShadow = true;
        bedGroup.add(wheel);
      });

      // Central Brake & Steer Locking Pedals (Red Brake, Green Steer)
      const brakePedal = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.035, 0.08),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 })
      );
      brakePedal.position.set(0.68, 0.15, 0);
      bedGroup.add(brakePedal);

      const steerPedal = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.035, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.3 })
      );
      steerPedal.position.set(-0.68, 0.15, 0);
      bedGroup.add(steerPedal);

      // Backup Chrome Oxygen Cylinder on lower frame shelf
      const underbedTank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.85, 16),
        handrailMat
      );
      underbedTank.rotation.x = Math.PI / 2;
      underbedTank.position.set(0, 0.22, 0);
      bedGroup.add(underbedTank);

      // Upper Profiling Deck (Articulated Fowler Incline: Head Section angled 30°)
      const mattressMat = new THREE.MeshStandardMaterial({
        color: 0x164e63,
        roughness: 0.68,
      });

      // Flat Pelvis & Lower Body Section
      const lowerMattress = new THREE.Mesh(
        new THREE.BoxGeometry(1.36, 0.22, 1.28),
        mattressMat
      );
      lowerMattress.position.set(0, 0.64, 0.45);
      lowerMattress.castShadow = true;
      bedGroup.add(lowerMattress);

      // Folded Hospital Blanket in clean medical teal with turned-down white sheet cuff
      const blanketMat = new THREE.MeshStandardMaterial({
        color: 0x0e7490,
        roughness: 0.85,
      });
      const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.13, 1.2), blanketMat);
      blanket.position.set(0, 0.74, 0.5);
      blanket.castShadow = true;
      bedGroup.add(blanket);

      const sheetCuff = new THREE.Mesh(
        new THREE.BoxGeometry(1.38, 0.08, 0.14),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })
      );
      sheetCuff.position.set(0, 0.77, -0.12);
      bedGroup.add(sheetCuff);

      // Inclined Head / Fowler Section (30° Angle)
      const headMattressGroup = new THREE.Group();
      headMattressGroup.position.set(0, 0.58, -0.18);
      headMattressGroup.rotation.x = 0.32; // ~20-30° Fowler incline

      const headMattress = new THREE.Mesh(
        new THREE.BoxGeometry(1.36, 0.22, 0.98),
        mattressMat
      );
      headMattress.position.set(0, 0.06, -0.45);
      headMattress.castShadow = true;
      headMattressGroup.add(headMattress);

      // Contoured Foam Hospital Pillow with anatomical head indent
      const pillowMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.13, 0.46), pillowMat);
      pillow.position.set(0, 0.2, -0.62);
      pillow.castShadow = true;
      headMattressGroup.add(pillow);

      bedGroup.add(headMattressGroup);

      // Molded ABS Medical Headboard & Footboard (Clean Light-Gray with Push Handles)
      const boardMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.38,
        metalness: 0.15,
      });
      const headboard = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.74, 0.09), boardMat);
      headboard.position.set(0, 0.88, -1.2);
      headboard.castShadow = true;
      bedGroup.add(headboard);

      // Push Grab Handles on Headboard
      const handleMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.3 });
      [-0.52, 0.52].forEach((hx) => {
        const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.28, 12), handleMat);
        grip.position.set(hx, 1.24, -1.2);
        bedGroup.add(grip);
      });

      const footboard = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.52, 0.09), boardMat);
      footboard.position.set(0, 0.76, 1.2);
      footboard.castShadow = true;
      bedGroup.add(footboard);

      // Clear Acrylic Patient Chart Holder on Footboard
      const chartHolder = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.3, 0.03),
        new THREE.MeshStandardMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.75 })
      );
      chartHolder.position.set(0, 0.76, 1.25);
      bedGroup.add(chartHolder);

      // 4x Split Foldable Safety Siderails with Angle Degree Gauge
      [-0.7, 0.7].forEach((rx) => {
        // Upper Head Siderail (Inclined with Backrest)
        const upperRailGroup = new THREE.Group();
        upperRailGroup.position.set(rx, 0.68, -0.18);
        upperRailGroup.rotation.x = 0.32;

        const topRailMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.024, 0.024, 0.78, 16),
          handrailMat
        );
        topRailMesh.rotation.x = Math.PI / 2;
        topRailMesh.position.set(0, 0.28, -0.42);
        upperRailGroup.add(topRailMesh);

        for (let sp = -0.68; sp <= -0.16; sp += 0.18) {
          const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.26, 8), handrailMat);
          spindle.position.set(0, 0.15, sp);
          upperRailGroup.add(spindle);
        }
        bedGroup.add(upperRailGroup);

        // Lower Foot Siderail (Horizontal)
        const lowerRailTop = new THREE.Mesh(
          new THREE.CylinderGeometry(0.024, 0.024, 0.78, 16),
          handrailMat
        );
        lowerRailTop.rotation.x = Math.PI / 2;
        lowerRailTop.position.set(rx, 0.92, 0.55);
        bedGroup.add(lowerRailTop);

        for (let sp = 0.25; sp <= 0.85; sp += 0.2) {
          const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.26, 8), handrailMat);
          spindle.position.set(rx, 0.79, sp);
          bedGroup.add(spindle);
        }
      });

      scene.add(bedGroup);
      registerInteractable(lowerMattress, {
        id: "icu-bed",
        name: "CRITICAL CARE HOSPITAL BED",
        category: "PATIENT ENVIRONMENT",
        specs: "Articulating Profiling Deck · 30° Fowler Incline · Split Safety Rails",
        role: "Standard ICU care bay configured with split safety siderails, central locking casters, and emergency CPR quick-drop lever.",
        stationIdx: 0,
        actionLabel: "OVERVIEW ICU BAY",
      });

      // 7. Bedside Physiological Vitals Monitor Cart
      const cartGroup = new THREE.Group();

      // 5-Star Caster Mobile Base
      const monitorBaseY = 0.08;
      for (let bi = 0; bi < 5; bi++) {
        const rad = (bi * 2 * Math.PI) / 5;
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.32), handrailMat);
        leg.position.set(1.15 + Math.sin(rad) * 0.18, monitorBaseY, 0.1 + Math.cos(rad) * 0.18);
        leg.rotation.y = rad;
        cartGroup.add(leg);

        const miniCaster = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.025, 12), casterWheelMat);
        miniCaster.rotation.z = Math.PI / 2;
        miniCaster.position.set(1.15 + Math.sin(rad) * 0.34, monitorBaseY - 0.02, 0.1 + Math.cos(rad) * 0.34);
        cartGroup.add(miniCaster);
      }

      // Aluminum Support Mast & Articulated Dual-Pivot Arm
      const cartPole = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 1.48, 16), handrailMat);
      cartPole.position.set(1.15, 0.78, 0.1);
      cartPole.castShadow = true;
      cartGroup.add(cartPole);

      // Lower Accessory Stainless Utility Tray
      const basket = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.18, 0.26),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 })
      );
      basket.position.set(1.15, 0.65, 0.1);
      cartGroup.add(basket);

      // 19" Medical Monitor Enclosure (Anti-Microbial Medical Off-White Housing)
      const monitorEnclosure = new THREE.Mesh(
        new THREE.BoxGeometry(0.78, 0.54, 0.09),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.15 })
      );
      monitorEnclosure.position.set(1.05, 1.48, 0.1);
      monitorEnclosure.rotation.y = -0.45;
      monitorEnclosure.castShadow = true;
      cartGroup.add(monitorEnclosure);

      // Front Display Dark Bezel
      const screenBezel = new THREE.Mesh(
        new THREE.PlaneGeometry(0.74, 0.5),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
      );
      screenBezel.position.set(1.031, 1.48, 0.144);
      screenBezel.rotation.y = -0.45;
      cartGroup.add(screenBezel);

      // Rotary Navigation Dial ("Trim Knob") on front bezel
      const trimKnob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.026, 0.026, 0.02, 16),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.2 })
      );
      trimKnob.rotation.x = Math.PI / 2;
      trimKnob.position.set(1.28, 1.3, 0.26);
      cartGroup.add(trimKnob);

      // Silicone Alarm Lightbar across Top Edge
      const alarmBarMat = new THREE.MeshBasicMaterial({
        color: isCriticalAlert ? 0xef4444 : 0x14b8a6,
      });
      const alarmBar = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.04, 0.06), alarmBarMat);
      alarmBar.position.set(1.05, 1.76, 0.1);
      alarmBar.rotation.y = -0.45;
      cartGroup.add(alarmBar);

      // Emergency Strobe Point Light when Critical Alert is Active
      if (isCriticalAlert) {
        const alarmStrobeLight = new THREE.PointLight(0xef4444, 4.2, 5.5);
        alarmStrobeLight.position.set(1.05, 1.82, 0.1);
        cartGroup.add(alarmStrobeLight);
      }

      // Multi-Parameter Dynamic Canvas Screen
      monitorCanvas = document.createElement("canvas");
      monitorCanvas.width = 540;
      monitorCanvas.height = 360;
      monitorCtx = monitorCanvas.getContext("2d");
      dynamicTexture = new THREE.CanvasTexture(monitorCanvas);

      const monitorDisplay = new THREE.Mesh(
        new THREE.PlaneGeometry(0.71, 0.46),
        new THREE.MeshBasicMaterial({ map: dynamicTexture })
      );
      monitorDisplay.position.set(1.028, 1.48, 0.148);
      monitorDisplay.rotation.y = -0.45;
      cartGroup.add(monitorDisplay);

      // Patient Lead Cables Routed to Bed (ECG, SpO2, NIBP)
      const cableCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.05, 1.25, 0.1),
        new THREE.Vector3(0.95, 0.95, 0.25),
        new THREE.Vector3(0.72, 0.78, 0.15),
      ]);
      const cableMesh = new THREE.Mesh(
        new THREE.TubeGeometry(cableCurve, 20, 0.014, 8, false),
        new THREE.MeshStandardMaterial({ color: 0x14b8a6, roughness: 0.5 })
      );
      cartGroup.add(cableMesh);

      scene.add(cartGroup);

      registerInteractable(monitorEnclosure, {
        id: "icu-monitor",
        name: "BEDSIDE PHYSIOLOGICAL VITALS MONITOR",
        category: "CONTINUOUS TELEMETRY",
        specs: "19\" Medical Anti-Glare · Live Sweep ECG & Pleth · Automated Sepsis Classifier",
        role: "Live multi-parameter telemetry displaying simulated vital signs and real-time sepsis probability score. Click to simulate emergency alert.",
        stationIdx: 1,
        actionLabel: isCriticalAlert ? "RESET TO NORMAL" : "TRIGGER CRITICAL ALERT",
      });

      // 8. Intensive Care Mechanical Ventilator Cart
      const ventGroup = new THREE.Group();

      // Mobile Ventilator Trolley Base with Casters
      const ventBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.12, 0.52),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
      );
      ventBase.position.set(-1.28, 0.14, -0.45);
      ventBase.castShadow = true;
      ventGroup.add(ventBase);

      [-0.22, 0.22].forEach((vx) => {
        [-0.2, 0.2].forEach((vz) => {
          const vWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12), casterWheelMat);
          vWheel.rotation.z = Math.PI / 2;
          vWheel.position.set(-1.28 + vx, 0.06, -0.45 + vz);
          ventGroup.add(vWheel);
        });
      });

      // Modern Ventilator Casing (Clean Medical White & Slate)
      const ventBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 1.08, 0.46),
        new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.3, roughness: 0.35 })
      );
      ventBody.position.set(-1.28, 0.7, -0.45);
      ventBody.castShadow = true;
      ventGroup.add(ventBody);

      // Rear Gas Connections (Green O2 & Yellow Air Hoses to Headwall)
      const o2HoseCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.28, 0.8, -0.68),
        new THREE.Vector3(-1.45, 1.2, -2.2),
        new THREE.Vector3(-1.75, 1.95, -3.7),
      ]);
      const o2Hose = new THREE.Mesh(
        new THREE.TubeGeometry(o2HoseCurve, 24, 0.016, 8, false),
        new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.4 })
      );
      ventGroup.add(o2Hose);

      // Tilted 12" Ventilator Touchscreen Display
      const ventScreenGroup = new THREE.Group();
      ventScreenGroup.position.set(-1.28, 1.3, -0.42);
      ventScreenGroup.rotation.x = -0.22;

      const ventScreen = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.34, 0.04),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
      );
      ventScreenGroup.add(ventScreen);

      const ventDisplayFace = new THREE.Mesh(
        new THREE.PlaneGeometry(0.44, 0.3),
        new THREE.MeshBasicMaterial({ color: 0x0284c7 })
      );
      ventDisplayFace.position.set(0, 0, 0.022);
      ventScreenGroup.add(ventDisplayFace);
      ventGroup.add(ventScreenGroup);

      // Active Heated Humidifier Water Chamber
      const humidifierChamber = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.22, 16),
        new THREE.MeshStandardMaterial({
          color: 0x7dd3fc,
          transparent: true,
          opacity: 0.65,
          roughness: 0.15,
        })
      );
      humidifierChamber.position.set(-1.06, 0.82, -0.25);
      ventGroup.add(humidifierChamber);

      const heaterBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.092, 0.092, 0.05, 16),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.6 })
      );
      heaterBase.position.set(-1.06, 0.7, -0.25);
      ventGroup.add(heaterBase);

      // Articulated Circuit Support Arm & Dual Corrugated Silicone Tubes
      const tubeSupportArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 0.72, 12),
        handrailMat
      );
      tubeSupportArm.rotation.z = -Math.PI / 4;
      tubeSupportArm.position.set(-1.02, 1.05, -0.32);
      ventGroup.add(tubeSupportArm);

      // Blue Inspiratory Corrugated Tube
      const tubeCurve1 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.06, 0.92, -0.25),
        new THREE.Vector3(-0.88, 1.12, -0.45),
        new THREE.Vector3(-0.55, 0.94, -0.72),
      ]);
      const tubeMesh1 = new THREE.Mesh(
        new THREE.TubeGeometry(tubeCurve1, 32, 0.024, 8, false),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35, transparent: true, opacity: 0.88 })
      );
      ventGroup.add(tubeMesh1);

      // White Expiratory Corrugated Tube
      const tubeCurve2 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.22, 0.86, -0.25),
        new THREE.Vector3(-0.92, 1.05, -0.5),
        new THREE.Vector3(-0.55, 0.9, -0.76),
      ]);
      const tubeMesh2 = new THREE.Mesh(
        new THREE.TubeGeometry(tubeCurve2, 32, 0.022, 8, false),
        new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45, transparent: true, opacity: 0.88 })
      );
      ventGroup.add(tubeMesh2);

      // Patient Y-Piece Connector
      const yPiece = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, 0.09, 12),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.9 })
      );
      yPiece.position.set(-0.54, 0.92, -0.74);
      ventGroup.add(yPiece);

      scene.add(ventGroup);

      registerInteractable(ventBody, {
        id: "icu-vent",
        name: "INTENSIVE CARE MECHANICAL VENTILATOR",
        category: "RESPIRATORY LIFE SUPPORT",
        specs: "Active Heated Humidifier · Dual Corrugated Circuit · Tidal Volume Control",
        role: "Maintains mechanical ventilation support with closed-loop pressure and flow monitoring (Simulated prototype setup).",
        stationIdx: 2,
        actionLabel: "INSPECT VENTILATOR",
      });

      // 9. Volumetric Dual-Channel IV Infusion Pump Stand
      const ivGroup = new THREE.Group();

      // 5-Star Chrome Wheeled Base
      const ivBaseY = 0.08;
      for (let ii = 0; ii < 5; ii++) {
        const rad = (ii * 2 * Math.PI) / 5;
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.3), handrailMat);
        leg.position.set(-1.18 + Math.sin(rad) * 0.16, ivBaseY, 0.85 + Math.cos(rad) * 0.16);
        leg.rotation.y = rad;
        ivGroup.add(leg);

        const miniCaster = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.02, 12), casterWheelMat);
        miniCaster.rotation.z = Math.PI / 2;
        miniCaster.position.set(-1.18 + Math.sin(rad) * 0.3, ivBaseY - 0.02, 0.85 + Math.cos(rad) * 0.3);
        ivGroup.add(miniCaster);
      }

      // Telescoping Chrome Pole
      const ivPole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.18, 16), handrailMat);
      ivPole.position.set(-1.18, 1.1, 0.85);
      ivPole.castShadow = true;
      ivGroup.add(ivPole);

      // Top 4 Ram's Horn Hanger Hooks
      [-0.14, 0.14].forEach((hx) => {
        const hook = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 8, 16, Math.PI), handrailMat);
        hook.position.set(-1.18 + hx, 2.14, 0.85);
        hook.rotation.z = Math.PI / 2;
        ivGroup.add(hook);
      });

      // Dual Hanging IV Infusion Bags (1000 mL Saline & 250 mL Medication)
      const salineBagMat = new THREE.MeshStandardMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.72,
        roughness: 0.1,
      });
      const salineBag = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.32, 0.07), salineBagMat);
      salineBag.position.set(-1.28, 1.96, 0.85);
      ivGroup.add(salineBag);

      // Blue Infusion Port & Graduated Lines
      const salinePort = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 0.04, 12),
        new THREE.MeshStandardMaterial({ color: 0x0284c7 })
      );
      salinePort.position.set(-1.28, 1.78, 0.85);
      ivGroup.add(salinePort);

      // Clear Drip Chamber
      const dripChamber1 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, 0.07, 12),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.7 })
      );
      dripChamber1.position.set(-1.28, 1.72, 0.85);
      ivGroup.add(dripChamber1);

      // Second Medicated Bag (250 mL Piggyback)
      const medBag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.06), salineBagMat);
      medBag.position.set(-1.08, 1.98, 0.85);
      ivGroup.add(medBag);

      const medAlertStripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.142, 0.04, 0.062),
        new THREE.MeshBasicMaterial({ color: 0xf97316 })
      );
      medAlertStripe.position.set(-1.08, 2.02, 0.85);
      ivGroup.add(medAlertStripe);

      // Dual-Channel Digital Volumetric Infusion Pump Unit
      const pump = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.34, 0.18),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.15 })
      );
      pump.position.set(-1.18, 1.38, 0.85);
      pump.castShadow = true;
      ivGroup.add(pump);

      // Dual LCD Rate Displays on the Pump Unit
      [-0.06, 0.06].forEach((dx, pi) => {
        const pumpScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.09, 0.06),
          new THREE.MeshBasicMaterial({ color: 0x0284c7 })
        );
        pumpScreen.position.set(-1.18 + dx, 1.44, 0.942);
        ivGroup.add(pumpScreen);

        // LED Indicator Status
        const runLed = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, 0.01, 8),
          new THREE.MeshBasicMaterial({ color: 0x10b981 })
        );
        runLed.rotation.x = Math.PI / 2;
        runLed.position.set(-1.18 + dx, 1.38, 0.942);
        ivGroup.add(runLed);
      });

      // Clear IV Tubing Draping gracefully towards patient bed
      const ivTubeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.28, 1.68, 0.85),
        new THREE.Vector3(-1.18, 1.25, 0.85),
        new THREE.Vector3(-0.95, 0.95, 0.65),
        new THREE.Vector3(-0.68, 0.78, 0.45),
      ]);
      const ivTubeMesh = new THREE.Mesh(
        new THREE.TubeGeometry(ivTubeCurve, 24, 0.009, 8, false),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.65 })
      );
      ivGroup.add(ivTubeMesh);

      scene.add(ivGroup);

      registerInteractable(pump, {
        id: "icu-iv",
        name: "VOLUMETRIC IV INFUSION PUMP & STAND",
        category: "FLUID THERAPY",
        specs: "Dual-Channel Infusion · 0.9% Normal Saline · Anti-Free-Flow Clamp",
        role: "Delivers precision intravenous fluid and vasopressor titration as part of standard critical care protocol.",
        stationIdx: 2,
        actionLabel: "INSPECT INFUSION",
      });
    }

    // ==============================================================
    // ROOM 3: ETS — AGRIBUSINESS WORKSHOP & FLEET OPERATIONS
    // ==============================================================
    if (activeProjectId === "ets-expense") {
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(12.5, 12.5),
        new THREE.MeshStandardMaterial({ color: 0x1e1914, roughness: 0.78, metalness: 0.15 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);

      const floorGrid = new THREE.GridHelper(12.5, 25, 0xf59e0b, 0x33261a);
      floorGrid.position.y = 0.001;
      scene.add(floorGrid);

      const backWall = new THREE.Mesh(
        new THREE.PlaneGeometry(12.5, 5.6),
        new THREE.MeshStandardMaterial({ color: 0x17130e, roughness: 0.9 })
      );
      backWall.position.set(0, 2.8, -4.6);
      backWall.receiveShadow = true;
      scene.add(backWall);

      const tractorGroup = new THREE.Group();
      const tractorGreen = new THREE.MeshStandardMaterial({ color: 0x15803d, metalness: 0.62, roughness: 0.32 });
      const tractorYellow = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.72, roughness: 0.28 });
      const tireRubber = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.92, metalness: 0.08 });

      const engineHood = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.78, 1.85), tractorGreen);
      engineHood.position.set(-1.6, 1.08, -0.6);
      engineHood.castShadow = true;
      tractorGroup.add(engineHood);

      const frontGrille = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.55, 0.05),
        new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.85 })
      );
      frontGrille.position.set(-1.6, 1.05, -1.53);
      tractorGroup.add(frontGrille);

      [-0.32, 0.32].forEach((dx) => {
        const headlight = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16),
          new THREE.MeshBasicMaterial({ color: 0xfef08a })
        );
        headlight.rotation.x = Math.PI / 2;
        headlight.position.set(-1.6 + dx, 1.25, -1.54);
        tractorGroup.add(headlight);
      });

      const exhaustStack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.048, 1.2, 16),
        new THREE.MeshStandardMaterial({ color: 0x27272a, metalness: 0.92, roughness: 0.18 })
      );
      exhaustStack.position.set(-1.25, 1.9, -0.9);
      exhaustStack.castShadow = true;
      tractorGroup.add(exhaustStack);

      // Operator Cab with Steel ROPS Frame & Tinted Glass Enclosure
      const cabGlass = new THREE.Mesh(
        new THREE.BoxGeometry(1.22, 1.34, 1.25),
        new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          transparent: true,
          opacity: 0.45,
          roughness: 0.12,
          metalness: 0.85,
        })
      );
      cabGlass.position.set(-1.6, 1.82, 0.48);
      tractorGroup.add(cabGlass);

      // 4x Steel Cab ROPS Roll-Cage Uprights
      const pillarMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.45, metalness: 0.82 });
      [
        [-0.58, -0.58],
        [0.58, -0.58],
        [-0.58, 0.58],
        [0.58, 0.58],
      ].forEach(([px, pz]) => {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.36, 12), pillarMat);
        pillar.position.set(-1.6 + px, 1.82, 0.48 + pz);
        pillar.castShadow = true;
        tractorGroup.add(pillar);
      });

      // Interior High-Back Driver Seat & Steering Column
      const seatMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.85 });
      const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.46), seatMat);
      seatCushion.position.set(-1.6, 1.45, 0.5);
      tractorGroup.add(seatCushion);

      const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.52, 0.1), seatMat);
      seatBack.position.set(-1.6, 1.72, 0.68);
      tractorGroup.add(seatBack);

      const steeringColumn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, 0.45, 8),
        new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.8 })
      );
      steeringColumn.rotation.x = -0.4;
      steeringColumn.position.set(-1.6, 1.55, 0.28);
      tractorGroup.add(steeringColumn);

      const steeringWheel = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.022, 8, 20),
        new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.6 })
      );
      steeringWheel.rotation.x = -0.4;
      steeringWheel.position.set(-1.6, 1.7, 0.22);
      tractorGroup.add(steeringWheel);

      const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.13, 1.45), tractorYellow);
      cabRoof.position.set(-1.6, 2.52, 0.5);
      cabRoof.castShadow = true;
      tractorGroup.add(cabRoof);

      const beaconLight = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 0.08, 16),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      beaconLight.position.set(-1.6, 2.62, 0.5);
      tractorGroup.add(beaconLight);

      [-0.88, 0.88].forEach((offset) => {
        const rearTire = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.4, 24), tireRubber);
        rearTire.rotation.z = Math.PI / 2;
        rearTire.position.set(-1.6 + offset, 0.8, 0.6);
        rearTire.castShadow = true;
        tractorGroup.add(rearTire);

        const yellowRim = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.42), tractorYellow);
        yellowRim.rotation.z = Math.PI / 2;
        yellowRim.position.set(-1.6 + offset, 0.8, 0.6);
        tractorGroup.add(yellowRim);
      });

      [-0.68, 0.68].forEach((offset) => {
        const frontTire = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.25, 20), tireRubber);
        frontTire.rotation.z = Math.PI / 2;
        frontTire.position.set(-1.6 + offset, 0.45, -1.08);
        frontTire.castShadow = true;
        tractorGroup.add(frontTire);
      });

      scene.add(tractorGroup);
      registerInteractable(engineHood, {
        id: "ets-tractor",
        name: "AGRICULTURAL HARVESTING TRACTOR // COMBINE",
        category: "FLEET MACHINERY",
        specs: "High-Torque Turbo Diesel · Deep-Lug Drive Tires · ROPS Safety Cab",
        role: "Primary revenue-generating harvesting machinery. Operating diesel fuel and maintenance costs directly reconcile to the ETS ledger.",
        stationIdx: 1,
        actionLabel: "INSPECT HARVESTER",
      });

      const deskGroup = new THREE.Group();
      const deskTop = new THREE.Mesh(
        new THREE.BoxGeometry(2.15, 0.065, 1.08),
        new THREE.MeshStandardMaterial({ color: 0x3d2715, roughness: 0.68, metalness: 0.1 })
      );
      deskTop.position.set(1.4, 0.94, 0.1);
      deskTop.castShadow = true;
      deskTop.receiveShadow = true;
      deskGroup.add(deskTop);

      const deskLegMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.85 });
      [-0.92, 0.92].forEach((dx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.88), deskLegMat);
        leg.position.set(1.4 + dx, 0.46, 0.1);
        leg.castShadow = true;
        deskGroup.add(leg);
      });

      const fileCabinet = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.68, 0.72),
        new THREE.MeshStandardMaterial({ color: 0x18202c, metalness: 0.75, roughness: 0.3 })
      );
      fileCabinet.position.set(2.0, 0.34, 0.1);
      fileCabinet.castShadow = true;
      deskGroup.add(fileCabinet);

      monitorCanvas = document.createElement("canvas");
      monitorCanvas.width = 660;
      monitorCanvas.height = 380;
      monitorCtx = monitorCanvas.getContext("2d");
      dynamicTexture = new THREE.CanvasTexture(monitorCanvas);

      const deskMonitor = new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.54, 0.055),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72 })
      );
      deskMonitor.position.set(1.4, 1.38, -0.05);
      deskMonitor.rotation.y = -0.15;
      deskMonitor.castShadow = true;
      deskGroup.add(deskMonitor);

      const monitorFace = new THREE.Mesh(
        new THREE.PlaneGeometry(0.84, 0.5),
        new THREE.MeshBasicMaterial({ map: dynamicTexture })
      );
      monitorFace.position.set(1.4, 1.38, -0.021);
      monitorFace.rotation.y = -0.15;
      deskGroup.add(monitorFace);
      scene.add(deskGroup);

      registerInteractable(deskMonitor, {
        id: "ets-desk",
        name: "ERP OPERATIONS & ACCOUNTS WORKSTATION",
        category: "FINANCIAL LEDGER",
        specs: "Django 5.0 · MySQL Database · Real-Time Profit & Expense Analytics",
        role: "Operations terminal calculating live income from harvesting contracts vs diesel and repairs. Click to filter ledger records.",
        stationIdx: 2,
        actionLabel: "CYCLE LEDGER FILTER",
      });

      const drumMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, metalness: 0.85, roughness: 0.25 });
      const fuelDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.92, 24), drumMat);
      fuelDrum.position.set(-0.25, 0.46, -1.8);
      fuelDrum.castShadow = true;

      const rotaryPump = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.35, 12),
        new THREE.MeshStandardMaterial({ color: 0x27272a, metalness: 0.9 })
      );
      rotaryPump.position.set(-0.25, 1.05, -1.8);
      scene.add(rotaryPump);
      scene.add(fuelDrum);

      registerInteractable(fuelDrum, {
        id: "ets-fuel",
        name: "55-GALLON DIESEL FUEL DEPOT",
        category: "OPERATING EXPENDITURE",
        specs: "High-Sulfur Industrial Diesel · Manual Rotary Hand Pump",
        role: "Primary recurring machinery operating expense. Direct provenance for the ₹42,000 diesel fuel ledger entry.",
        stationIdx: 3,
        actionLabel: "SHOW FUEL EXPENSES",
      });

      const toolChest = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.9, 0.48),
        new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.78, roughness: 0.3 })
      );
      toolChest.position.set(2.4, 0.45, -1.8);
      toolChest.castShadow = true;
      scene.add(toolChest);

      registerInteractable(toolChest, {
        id: "ets-tools",
        name: "MECHANIC ROLL-CAB TOOL CHEST",
        category: "MAINTENANCE ASSETS",
        specs: "Heavy-Duty Workshop Cabinet · Spare Harvester Sickle Blades & Belts",
        role: "Maintenance depot supporting regular harvesting blade replacements and field repairs.",
        stationIdx: 3,
        actionLabel: "VIEW MAINTENANCE",
      });

      const mysqlGroup = new THREE.Group();
      for (let c = 0; c < 3; c++) {
        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(0.44, 0.44, 0.17, 24),
          new THREE.MeshStandardMaterial({ color: 0x332211, metalness: 0.92, roughness: 0.2 })
        );
        disc.position.y = 0.15 + c * 0.25;
        disc.castShadow = true;
        mysqlGroup.add(disc);

        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.45, 0.016, 12, 28),
          new THREE.MeshBasicMaterial({ color: 0xf59e0b })
        );
        ring.position.y = 0.15 + c * 0.25;
        ring.rotation.x = Math.PI / 2;
        mysqlGroup.add(ring);
      }
      mysqlGroup.position.set(0.65, 0, -2.5);
      scene.add(mysqlGroup);
    }

    // =============================================================
    // 4. MOUSE RAYCASTING & CLICK INTERACTION SYSTEM
    // =============================================================
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let downPos = { x: 0, y: 0, time: 0 };

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const targetMeshes = interactables.map((item) => item.mesh);
      const intersects = raycaster.intersectObjects(targetMeshes, true);

      if (intersects.length > 0) {
        canvas.style.cursor = "pointer";
        let topObj: THREE.Object3D | null = intersects[0].object;
        while (topObj && !topObj.userData?.meta) {
          topObj = topObj.parent;
        }
        if (topObj && topObj.userData?.meta) {
          setInspectedObject(topObj.userData.meta);
        }
      } else {
        canvas.style.cursor = "grab";
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      downPos = { x: e.clientX, y: e.clientY, time: Date.now() };
    };

    const onPointerUp = (e: MouseEvent) => {
      const dx = Math.abs(e.clientX - downPos.x);
      const dy = Math.abs(e.clientY - downPos.y);
      const dt = Date.now() - downPos.time;

      if (dx < 6 && dy < 6 && dt < 450) {
        const rect = canvas.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const targetMeshes = interactables.map((item) => item.mesh);
        const intersects = raycaster.intersectObjects(targetMeshes, true);

        if (intersects.length > 0) {
          let topObj: THREE.Object3D | null = intersects[0].object;
          while (topObj && !topObj.userData?.meta) {
            topObj = topObj.parent;
          }
          if (topObj && topObj.userData?.meta) {
            const meta: InteractableObjectMeta = topObj.userData.meta;
            setInspectedObject(meta);

            // Direct object trigger shortcuts
            if (meta.id === "icu-monitor") {
              soundManager.playClick();
              setIsCriticalAlert((prev) => !prev);
              setCurrentStepIdx(meta.stationIdx);
              setIsPlaying(false);
              isFlyingRef.current = true;
            } else if (meta.id === "finance-monitor") {
              soundManager.playClick();
              const modulesList: Array<"ledger" | "features" | "import" | "quality"> = ["ledger", "features", "import", "quality"];
              setFinanceModule((prev) => {
                const idx = modulesList.indexOf(prev);
                return modulesList[(idx + 1) % modulesList.length];
              });
              setCurrentStepIdx(meta.stationIdx);
              setIsPlaying(false);
              isFlyingRef.current = true;
            } else if (meta.id === "ets-fuel") {
              soundManager.playClick();
              setEtsFilter("expense");
              setCurrentStepIdx(meta.stationIdx);
              setIsPlaying(false);
              isFlyingRef.current = true;
            } else if (meta.id === "ets-desk") {
              soundManager.playClick();
              setEtsFilter((prev) => (prev === "all" ? "income" : prev === "income" ? "expense" : "all"));
              setCurrentStepIdx(meta.stationIdx);
              setIsPlaying(false);
              isFlyingRef.current = true;
            } else {
              soundManager.playClick();
              setCurrentStepIdx(meta.stationIdx);
              setIsPlaying(false);
              isFlyingRef.current = true;
            }
          }
        }
      }
    };

    canvas.addEventListener("mousemove", onPointerMove);
    canvas.addEventListener("mousedown", onPointerDown);
    canvas.addEventListener("mouseup", onPointerUp);

    // -------------------------------------------------------------
    // RENDER ANIMATION TICKER
    // -------------------------------------------------------------
    let animationFrameId: number;
    let clock = new THREE.Clock();
    let isRunning = true;

    const animate = () => {
      if (!isRunning) return;
      animationFrameId = requestAnimationFrame(animate);

      if (document.hidden) return;

      const time = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        particles.rotation.y = time * 0.02;
      }

      // ===========================================================
      // MY FINANCE FLOATING TELEMETRY CORE ANIMATION
      // ===========================================================
      if (activeProjectId === "my-finance") {
        if (financeCoreCube && !prefersReducedMotion) {
          financeCoreCube.rotation.y = time * 0.7;
          financeCoreCube.position.y = Math.sin(time * 2) * 0.015;
        }
        if (financeOrbitRing && !prefersReducedMotion) {
          financeOrbitRing.rotation.z = time * 0.45;
        }
      }

      // ===========================================================
      // CONTINUOUS AUTOMATIC CINEMATIC CAMERA SYSTEM
      // ===========================================================
      if (isPlaying && !isUserInteractingRef.current) {
        if (prefersReducedMotion) {
          camera.position.set(0, 2.5, 4.2);
          controls.target.set(0, 1.25, 0);
        } else {
          // Smooth continuous cinematic orbital flythrough per room
          if (activeProjectId === "my-finance") {
            const orbitSpeed = 0.13;
            const t = time * orbitSpeed;
            const radius = 3.6 + Math.sin(t * 1.4) * 0.4;
            const camX = Math.sin(t) * radius;
            const camZ = Math.cos(t) * radius;
            const camY = 2.1 + Math.sin(t * 1.6) * 0.3;

            camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.04);
            controls.target.lerp(new THREE.Vector3(0, 1.26, 0.05), 0.045);
          } else if (activeProjectId === "icu-monitoring") {
            // Reverent clinical jib arc sweep across bed, headwall and bedside telemetry cart
            const orbitSpeed = 0.11;
            const t = time * orbitSpeed;
            const arcAngle = Math.sin(t) * 0.82; // smooth back-and-forth ~95° sweeping arc
            const radius = 3.7 + Math.cos(t * 1.3) * 0.35;
            const camX = Math.sin(arcAngle) * radius;
            const camZ = Math.cos(arcAngle) * radius + 0.35;
            const camY = 1.9 + Math.sin(t * 1.5) * 0.28;

            camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.04);
            controls.target.lerp(new THREE.Vector3(0, 1.14, 0), 0.045);
          } else {
            // ETS Expense: Grand agribusiness hangar sweep from harvesting tractor to ERP ledger desk
            const orbitSpeed = 0.10;
            const t = time * orbitSpeed;
            const arcAngle = Math.sin(t) * 0.78; // sweeps across hangar
            const radius = 4.65 + Math.sin(t * 1.2) * 0.5;
            const camX = Math.sin(arcAngle) * radius - 0.2;
            const camZ = Math.cos(arcAngle) * radius + 0.25;
            const camY = 2.2 + Math.cos(t * 1.4) * 0.32;

            camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.04);
            controls.target.lerp(new THREE.Vector3(0, 1.12, 0), 0.045);
          }

          if (camera.fov !== 45) {
            camera.fov = THREE.MathUtils.lerp(camera.fov, 45, 0.04);
            camera.updateProjectionMatrix();
          }
        }
      }

      controls.update();

      // -----------------------------------------------------------
      // DYNAMIC SCREEN CANVAS DRAWING ROUTINES
      // -----------------------------------------------------------
      if (monitorCtx && dynamicTexture) {
        // A. MYFINANCE DYNAMIC MONITOR DISPLAY
        if (activeProjectId === "my-finance") {
          const w = 800;
          const h = 380;
          const activeMod = financeModuleRef.current;

          monitorCtx.fillStyle = "#070a0f";
          monitorCtx.fillRect(0, 0, w, h);

          monitorCtx.fillStyle = "#0d1520";
          monitorCtx.fillRect(0, 0, w, 46);
          monitorCtx.font = "bold 14px monospace";
          monitorCtx.fillStyle = "#00f0ff";
          monitorCtx.fillText("MYFINANCE // INR PERSONAL FINANCE (DEMO VIEW)", 20, 29);

          monitorCtx.font = "bold 11px monospace";
          monitorCtx.fillStyle = "#fbbf24";
          monitorCtx.fillText("STATUS: IN ACTIVE DEVELOPMENT (NOT PUBLISHED)", 455, 29);

          monitorCtx.strokeStyle = "#1e293b";
          monitorCtx.strokeRect(20, 58, w - 40, 86);
          monitorCtx.fillStyle = "#0c1424";
          monitorCtx.fillRect(20, 58, w - 40, 86);

          monitorCtx.font = "bold 16px monospace";
          monitorCtx.fillStyle = "#38bdf8";
          const panelTitle =
            activeMod === "ledger"
              ? "DOUBLE-ENTRY LEDGER & 18 INVARIANTS"
              : activeMod === "features"
              ? "8 CORE MODULES & OFFLINE-FIRST SYNC"
              : activeMod === "import"
              ? "BANK STATEMENT IMPORT QUEUE (IN PROGRESS)"
              : "QUALITY, SECURITY & PLANNED ROADMAP";
          monitorCtx.fillText(panelTitle, 35, 88);

          monitorCtx.font = "12px monospace";
          monitorCtx.fillStyle = "#cbd5e1";
          if (activeMod === "ledger") {
            monitorCtx.fillText("Exact decimals (never float) · Posted records reversed/corrected only", 35, 112);
            monitorCtx.fillText("PostgreSQL 18 triggers + read-only command verifying 18 invariants", 35, 132);
          } else if (activeMod === "features") {
            monitorCtx.fillText("Accounts, transactions, categories, budgets, savings goals, loans,", 35, 112);
            monitorCtx.fillText("receivables, reports · Offline expo-sqlite + idempotent conflict-safe sync", 35, 132);
          } else if (activeMod === "import") {
            monitorCtx.fillText("Upload statement -> review rows in queue -> approval required to post", 35, 112);
            monitorCtx.fillText("Duplicate detection + reconciliation against statement balance", 35, 132);
          } else {
            monitorCtx.fillText("~1,000 backend pytest tests + ~270 mobile tests · Secure token storage", 35, 112);
            monitorCtx.fillText("12 phases across 4 releases · Planned next: Gemini AI & prod deploy", 35, 132);
          }

          monitorCtx.fillStyle = "#0a121f";
          monitorCtx.fillRect(20, 156, 372, 92);
          monitorCtx.font = "bold 12px monospace";
          monitorCtx.fillStyle = "#34d399";
          monitorCtx.fillText("BACKEND STACK & INTEGRITY", 35, 180);
          monitorCtx.font = "11px monospace";
          monitorCtx.fillStyle = "#cbd5e1";
          monitorCtx.fillText("• Django 5.2 LTS + DRF + Python 3.13", 35, 202);
          monitorCtx.fillText("• PostgreSQL 18 + JWT · ~1,000 pytest tests", 35, 222);
          monitorCtx.fillText("• 18 automated ledger invariant checks", 35, 240);

          monitorCtx.fillStyle = "#0a1628";
          monitorCtx.fillRect(408, 156, w - 428, 92);
          monitorCtx.font = "bold 12px monospace";
          monitorCtx.fillStyle = "#22d3ee";
          monitorCtx.fillText("MOBILE STACK (IN DEVELOPMENT)", 422, 180);
          monitorCtx.font = "11px monospace";
          monitorCtx.fillStyle = "#cbd5e1";
          monitorCtx.fillText("• React Native + Expo SDK 58 + TS (strict)", 422, 202);
          monitorCtx.fillText("• expo-router · TanStack Query · expo-sqlite", 422, 222);
          monitorCtx.fillText("• NativeWind · ~270 mobile tests", 422, 240);

          monitorCtx.fillStyle = "#090d14";
          monitorCtx.fillRect(20, 260, w - 40, 98);
          monitorCtx.font = "12px monospace";
          monitorCtx.fillStyle = "#22d3ee";
          monitorCtx.fillText("PROCESS: Built in 12 phases across 4 releases (written spec + review per step)", 35, 288);
          monitorCtx.fillStyle = "#34d399";
          monitorCtx.fillText("DEMO ENTRY (FICTIONAL): DR Expense/Food ₹450.00  |  CR Cash Wallet ₹450.00", 35, 314);
          monitorCtx.fillStyle = "#94a3b8";
          monitorCtx.fillText("LINKS: Private repository — Case study on request · Planned: Gemini AI", 35, 340);

          dynamicTexture.needsUpdate = true;

          if (phoneCtx && phoneTexture) {
            phoneCtx.fillStyle = "#060b12";
            phoneCtx.fillRect(0, 0, 240, 420);

            phoneCtx.fillStyle = "#0d1a26";
            phoneCtx.fillRect(0, 0, 240, 56);
            phoneCtx.font = "bold 13px monospace";
            phoneCtx.fillStyle = "#00f0ff";
            phoneCtx.fillText("MYFINANCE (INR)", 16, 26);
            phoneCtx.font = "10px monospace";
            phoneCtx.fillStyle = "#fbbf24";
            phoneCtx.fillText("EXPO SDK 58 · IN DEV", 16, 44);

            const cards = [
              { title: "DOUBLE-ENTRY LEDGER", sub: "Exact Decimal · DB Triggers", col: "#38bdf8", key: "ledger" },
              { title: "OFFLINE + 8 MODULES", sub: "expo-sqlite · Idempotent Sync", col: "#10b981", key: "features" },
              { title: "IMPORT REVIEW QUEUE", sub: "Approval Gate · Reconcile", col: "#f59e0b", key: "import" },
            ];

            cards.forEach((c, idx) => {
              const y = 74 + idx * 94;
              const isFocus = activeMod === c.key;
              phoneCtx!.fillStyle = isFocus ? "#0f2336" : "#0b111c";
              phoneCtx!.fillRect(14, y, 212, 78);
              phoneCtx!.strokeStyle = isFocus ? c.col : "#1e293b";
              phoneCtx!.lineWidth = isFocus ? 2 : 1;
              phoneCtx!.strokeRect(14, y, 212, 78);

              phoneCtx!.font = "bold 11.5px monospace";
              phoneCtx!.fillStyle = c.col;
              phoneCtx!.fillText(c.title, 24, y + 30);
              phoneCtx!.font = "10.5px monospace";
              phoneCtx!.fillStyle = "#cbd5e1";
              phoneCtx!.fillText(c.sub, 24, y + 54);
            });

            phoneCtx.font = "10px monospace";
            phoneCtx.fillStyle = "#94a3b8";
            phoneCtx.fillText("FICTIONAL DEMO · SECURE AUTH", 24, 386);
            phoneTexture.needsUpdate = true;
          }
        }

        // B. SMART ICU DYNAMIC MONITOR DISPLAY
        if (activeProjectId === "icu-monitoring") {
          ecgTime += isCriticalAlert ? 5.2 : 2.6;
          const w = 540;
          const h = 360;
          monitorCtx.fillStyle = isCriticalAlert ? "#1a0808" : "#070c0e";
          monitorCtx.fillRect(0, 0, w, h);

          monitorCtx.strokeStyle = isCriticalAlert ? "#331111" : "#102026";
          monitorCtx.lineWidth = 1;
          for (let x = 0; x < w; x += 32) {
            monitorCtx.beginPath();
            monitorCtx.moveTo(x, 0);
            monitorCtx.lineTo(x, h);
            monitorCtx.stroke();
          }
          for (let y = 0; y < h; y += 32) {
            monitorCtx.beginPath();
            monitorCtx.moveTo(0, y);
            monitorCtx.lineTo(w, y);
            monitorCtx.stroke();
          }

          monitorCtx.font = "bold 15px monospace";
          monitorCtx.fillStyle = isCriticalAlert ? "#ef4444" : "#14b8a6";
          monitorCtx.fillText("BED 04 // ICU TELEMETRY", 20, 32);

          monitorCtx.font = "bold 11px monospace";
          monitorCtx.fillStyle = isCriticalAlert ? "#fca5a5" : "#2dd4bf";
          monitorCtx.fillText(
            isCriticalAlert ? "ALERT: CRITICAL SEPSIS SPIKE [0.84]" : "SEPSIS RISK: 0.14 [STABLE]",
            255,
            32
          );

          monitorCtx.font = "10px monospace";
          monitorCtx.fillStyle = "#94a3b8";
          monitorCtx.fillText("DEMO DATA · NOT CLINICALLY VALIDATED", 20, 54);

          monitorCtx.strokeStyle = isCriticalAlert ? "#ef4444" : "#10b981";
          monitorCtx.lineWidth = 3;
          monitorCtx.beginPath();
          for (let x = 0; x < w; x += 2) {
            const sweep = (x + ecgTime) % 180;
            let y = 120;
            if (sweep > 30 && sweep < 42) y -= 18;
            else if (sweep >= 42 && sweep < 54) y += isCriticalAlert ? 72 : 56;
            else if (sweep >= 54 && sweep < 68) y -= 38;
            else if (sweep >= 68 && sweep < 85) y += 10;
            monitorCtx.lineTo(x, y);
          }
          monitorCtx.stroke();

          monitorCtx.strokeStyle = isCriticalAlert ? "#f97316" : "#06b6d4";
          monitorCtx.lineWidth = 2.5;
          monitorCtx.beginPath();
          for (let x = 0; x < w; x += 2) {
            const pleth = (x + ecgTime * 0.8) % 120;
            const y = 205 + Math.sin(pleth * 0.08) * (isCriticalAlert ? 18 : 12);
            monitorCtx.lineTo(x, y);
          }
          monitorCtx.stroke();

          monitorCtx.fillStyle = isCriticalAlert ? "#ef4444" : "#10b981";
          monitorCtx.font = "bold 32px monospace";
          monitorCtx.fillText(isCriticalAlert ? "138" : "74", 25, 290);
          monitorCtx.font = "11px monospace";
          monitorCtx.fillText("HR (BPM)", 25, 312);

          monitorCtx.fillStyle = isCriticalAlert ? "#f97316" : "#06b6d4";
          monitorCtx.font = "bold 32px monospace";
          monitorCtx.fillText(isCriticalAlert ? "86%" : "98%", 150, 290);
          monitorCtx.font = "11px monospace";
          monitorCtx.fillText("SpO2", 150, 312);

          monitorCtx.fillStyle = isCriticalAlert ? "#ef4444" : "#f59e0b";
          monitorCtx.font = "bold 32px monospace";
          monitorCtx.fillText(isCriticalAlert ? "39.4" : "37.0", 275, 290);
          monitorCtx.font = "11px monospace";
          monitorCtx.fillText("TEMP (°C)", 275, 312);

          monitorCtx.fillStyle = "#e2e8f0";
          monitorCtx.font = "bold 26px monospace";
          monitorCtx.fillText(isCriticalAlert ? "88/54" : "120/80", 395, 290);
          monitorCtx.font = "11px monospace";
          monitorCtx.fillText("NIBP (mmHg)", 395, 312);

          dynamicTexture.needsUpdate = true;
        }

        // C. ETS EXPENSE DYNAMIC LEDGER DISPLAY
        if (activeProjectId === "ets-expense") {
          const w = 660;
          const h = 380;
          monitorCtx.fillStyle = "#0f0d0a";
          monitorCtx.fillRect(0, 0, w, h);

          monitorCtx.fillStyle = "#19140e";
          monitorCtx.fillRect(0, 0, w, 50);

          monitorCtx.font = "bold 15px monospace";
          monitorCtx.fillStyle = "#f59e0b";
          monitorCtx.fillText("SRI BASAVESHWARA HARVESTING & CO.", 20, 25);

          monitorCtx.font = "11px monospace";
          monitorCtx.fillStyle = "#64748b";
          monitorCtx.fillText("SAMPLE DATA · NOT ACTUAL COMPANY ACCOUNTS", 20, 43);

          monitorCtx.fillStyle = "#261d14";
          monitorCtx.fillRect(20, 58, w - 40, 34);
          monitorCtx.font = "bold 11px monospace";
          monitorCtx.fillStyle = "#f59e0b";
          monitorCtx.fillText(
            `FILTER: [${etsFilter.toUpperCase()}] · ${filteredEtsRecords.length} MATCHING RECORDS · ${etsFilterSubtotal.badgeLabel}: ${etsFilterSubtotal.amountFormatted}`,
            30,
            80
          );

          filteredEtsRecords.slice(0, 5).forEach((r, idx) => {
            monitorCtx!.fillStyle = idx % 2 === 0 ? "#17120c" : "#120e09";
            monitorCtx!.fillRect(20, 98 + idx * 35, w - 40, 31);

            monitorCtx!.font = "11px monospace";
            monitorCtx!.fillStyle = "#cbd5e1";
            monitorCtx!.fillText(`${r.date}  ${r.desc}`, 30, 119 + idx * 35);

            monitorCtx!.font = "bold 12px monospace";
            monitorCtx!.fillStyle = r.type === "income" ? "#10b981" : "#f43f5e";
            monitorCtx!.fillText(r.amount, 520, 119 + idx * 35);
          });

          monitorCtx.fillStyle = "#1f1811";
          monitorCtx.fillRect(20, 285, w - 40, 78);

          monitorCtx.font = "11px monospace";
          monitorCtx.fillStyle = "#94a3b8";
          monitorCtx.fillText(
            `OVERALL SEASONAL NET (ALL RECORDS): +₹${etsGlobalTotals.net.toLocaleString("en-IN")}  (Income: ₹${etsGlobalTotals.income.toLocaleString("en-IN")} | Costs: ₹${etsGlobalTotals.expense.toLocaleString("en-IN")})`,
            30,
            308
          );

          monitorCtx.font = "bold 13px monospace";
          monitorCtx.fillStyle = etsFilterSubtotal.color;
          monitorCtx.fillText(
            `${etsFilterSubtotal.label}: ${etsFilterSubtotal.amountFormatted}  (${etsFilterSubtotal.subtext})`,
            30,
            340
          );

          dynamicTexture.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Reliable resumption: immediately resume rendering when visitor returns to tab
    const handleVisibilityChange = () => {
      if (!document.hidden && isRunning) {
        cancelAnimationFrame(animationFrameId);
        clock.start();
        animationFrameId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      isRunning = false;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", onPointerMove);
      canvas.removeEventListener("mousedown", onPointerDown);
      canvas.removeEventListener("mouseup", onPointerUp);
      cancelAnimationFrame(animationFrameId);
      controls.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      if (dynamicTexture) {
        dynamicTexture.dispose();
      }
      if (phoneTexture) {
        phoneTexture.dispose();
      }
      renderer.dispose();
    };
  }, [activeProjectId, isCriticalAlert, etsFilter, filteredEtsRecords, etsFilterSubtotal, etsGlobalTotals]);

  // Handlers
  const handleSelectFinanceModule = (mod: "ledger" | "features" | "import" | "quality") => {
    soundManager.playClick();
    setFinanceModule(mod);
    setIsPlaying(false);
  };

  const handleToggleCritical = () => {
    soundManager.playSnap();
    setIsCriticalAlert((prev) => !prev);
    setIsPlaying(false);
  };

  const handleFilterChange = (filter: "all" | "income" | "expense") => {
    soundManager.playClick();
    setEtsFilter(filter);
    setIsPlaying(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[560px] bg-black rounded-2xl md:rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl flex flex-col justify-between select-none"
    >
      {/* 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* ============================================================== */}
      {/* TOP MINIMAL FLOATING HUD                                        */}
      {/* ============================================================== */}
      <div className="relative z-20 p-2.5 sm:p-4 flex items-center justify-between gap-2 pointer-events-none">
        {/* Left: Room Badge */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-zinc-800 font-mono text-xs text-white flex items-center gap-2 shadow-lg">
            <span
              className={`w-2 h-2 rounded-full ${
                activeProjectId === "my-finance"
                  ? "bg-cyan-400"
                  : activeProjectId === "icu-monitoring"
                  ? isCriticalAlert
                    ? "bg-red-500 animate-ping"
                    : "bg-teal-400"
                  : "bg-amber-400"
              }`}
            />
            <span className="font-bold tracking-wider">
              {activeProjectId === "my-finance"
                ? "MYFINANCE // INR LEDGER (IN DEVELOPMENT)"
                : activeProjectId === "icu-monitoring"
                ? "SMART ICU // CRITICAL CARE"
                : "SRI BASAVESHWARA HARVESTING & CO."}
            </span>
          </div>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
          {/* Details / Info Toggle Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              setIsInfoOpen((prev) => !prev);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] sm:text-xs transition-colors cursor-pointer shadow-lg backdrop-blur-md ${
              isInfoOpen
                ? "bg-white text-black border-white font-bold"
                : "bg-black/80 border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500"
            }`}
            title="Toggle Description Drawer"
          >
            <Info className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">{isInfoOpen ? "CLOSE" : "DETAILS"}</span>
            {isInfoOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {/* Automatic Cinematic Motion Toggle */}
          <button
            onClick={() => {
              soundManager.playClick();
              setIsPlaying((prev) => !prev);
            }}
            className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-lg backdrop-blur-md border ${
              isPlaying
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/50 hover:bg-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                : "bg-white/10 text-zinc-300 border-white/20 hover:bg-white/20"
            }`}
            title={isPlaying ? "Pause cinematic camera motion" : "Resume automatic cinematic camera"}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span className="hidden sm:inline">{isPlaying ? "PAUSE" : "CINEMATIC"}</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3D OBJECT INSPECTOR HUD CARD (Hover / Click Feedback)          */}
      {/* ============================================================== */}
      {inspectedObject && (
        <div className="relative z-30 mx-3 sm:mx-6 p-3 sm:p-3.5 rounded-2xl bg-black/90 backdrop-blur-xl border border-cyan-500/40 shadow-[0_0_25px_rgba(6,182,212,0.15)] max-w-md transition-all animate-in fade-in slide-in-from-top-2 duration-150 pointer-events-auto">
          <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <Crosshair className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="font-mono text-[11px] font-bold text-white tracking-wider">
                {inspectedObject.name}
              </span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-400 bg-cyan-950/70 border border-cyan-900/70 px-2 py-0.5 rounded-full font-bold">
              {inspectedObject.category}
            </span>
          </div>

          <p className="font-mono text-[10px] text-zinc-300 leading-snug mb-2">
            {inspectedObject.role}
          </p>

          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-zinc-900">
            <span className="font-mono text-[9px] text-zinc-400 truncate max-w-[220px]">
              {inspectedObject.specs}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  soundManager.playClick();
                  setCurrentStepIdx(inspectedObject.stationIdx);
                  setIsPlaying(false);
                  isFlyingRef.current = true;
                }}
                className="px-2 py-0.5 rounded bg-cyan-400 text-black font-mono text-[10px] font-bold hover:bg-cyan-300 transition-colors cursor-pointer"
              >
                FOCUS 3D
              </button>
              <button
                onClick={() => setInspectedObject(null)}
                className="text-zinc-400 hover:text-zinc-200 font-mono text-[10px] px-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* COLLAPSIBLE DETAILS DRAWER                                      */}
      {/* ============================================================== */}
      {isInfoOpen && (
        <div className="relative z-30 mx-3 sm:mx-6 p-3.5 sm:p-4 rounded-2xl bg-black/92 backdrop-blur-2xl border border-zinc-700 shadow-2xl max-w-lg transition-all animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800">
            <div>
              <span className="font-mono text-xs font-bold text-white tracking-wider block">
                {currentWaypoint.stageTitle}
              </span>
              <span className="font-mono text-[10px] text-zinc-400 uppercase italic">
                {currentWaypoint.subtitle}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 bg-emerald-950/70 border border-emerald-900/70 px-2 py-0.5 rounded-full font-bold">
              {currentWaypoint.badge}
            </span>
          </div>

          <p className="font-mono text-xs text-zinc-300 leading-relaxed mb-2.5">
            {currentWaypoint.description}
          </p>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-zinc-900">
            <span>STYLIZED PROCEDURAL 3D MESHES</span>
            <button
              onClick={() => setIsInfoOpen(false)}
              className="text-zinc-400 hover:text-white underline cursor-pointer"
            >
              HIDE DETAILS
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* BOTTOM SLIM DOCKED ACTION DECK                                 */}
      {/* ============================================================== */}
      <div className="relative z-20 p-2 sm:p-3 flex flex-col gap-1.5 pointer-events-none">
        <div className="w-full max-w-4xl mx-auto p-2 sm:p-2.5 rounded-2xl bg-black/85 backdrop-blur-xl border border-zinc-800 shadow-2xl pointer-events-auto flex flex-col gap-2">
          {/* Top Row: Room-Specific Working Signature Controls */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
            {/* 1. MYFINANCE CONTROLS */}
            {activeProjectId === "my-finance" && (
              <>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Wallet className="w-3 h-3 text-cyan-400" />
                  <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                    PANEL:
                  </span>
                  {(
                    [
                      { id: "ledger", label: "LEDGER & 18 CHECKS" },
                      { id: "features", label: "MODULES & SYNC" },
                      { id: "import", label: "IMPORT QUEUE" },
                      { id: "quality", label: "TESTS & PROCESS" },
                    ] as const
                  ).map((mod) => (
                    <button
                      key={mod.id}
                      onClick={() => handleSelectFinanceModule(mod.id)}
                      className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full font-mono text-[10px] font-bold tracking-wider transition-all cursor-pointer ${
                        financeModule === mod.id
                          ? "bg-cyan-400 text-black shadow-[0_0_12px_rgba(34,211,238,0.5)] scale-105"
                          : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                      }`}
                    >
                      {mod.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px]">
                  <span className="flex items-center gap-1 text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    ~1,000 + ~270 TESTS
                  </span>
                  <span className="hidden sm:flex items-center gap-1 text-amber-300">
                    <Smartphone className="w-3 h-3" />
                    IN DEVELOPMENT
                  </span>
                </div>
              </>
            )}

            {/* 2. SMART ICU CONTROLS */}
            {activeProjectId === "icu-monitoring" && (
              <>
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-teal-400" />
                  <span className="font-mono text-[10px] text-teal-300 uppercase tracking-wider font-semibold">
                    TELEMETRY FEED ACTIVE // CRITICAL MONITORING
                  </span>
                </div>

                <button
                  onClick={handleToggleCritical}
                  className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-lg ${
                    isCriticalAlert
                      ? "bg-red-500 text-white animate-pulse shadow-[0_0_18px_rgba(239,68,68,0.7)]"
                      : "bg-red-950/80 text-red-300 border border-red-800 hover:bg-red-900"
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{isCriticalAlert ? "ALERT ACTIVE: SEPSIS SPIKE" : "SIMULATE CRITICAL ALERT"}</span>
                </button>
              </>
            )}

            {/* 3. ETS CONTROLS WITH RECONCILED DUAL TOTALS */}
            {activeProjectId === "ets-expense" && (
              <>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Filter className="w-3 h-3 text-amber-400" />
                  <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                    FILTER:
                  </span>
                  {(["all", "income", "expense"] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => handleFilterChange(filter)}
                      className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full font-mono text-[10px] font-bold tracking-wider transition-all cursor-pointer ${
                        etsFilter === filter
                          ? "bg-amber-400 text-black shadow-[0_0_12px_rgba(245,158,11,0.5)] scale-105"
                          : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                      }`}
                    >
                      {filter.toUpperCase()}
                    </button>
                  ))}
                </div>

                <div className="font-mono text-[10px] sm:text-[11px] flex items-center gap-2 flex-wrap">
                  <span className="text-amber-400 font-bold uppercase tracking-wider hidden sm:inline">
                    SRI BASAVESHWARA HARVESTING &amp; CO.
                  </span>
                  <span className="text-zinc-600 hidden sm:inline">|</span>
                  <span className="text-zinc-400">
                    {etsFilterSubtotal.badgeLabel}:{" "}
                    <strong style={{ color: etsFilterSubtotal.color }} className="font-bold">
                      {etsFilterSubtotal.amountFormatted}
                    </strong>
                  </span>

                  <span className="text-zinc-500">|</span>

                  <span className="text-zinc-400 hidden xs:inline">
                    SEASONAL NET:{" "}
                    <strong className="text-emerald-400 font-bold">
                      +₹{etsGlobalTotals.net.toLocaleString("en-IN")}
                    </strong>
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Bottom Row: Automatic Cinematic Camera Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 pt-2 border-t border-zinc-900/80">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
              <span className="font-mono text-[10px] text-zinc-300 uppercase tracking-widest font-semibold">
                {isPlaying ? "AUTOMATIC CINEMATIC 3D ORBIT ACTIVE" : "MANUAL 3D ORBIT · DRAG TO EXPLORE"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden md:inline font-mono text-[9px] text-zinc-400 uppercase tracking-wider">
                DRAG WITH MOUSE TO FREELY ROTATE
              </span>
              <button
                onClick={() => {
                  soundManager.playClick();
                  setIsPlaying((prev) => !prev);
                }}
                className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold tracking-wider transition-all cursor-pointer flex items-center gap-1.5 border ${
                  isPlaying
                    ? "bg-zinc-900 text-zinc-400 hover:text-white border-zinc-800"
                    : "bg-emerald-400 text-black border-emerald-300 shadow-[0_0_14px_rgba(52,211,153,0.5)]"
                }`}
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{isPlaying ? "PAUSE MOTION" : "RESUME CINEMATIC"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
