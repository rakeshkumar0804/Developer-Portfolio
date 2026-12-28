import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiRefreshCw } from 'react-icons/fi';
import ArchitectureReconstructModal from './ArchitectureReconstructModal';

// FIG.1: TRACE Interactive Schematic
function TraceSchematic({ onReconstruct }) {
  return (
    <div className="border border-slate-800/90 rounded-lg p-6 bg-slate-950/40 backdrop-blur-sm shadow-xl flex flex-col justify-between h-full relative overflow-hidden group">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800/70 text-xs font-mono">
        <span className="text-slate-400 font-bold tracking-wider">
          FIG.1 — SYSTEM ARCHITECTURE
        </span>
        <span className="flex items-center gap-1.5 text-cyan-400 font-semibold tracking-wider">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          ACTIVE PIPELINE
        </span>
      </div>

      <div className="relative py-3 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              SYNTHETIC SANDBOX
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Secret Injected Telemetry</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Logs & Metrics Stream</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              HYPOTHESIS COMPETITION
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Gemini API + pgvector</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Adversarial Falsifier</div>
          </div>
        </div>

        <div className="flex items-center justify-around text-[9px] font-mono text-cyan-400/80 px-2 py-0.5">
          <span>↕ TELEMETRY STREAM</span>
          <span>↕ ADVERSARIAL FALSIFIER</span>
          <span>↕ CAUSAL DAG</span>
        </div>

        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-rose-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              FASTAPI ENGINE
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">PostgreSQL + pgvector</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Evidence Correlation Layer</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-purple-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              CAUSAL DAG RENDER
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">D3.js + GSAP</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Temporal Graph Projection</div>
          </div>
        </div>

        <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-300 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              DETERMINISTIC FALSIFICATION LOOP
            </div>
            <span className="text-[9px] font-mono text-emerald-400">89.5% ACCURACY</span>
          </div>
          <div className="text-[10px] font-mono text-slate-500 mt-0.5">
            19 hidden-ground-truth incident scenarios evaluated against naive baseline
          </div>
        </div>
      </div>

      <div className="pt-3.5 mt-2 border-t border-slate-800/70 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <button
          onClick={() => onReconstruct('trace')}
          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer"
        >
          <FiRefreshCw className="text-cyan-400" />
          RECONSTRUCT BUILD HISTORY
        </button>
        <button
          onClick={() => onReconstruct('trace')}
          className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
        >
          SCRUB THE TIMELINE →
        </button>
      </div>
    </div>
  );
}

// FIG.2: CHRONOS Interactive Schematic
function ChronosSchematic({ onReconstruct }) {
  return (
    <div className="border border-slate-800/90 rounded-lg p-6 bg-slate-950/40 backdrop-blur-sm shadow-xl flex flex-col justify-between h-full relative overflow-hidden group">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800/70 text-xs font-mono">
        <span className="text-slate-400 font-bold tracking-wider">
          FIG.2 — SYSTEM ARCHITECTURE
        </span>
        <span className="flex items-center gap-1.5 text-cyan-400 font-semibold tracking-wider">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          SOLVER ACTIVE
        </span>
      </div>

      <div className="relative py-3 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              CONSTRAINT SOLVER CORE
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Backtracking + MRV/LCV</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Search-Space Pruning</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              NL PARSING LAYER
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Gemini API</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Constraint Extraction</div>
          </div>
        </div>

        <div className="flex items-center justify-around text-[9px] font-mono text-cyan-400/80 px-2 py-0.5">
          <span>↕ CSP SEARCH TREE</span>
          <span>↕ HEURISTIC EVAL</span>
          <span>↕ REAL-TIME D3 STATE</span>
        </div>

        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-purple-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              D3.JS VISUALIZER
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Search-Tree Rendering</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Real-Time State Morphing</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              BOTTLENECK BENCHMARK
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Naive vs Smart Comp</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Zero Frame Drops</div>
          </div>
        </div>

        <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-300 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              DETERMINISTIC HEURISTIC PRUNING
            </div>
            <span className="text-[9px] font-mono text-emerald-400 font-bold">46 NODES · 0 BACKTRACKS</span>
          </div>
          <div className="text-[10px] font-mono text-slate-500 mt-0.5">
            MRV/LCV found a 46-session schedule in 46 nodes with 0 backtracks; chronological hit 10M limit
          </div>
        </div>
      </div>

      <div className="pt-3.5 mt-2 border-t border-slate-800/70 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <button
          onClick={() => onReconstruct('chronos')}
          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer"
        >
          <FiRefreshCw className="text-cyan-400" />
          RECONSTRUCT BUILD HISTORY
        </button>
        <button
          onClick={() => onReconstruct('chronos')}
          className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
        >
          SCRUB THE TIMELINE →
        </button>
      </div>
    </div>
  );
}

// FIG.3: SyncPad Interactive Schematic
function SyncPadSchematic({ onReconstruct }) {
  return (
    <div className="border border-slate-800/90 rounded-lg p-6 bg-slate-950/40 backdrop-blur-sm shadow-xl flex flex-col justify-between h-full relative overflow-hidden group">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800/70 text-xs font-mono">
        <span className="text-slate-400 font-bold tracking-wider">
          FIG.3 — SYSTEM ARCHITECTURE
        </span>
        <span className="flex items-center gap-1.5 text-cyan-400 font-semibold tracking-wider">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          STREAMING
        </span>
      </div>

      <div className="relative py-3 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              MONACO EDITOR
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Multi-Tab Interface</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Live Cursor State</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              YJS CRDT ENGINE
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Deterministic Merge</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Conflict-Free Convergence</div>
          </div>
        </div>

        <div className="flex items-center justify-around text-[9px] font-mono text-cyan-400/80 px-2 py-0.5">
          <span>↕ BINARY CRDT STREAM</span>
          <span>↕ WSS ROOM SYNC</span>
          <span>↕ WORKER IPC</span>
        </div>

        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Y-WEBSOCKET SERVER
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Render Cloud Relay</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Room Awareness</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-purple-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              WASM / PYODIDE
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">In-Browser Python</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">WebAssembly</div>
          </div>
        </div>

        <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-300 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              WEB WORKER RUNTIME (JS / TS)
            </div>
            <span className="text-[9px] font-mono text-emerald-400">100% ISOLATED</span>
          </div>
          <div className="text-[10px] font-mono text-slate-500 mt-0.5">
            Zero server compute cost · Safe client-side loop termination
          </div>
        </div>
      </div>

      <div className="pt-3.5 mt-2 border-t border-slate-800/70 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <button
          onClick={() => onReconstruct('syncpad')}
          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer"
        >
          <FiRefreshCw className="text-cyan-400" />
          RECONSTRUCT BUILD HISTORY
        </button>
        <button
          onClick={() => onReconstruct('syncpad')}
          className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
        >
          SCRUB THE TIMELINE →
        </button>
      </div>
    </div>
  );
}

// FIG.4: IncidentHub AI Interactive Schematic
function IncidentHubSchematic({ onReconstruct }) {
  return (
    <div className="border border-slate-800/90 rounded-lg p-6 bg-slate-950/40 backdrop-blur-sm shadow-xl flex flex-col justify-between h-full relative overflow-hidden group">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800/70 text-xs font-mono">
        <span className="text-slate-400 font-bold tracking-wider">
          FIG.4 — SYSTEM ARCHITECTURE
        </span>
        <span className="flex items-center gap-1.5 text-cyan-400 font-semibold tracking-wider">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          STREAMING
        </span>
      </div>

      <div className="relative py-3 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              CLIENT / REACT + TS
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">SPA + Zustand</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Optimistic state</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              API GATEWAY / EXPRESS
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">RBAC & HMAC Verify</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Stateless JWT</div>
          </div>
        </div>

        <div className="flex items-center justify-around text-[9px] font-mono text-cyan-400/80 px-2 py-0.5">
          <span>↕ HTTPS REST</span>
          <span>↕ WSS TRIAGE</span>
          <span>↕ OAUTH 2.0</span>
        </div>

        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              OAUTH PROVIDERS
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">GitHub · Sentry · Slack</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Webhook Ingestion</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              WEBSOCKET ROOMS
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Live Incident Rooms</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Sub-50ms Sync</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-rose-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              REDIS CLUSTER
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Distributed Locking</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Pub/Sub Broker</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              POSTGRESQL DB
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Multi-Tenant Store</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Row-Level Security (RLS)</div>
          </div>
        </div>
      </div>

      <div className="pt-3.5 mt-2 border-t border-slate-800/70 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <button
          onClick={() => onReconstruct('incidenthub-ai')}
          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer"
        >
          <FiRefreshCw className="text-cyan-400" />
          RECONSTRUCT BUILD HISTORY
        </button>
        <button
          onClick={() => onReconstruct('incidenthub-ai')}
          className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
        >
          SCRUB THE TIMELINE →
        </button>
      </div>
    </div>
  );
}

// FIG.5: NBS Interactive Schematic
function NbsSchematic() {
  return (
    <div className="border border-slate-800/90 rounded-lg p-6 bg-slate-950/40 backdrop-blur-sm shadow-xl flex flex-col justify-between h-full relative overflow-hidden group">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800/70 text-xs font-mono">
        <span className="text-slate-400 font-bold tracking-wider">
          FIG.5 — SYSTEM ARCHITECTURE
        </span>
        <span className="flex items-center gap-1.5 text-cyan-400 font-semibold tracking-wider">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          LIVE IN BROWSER
        </span>
      </div>

      <div className="relative py-3 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              SIMULATION CORE
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Plain JS ES Modules</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Headless-Testable Rules</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              ENEMY AI
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Vision + Hearing</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Footsteps · Gunshots · Cover</div>
          </div>
        </div>

        <div className="flex items-center justify-around text-[9px] font-mono text-cyan-400/80 px-2 py-0.5">
          <span>↕ WORLD TRUTH</span>
          <span>↕ 1/120s SIM STEP</span>
          <span>↕ VIEWMODEL OVERLAY</span>
        </div>

        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-purple-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              THREE.JS RENDERER
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">WebGL 2</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">No Framework · No Bundler</div>
          </div>

          <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              WEB AUDIO API
            </div>
            <div className="text-xs font-sans font-medium text-slate-200 mt-1">Synthesized Sound</div>
            <div className="text-[10px] font-mono text-slate-500 mt-0.5">Zero Audio Downloads</div>
          </div>
        </div>

        <div className="border border-slate-700/70 bg-slate-900/60 rounded px-3 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-300 font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              NODE TEST RUNNER
            </div>
            <span className="text-[9px] font-mono text-emerald-400 font-bold">397 TESTS PASSING</span>
          </div>
          <div className="text-[10px] font-mono text-slate-500 mt-0.5">
            Combat, navigation, progression and campaign checks run without a WebGL context
          </div>
        </div>
      </div>

      <div className="pt-3.5 mt-2 border-t border-slate-800/70 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <a
          href="https://rakeshkumar0804.github.io/NBS/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold transition-colors"
        >
          PLAY IN BROWSER →
        </a>
        <a
          href="https://rakeshkumar0804.github.io/NBS/site/"
          target="_blank"
          rel="noreferrer"
          className="text-slate-500 hover:text-slate-300 transition-colors"
        >
          GAME WEBSITE →
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const [reconstructProjectId, setReconstructProjectId] = useState(null);

  useEffect(() => {
    const handleClose = () => setReconstructProjectId(null);
    window.addEventListener('close-modals', handleClose);
    return () => window.removeEventListener('close-modals', handleClose);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 15 },
    visible: (custom = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: custom * 0.06, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <section id="systems" className="pt-24 md:pt-28 pb-20 relative border-t border-slate-800/40 font-mono scroll-mt-20">
      <div id="projects" className="scroll-mt-20" />
      {/* Interactive Architecture Reconstruction & Timeline Scrubber Modal */}
      {reconstructProjectId && (
        <ArchitectureReconstructModal
          projectId={reconstructProjectId}
          onClose={() => setReconstructProjectId(null)}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={fadeInUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-20 pt-4"
        >
          <div className="flex items-center">
            <span className="text-[#f59e0b] font-mono font-bold text-2xl md:text-3xl drop-shadow-[0_0_10px_rgba(245,158,11,0.3)]">
              02
            </span>
            <span className="text-[#38bdf8] font-mono text-2xl md:text-3xl mx-2">/</span>
            <h2 className="text-slate-100 font-mono font-bold tracking-wider uppercase text-xl md:text-2xl">
              DEPLOYED SYSTEMS
            </h2>
          </div>

          <p className="font-mono text-xs md:text-sm text-slate-400 tracking-wider">
            Self-assembling architecture schematics - drawn as you read.
          </p>
        </motion.div>

        {/* ================= SLIDE 1: TRACE (SYS-01) ================= */}
        <motion.div
          id="project-trace"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={fadeInUp}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto mb-32 scroll-mt-28"
        >
          {/* Left Column: System Specification */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="text-slate-400 font-mono text-xs tracking-wider mb-2">
                SYS-01
              </div>

              <h3 className="text-3xl font-bold tracking-tight text-slate-100 font-sans">
                TRACE — Telemetry Root-Cause Autonomous Critique Engine
              </h3>
              <p className="text-xs font-mono tracking-widest text-slate-400 uppercase mt-1 mb-4">
                EVIDENCE-GROUNDED PRODUCTION INCIDENT INVESTIGATION ENGINE
              </p>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-xl font-sans">
                Can an AI system genuinely investigate an unseen production incident, or does it merely generate convincing guesses? TRACE operates in a synthetic production sandbox with injected incidents, pitting competing root-cause hypotheses against adversarial falsification checks. Benchmarked at 89.5% root-cause accuracy vs. 73.7% for a naive single-shot LLM baseline across 19 hidden-ground-truth scenarios, concluding only when evidence holds up.
              </p>

              {/* 3-Column Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-xl font-bold text-cyan-400 font-mono">89.5%</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    ACCURACY (VS 73.7% NAIVE BASELINE)
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-xl font-bold text-cyan-400 font-mono">19</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    SCENARIOS (HIDDEN GROUND TRUTH)
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-sm sm:text-base font-bold text-cyan-400 font-mono">ZERO GUESSWORK</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    DETERMINISTIC FALSIFICATION
                  </div>
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-2.5 text-xs text-slate-300 font-mono mb-6">
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Achieved 89.5% root-cause accuracy across 19 synthetic incidents with hidden root causes, versus a 73.7% single-prompt LLM baseline, using deterministic scoring and an LLM critique loop.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Correlated logs, metrics, traces, and deployment events through temporal and causal evidence; added a deterministic trend-comparison check after failure-case analysis exposed an incorrect memory-leak attribution.</span>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Gemini API', 'Next.js', 'TypeScript', 'D3.js', 'GSAP', 'Tailwind CSS'].map((t) => (
                  <span
                    key={t}
                    className="border border-slate-700/60 bg-transparent text-slate-400 text-xs px-2.5 py-1 rounded-md font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <a
                href="https://trace-rca-engine.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#22d3ee]/40 bg-[#22d3ee]/10 hover:bg-[#22d3ee] text-[#22d3ee] hover:text-[#050811] transition-all text-xs font-bold shadow-[0_0_12px_rgba(34,211,238,0.15)]"
              >
                <span>Live Demo</span>
                <FiExternalLink className="text-xs" />
              </a>
              <a
                href="https://github.com/rakeshkumar0804/trace-rca-engine"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-700 bg-transparent text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all text-xs font-semibold"
              >
                <FiGithub className="text-xs text-cyan-400" />
                <span>Source Code</span>
              </a>
            </div>
          </div>

          {/* Right Column: FIG.1 Schematic */}
          <div className="lg:col-span-6">
            <TraceSchematic onReconstruct={setReconstructProjectId} />
          </div>
        </motion.div>

        {/* ================= SLIDE 2: CHRONOS (SYS-02) (Alternated Layout) ================= */}
        <motion.div
          id="project-chronos"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={fadeInUp}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto mb-32 scroll-mt-28"
        >
          {/* Left Column: FIG.2 Schematic */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <ChronosSchematic onReconstruct={setReconstructProjectId} />
          </div>

          {/* Right Column: System Specification */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between">
            <div>
              <div className="text-slate-400 font-mono text-xs tracking-wider mb-2">
                SYS-02
              </div>

              <h3 className="text-3xl font-bold tracking-tight text-slate-100 font-sans">
                CHRONOS — Constraint-Based Timetable Scheduling Engine
              </h3>
              <p className="text-xs font-mono tracking-widest text-slate-400 uppercase mt-1 mb-4">
                MRV/LCV CONSTRAINT SOLVER WITH LIVE SEARCH VISUALIZATION
              </p>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-xl font-sans">
                A timetable scheduling engine solving CSPs via backtracking search with MRV and LCV heuristics. Features a live D3.js visualizer comparing chronological search (hitting the 10-million-backtrack limit) against heuristic-guided search (46 nodes with zero backtracks) on identical problem instances.
              </p>

              {/* 3-Column Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-base sm:text-lg font-bold text-cyan-400 font-mono">46 NODES</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    0 BACKTRACKS (MRV/LCV)
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-sm sm:text-base font-bold text-cyan-400 font-mono">CSP + MRV/LCV</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    HEURISTIC GUIDED
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-sm sm:text-base font-bold text-cyan-400 font-mono">LIVE D3.JS</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    CONSTRAINT VISUALIZER
                  </div>
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-2.5 text-xs text-slate-300 font-mono mb-6">
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Found a valid 46-session schedule in 46 search nodes with zero backtracks using MRV/LCV; chronological search hit the 10-million-backtrack limit without finding a solution on the same input.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Built a backtracking constraint solver with live D3.js search visualization and integrated the Gemini API to translate natural-language scheduling requirements into structured constraints.</span>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['React', 'Node.js', 'PostgreSQL', 'Gemini API', 'D3.js', 'GSAP', 'Tailwind CSS'].map((t) => (
                  <span
                    key={t}
                    className="border border-slate-700/60 bg-transparent text-slate-400 text-xs px-2.5 py-1 rounded-md font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <a
                href="https://chronos-web-kappa.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#22d3ee]/40 bg-[#22d3ee]/10 hover:bg-[#22d3ee] text-[#22d3ee] hover:text-[#050811] transition-all text-xs font-bold shadow-[0_0_12px_rgba(34,211,238,0.15)]"
              >
                <span>Live Demo</span>
                <FiExternalLink className="text-xs" />
              </a>
              <a
                href="https://github.com/rakeshkumar0804/chronos"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-700 bg-transparent text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all text-xs font-semibold"
              >
                <FiGithub className="text-xs text-cyan-400" />
                <span>Source Code</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* ================= SLIDE 3: SyncPad (SYS-03) ================= */}
        <motion.div
          id="project-syncpad"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={fadeInUp}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto mb-32 scroll-mt-28"
        >
          {/* Left Column: System Specification */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="text-slate-400 font-mono text-xs tracking-wider mb-2">
                SYS-03
              </div>

              <h3 className="text-3xl font-bold tracking-tight text-slate-100 font-sans">
                SyncPad — Real-Time Collaborative Code Editor
              </h3>
              <p className="text-xs font-mono tracking-widest text-slate-400 uppercase mt-1 mb-4">
                CRDT COLLABORATION WITH SANDBOXED IN-BROWSER EXECUTION
              </p>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-xl font-sans">
                Real-time collaborative code editor featuring conflict-free Yjs CRDT synchronization, multi-user cursor presence, and sandboxed in-browser code execution via Pyodide WebAssembly.
              </p>

              {/* 3-Column Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-base sm:text-lg font-bold text-cyan-400 font-mono">CONFLICT-FREE</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    YJS CRDT CONVERGENCE
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center">
                  <div className="text-xl font-bold text-cyan-400 font-mono">100%</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    IN-BROWSER
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center">
                  <div className="text-xl font-bold text-cyan-400 font-mono">3+</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    RUNTIMES (JS/TS/PY)
                  </div>
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-2.5 text-xs text-slate-300 font-mono mb-6">
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Enabled conflict-free concurrent editing with Yjs CRDT synchronization, live cursor sharing, and collaborator presence.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Implemented browser-based execution for JavaScript, TypeScript through transpilation, and Python using Web Workers and Pyodide WebAssembly, keeping execution off the main UI thread.</span>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['React', 'TypeScript', 'Yjs (CRDT)', 'Monaco Editor', 'Node.js', 'WebSocket', 'Pyodide (WASM)'].map((t) => (
                  <span
                    key={t}
                    className="border border-slate-700/60 bg-transparent text-slate-400 text-xs px-2.5 py-1 rounded-md font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <a
                href="https://sync-pad-client.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#22d3ee]/40 bg-[#22d3ee]/10 hover:bg-[#22d3ee] text-[#22d3ee] hover:text-[#050811] transition-all text-xs font-bold shadow-[0_0_12px_rgba(34,211,238,0.15)]"
              >
                <span>Live Demo</span>
                <FiExternalLink className="text-xs" />
              </a>
              <a
                href="https://github.com/rakeshkumar0804/SyncPad"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-700 bg-transparent text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all text-xs font-semibold"
              >
                <FiGithub className="text-xs text-cyan-400" />
                <span>Source Code</span>
              </a>
            </div>
          </div>

          {/* Right Column: FIG.3 Schematic */}
          <div className="lg:col-span-6">
            <SyncPadSchematic onReconstruct={setReconstructProjectId} />
          </div>
        </motion.div>

        {/* ================= SLIDE 4: IncidentHub AI (SYS-04) (Alternated Layout) ================= */}
        <motion.div
          id="project-incidenthub"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={fadeInUp}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto mb-32 scroll-mt-28"
        >
          {/* Left Column: FIG.4 Schematic */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <IncidentHubSchematic onReconstruct={setReconstructProjectId} />
          </div>

          {/* Right Column: System Specification */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between">
            <div>
              <div className="text-slate-400 font-mono text-xs tracking-wider mb-2">
                SYS-04
              </div>

              <h3 className="text-3xl font-bold tracking-tight text-slate-100 font-sans">
                IncidentHub AI — Root-Cause Intelligence
              </h3>
              <p className="text-xs font-mono tracking-widest text-slate-400 uppercase mt-1 mb-4">
                MULTI-TENANT SRE PLATFORM • INCIDENT TRIAGE ENGINE
              </p>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-xl font-sans">
                Multi-tenant SRE incident platform correlating signals across GitHub, Sentry, Slack, and Jira to automate outage triage and generate evidence-grounded postmortems.
              </p>

              {/* 3-Column Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center">
                  <div className="text-xl font-bold text-cyan-400 font-mono">236/236</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    TESTS PASSING
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center">
                  <div className="text-xl font-bold text-cyan-400 font-mono">4</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    OAUTH FLOWS
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center">
                  <div className="text-xl font-bold text-cyan-400 font-mono">100%</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    RBAC ISOLATION
                  </div>
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-2.5 text-xs text-slate-300 font-mono mb-6">
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Real OAuth 2.0 integrations with GitHub, Sentry, Slack, and Jira</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Multi-tenant RBAC with granular role permissions and team isolation</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Redis-backed distributed locking and idempotent HMAC-verified webhooks</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Real-time WebSocket triage rooms for live incident coordination</span>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'WebSocket', 'OAuth'].map((t) => (
                  <span
                    key={t}
                    className="border border-slate-700/60 bg-transparent text-slate-400 text-xs px-2.5 py-1 rounded-md font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <a
                href="https://incidenthub-ai-web.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#22d3ee]/40 bg-[#22d3ee]/10 hover:bg-[#22d3ee] text-[#22d3ee] hover:text-[#050811] transition-all text-xs font-bold shadow-[0_0_12px_rgba(34,211,238,0.15)]"
              >
                <span>Live Demo</span>
                <FiExternalLink className="text-xs" />
              </a>
              <a
                href="https://github.com/rakeshkumar0804/incidenthub-ai"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-700 bg-transparent text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all text-xs font-semibold"
              >
                <FiGithub className="text-xs text-cyan-400" />
                <span>Source Code</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* ================= SLIDE 5: NBS (SYS-05) ================= */}
        <motion.div
          id="project-nbs"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={fadeInUp}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto mb-20 scroll-mt-28"
        >
          {/* Left Column: System Specification */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="text-slate-400 font-mono text-xs tracking-wider mb-2">
                SYS-05
              </div>

              <h3 className="text-3xl font-bold tracking-tight text-slate-100 font-sans">
                NBS: Nine Blocks Silent — Browser Tactical FPS
              </h3>
              <p className="text-xs font-mono tracking-widest text-slate-400 uppercase mt-1 mb-4">
                SINGLE-PLAYER TACTICAL FPS · NO DOWNLOAD · NO SIGN-UP
              </p>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-xl font-sans">
                A tactical FPS that runs entirely in the browser: five battlegrounds plus the Green Hollow duel arena, a four-chapter story campaign, endless modes, and a 1v1 Duel against an elite AI. Built with plain JavaScript ES modules and Three.js — no framework, no bundler, no build step — with every sound synthesized at runtime through the Web Audio API.
              </p>

              {/* 3-Column Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-xl font-bold text-cyan-400 font-mono">397</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    AUTOMATED TESTS PASSING
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-xl font-bold text-cyan-400 font-mono">5 + 1</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    BATTLEGROUNDS + DUEL ARENA
                  </div>
                </div>
                <div className="border border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-center flex flex-col justify-center">
                  <div className="text-sm sm:text-base font-bold text-cyan-400 font-mono">ZERO BUILD</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    NO FRAMEWORK · NO BUNDLER
                  </div>
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-2.5 text-xs text-slate-300 font-mono mb-6">
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Gameplay simulation separated from rendering, so navigation, combat, objectives and progression are tested headlessly under Node — 397 passing tests.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Weapon viewmodel renders in its own overlay scene after a depth clear, so the gun physically cannot clip into walls; ADS zoom applies to the world camera only.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">▪</span>
                  <span>Enemy AI with vision, gunshot and footstep hearing, cover behaviour and radio alerts; one map dataset drives rendering, collision, navigation and line-of-sight.</span>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['JavaScript ES Modules', 'Three.js', 'WebGL 2', 'Web Audio API', 'Node Test Runner', 'GitHub Pages'].map((t) => (
                  <span
                    key={t}
                    className="border border-slate-700/60 bg-transparent text-slate-400 text-xs px-2.5 py-1 rounded-md font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <a
                href="https://rakeshkumar0804.github.io/NBS/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#22d3ee]/40 bg-[#22d3ee]/10 hover:bg-[#22d3ee] text-[#22d3ee] hover:text-[#050811] transition-all text-xs font-bold shadow-[0_0_12px_rgba(34,211,238,0.15)]"
              >
                <span>Play the Game</span>
                <FiExternalLink className="text-xs" />
              </a>
              <a
                href="https://github.com/rakeshkumar0804/NBS"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-700 bg-transparent text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all text-xs font-semibold"
              >
                <FiGithub className="text-xs text-cyan-400" />
                <span>Source Code</span>
              </a>
            </div>
          </div>

          {/* Right Column: FIG.5 Schematic */}
          <div className="lg:col-span-6">
            <NbsSchematic />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
