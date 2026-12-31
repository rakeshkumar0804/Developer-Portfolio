import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal, FiCornerDownLeft, FiZap, FiHelpCircle, FiMessageSquare } from 'react-icons/fi';
import profileContext from '../data/profile-context.json';

const QUICK_COMMANDS = [
  { cmd: 'whoami', label: 'whoami', desc: 'Identity & Bio' },
  { cmd: 'skills --list', label: 'skills --list', desc: 'Technical Stack' },
  { cmd: 'experience --show', label: 'experience --show', desc: 'Internship & History' },
  { cmd: 'projects --list', label: 'projects --list', desc: '5 Core Systems' },
  { cmd: 'contact', label: 'contact', desc: 'Comms & Socials' },
  { cmd: 'help', label: 'help', desc: 'Command Manual' },
  { cmd: 'clear', label: 'clear', desc: 'Reset Screen' },
];

const SUGGESTED_QUESTIONS = [
  { label: 'What makes TRACE unique?', prompt: 'What makes TRACE unique?' },
  { label: 'Why did you build CHRONOS?', prompt: 'Why did you build CHRONOS?' },
  { label: "What's your tech stack?", prompt: "What is your complete tech stack and core skills?" },
  { label: 'Tell me about your internship', prompt: 'Tell me about your internship at Codetech IT Solutions' },
];

const ROTATING_PLACEHOLDERS = [
  "Try: what makes TRACE unique?",
  "Try: what was TRACE's accuracy improvement?",
  "Try: why did you build CHRONOS?",
  "Try: what's your tech stack?",
  "Try: tell me about your internship",
  "Try: tell me about SyncPad",
  "Try: tell me about NBS",
  "Try: 'projects --list' or 'help'",
];

const DETERMINISTIC_RESPONSES = {
  whoami: `NAME        : ${profileContext.profile.name}
ROLE        : ${profileContext.profile.role}
EDUCATION   : ${profileContext.profile.education.degree} (${profileContext.profile.education.institution}, ${profileContext.profile.education.graduationYear})
LOCATION    : ${profileContext.profile.location}
LEETCODE    : ${profileContext.profile.leetcode.solved} Solved (DSA)
AVAILABILITY: ${profileContext.profile.availability}`,

  'skills --list': `LANGUAGES : ${profileContext.skills.languages.join(' · ')}
BACKEND   : ${profileContext.skills.backend.join(' · ')}
FRONTEND  : ${profileContext.skills.frontend.join(' · ')}
DATA/ORM  : ${profileContext.skills.databases.join(' · ')}
AI / LLM  : ${profileContext.skills.aiLlm.join(' · ')}
SYSTEMS   : ${profileContext.skills.systems.join(' · ')}
TOOLS/TEST: ${profileContext.skills.toolsAndDevops.join(' · ')}`,

  skills: `LANGUAGES : ${profileContext.skills.languages.join(' · ')}
BACKEND   : ${profileContext.skills.backend.join(' · ')}
FRONTEND  : ${profileContext.skills.frontend.join(' · ')}
DATA/ORM  : ${profileContext.skills.databases.join(' · ')}
AI / LLM  : ${profileContext.skills.aiLlm.join(' · ')}
SYSTEMS   : ${profileContext.skills.systems.join(' · ')}
TOOLS/TEST: ${profileContext.skills.toolsAndDevops.join(' · ')}`,

  'experience --show': `ORGANIZATION : ${profileContext.internship.company}
DESIGNATION  : ${profileContext.internship.role}
DURATION     : ${profileContext.internship.period} (${profileContext.internship.workMode})
HIGHLIGHTS   :
${profileContext.internship.highlights.map((highlight) => `  ▪ ${highlight}`).join('\n')}`,

  experience: `ORGANIZATION : ${profileContext.internship.company}
DESIGNATION  : ${profileContext.internship.role}
DURATION     : ${profileContext.internship.period} (${profileContext.internship.workMode})
HIGHLIGHTS   :
${profileContext.internship.highlights.map((highlight) => `  ▪ ${highlight}`).join('\n')}`,

  'projects --list': `[SYS-01] TRACE — Telemetry Root-Cause Autonomous Critique Engine
         89.5% accuracy vs 73.7% naive baseline across 19 synthetic incidents with hidden root causes.
[SYS-02] CHRONOS — Constraint-Based Timetable Scheduling Engine
         MRV/LCV found a valid 46-session schedule in 46 search nodes with zero backtracks; chronological search hit the 10-million-backtrack limit without finding a solution on the same input.
[SYS-03] SyncPad — Real-Time Collaborative Code Editor
         Conflict-free convergence via Yjs CRDTs + in-browser sandboxed Pyodide WASM runtime.
[SYS-04] IncidentHub AI — Root-Cause Intelligence
         Multi-tenant SRE platform with 4 OAuth flows & 236/236 passing unit tests.
[SYS-05] NBS: Nine Blocks Silent — Browser Tactical FPS
         Five battlegrounds + Green Hollow duel arena, four-chapter story, 397 passing tests. Play: rakeshkumar0804.github.io/NBS`,

  projects: `[SYS-01] TRACE — Telemetry Root-Cause Autonomous Critique Engine
         89.5% accuracy vs 73.7% naive baseline across 19 synthetic incidents with hidden root causes.
[SYS-02] CHRONOS — Constraint-Based Timetable Scheduling Engine
         MRV/LCV found a valid 46-session schedule in 46 search nodes with zero backtracks; chronological search hit the 10-million-backtrack limit without finding a solution on the same input.
[SYS-03] SyncPad — Real-Time Collaborative Code Editor
         Conflict-free convergence via Yjs CRDTs + in-browser sandboxed Pyodide WASM runtime.
[SYS-04] IncidentHub AI — Root-Cause Intelligence
         Multi-tenant SRE platform with 4 OAuth flows & 236/236 passing unit tests.
[SYS-05] NBS: Nine Blocks Silent — Browser Tactical FPS
         Five battlegrounds + Green Hollow duel arena, four-chapter story, 397 passing tests. Play: rakeshkumar0804.github.io/NBS`,

  contact: `EMAIL    : ${profileContext.profile.email}
GITHUB   : ${profileContext.profile.github}
LINKEDIN : ${profileContext.profile.linkedin}
LOCATION : ${profileContext.profile.location}`,

  help: `COMMAND MANUAL:
  whoami            Print engineer overview & background
  skills --list     Display full technical capabilities & stack
  experience --show View software development internship details
  projects --list   Inspect 5 flagship systems & verified metrics
  contact           Open communication channels
  clear             Purge terminal session history
  <query>           Type any natural-language question for grounded AI evaluation`,
};

function getLocalGroundedFallback(query) {
  const q = query.toLowerCase();
  if (q.includes('trace')) {
    return `TRACE is Rakesh's flagship incident investigation engine (Telemetry Root-Cause Autonomous Critique Engine). It achieved 89.5% root-cause accuracy across 19 synthetic incidents with hidden root causes, versus a 73.7% single-prompt LLM baseline, using deterministic scoring and an LLM critique loop. Stack: Python, FastAPI, PostgreSQL, pgvector, Gemini API, Next.js, D3.js.`;
  }
  if (q.includes('chronos') || q.includes('timetable') || q.includes('schedule') || q.includes('csp')) {
    return `CHRONOS is a constraint-based timetable scheduling engine solving CSPs with MRV and LCV heuristics. It found a valid 46-session schedule in 46 search nodes with zero backtracks using MRV/LCV, while chronological search hit the 10-million-backtrack limit without finding a solution on the same input. Stack: React, Node.js, PostgreSQL, Gemini API, D3.js.`;
  }
  if (q.includes('syncpad') || q.includes('crdt') || q.includes('editor') || q.includes('wasm')) {
    return `SyncPad is a real-time collaborative code editor enabling conflict-free concurrent editing with Yjs CRDT synchronization, live cursor sharing, and collaborator presence, plus sandboxed in-browser execution for JS/TS and Python via Web Workers and Pyodide WebAssembly. Stack: React, TypeScript, Yjs, Monaco Editor, Pyodide WASM.`;
  }
  if (q.includes('incidenthub') || q.includes('sre') || q.includes('triage') || q.includes('oauth')) {
    return `IncidentHub AI is a multi-tenant SRE incident platform featuring real OAuth 2.0 (GitHub, Sentry, Slack, Jira), Redis Redlock concurrency control, WebSocket triage rooms, and a 236/236 passing test suite. Stack: React, TypeScript, Node.js, PostgreSQL, Redis.`;
  }
  if (q.includes('nbs') || q.includes('nine blocks') || q.includes('fps') || q.includes('game')) {
    return `NBS: Nine Blocks Silent (SYS-05) is Rakesh's browser tactical FPS — five battlegrounds plus the Green Hollow duel arena, a four-chapter story campaign, endless modes and a 1v1 Duel against an elite AI. Plain JavaScript ES modules with Three.js/WebGL 2, no framework or build step, all audio synthesized via the Web Audio API, and 397 passing automated tests. Play it at rakeshkumar0804.github.io/NBS`;
  }
  if (q.includes('intern') || q.includes('codetech') || q.includes('work') || q.includes('company')) {
    return `Rakesh completed a Software Development Internship at Codetech IT Solutions (Jan–Apr 2026), where he built a role-aware employee management system that replaced spreadsheet-based tracking and supported employee, manager, and admin workflows, securing CRUD REST APIs with JWT authentication, RBAC middleware, and request validation.`;
  }
  if (q.includes('postgres') || q.includes('database') || q.includes('sql') || q.includes('mongo')) {
    return `Rakesh has deep hands-on expertise with PostgreSQL, pgvector (vector search in TRACE), MongoDB (IncidentHub/Codetech), Redis (distributed locking & pub/sub), SQLite, and holds HackerRank SQL (Advanced) Verified certification.`;
  }
  if (q.includes('strongest') || q.includes('best project') || q.includes('flagship')) {
    return `Rakesh's flagship system is TRACE (SYS-01) — Telemetry Root-Cause Autonomous Critique Engine, benchmarked at 89.5% accuracy across 19 synthetic incidents with hidden root causes, utilizing deterministic scoring and an LLM critique loop.`;
  }
  if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('degree')) {
    return `Rakesh holds a B.Tech in Computer Science & Engineering (Class of 2026) from Parul University, Vadodara, with coursework in Data Structures, Algorithms, DBMS, Operating Systems, and Computer Networks.`;
  }
  return null;
}

const INITIAL_GREETING = {
  id: 'init-1',
  type: 'system',
  text: `RAKESH-CORE GROUNDED AGENT [v2.4] — SECURE TERMINAL UPLINK ESTABLISHED
Ask me anything — e.g. "what was TRACE's accuracy improvement?" — or click any suggested query below.`,
};

export default function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([INITIAL_GREETING]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  const terminalContainerRef = useRef(null);
  const outputContainerRef = useRef(null);
  const inputRef = useRef(null);
  const isInitialMount = useRef(true);

  // Cycle rotating placeholders every 3.2s when idle
  useEffect(() => {
    if (isProcessing) return;
    const interval = setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % ROTATING_PLACEHOLDERS.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isProcessing]);

  // Keep internal terminal container scrolled to bottom on history change (WITHOUT scrolling window)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (outputContainerRef.current) {
      outputContainerRef.current.scrollTop = outputContainerRef.current.scrollHeight;
    }
  }, [history, isProcessing]);

  // Client-side cache initialized with immediate answers for standard suggestion chips
  const clientCache = useRef({
    whatmakestraceunique:
      "TRACE (Telemetry Root-Cause Autonomous Critique Engine) is unique because it achieved 89.5% root-cause accuracy across 19 synthetic incidents with hidden root causes, versus a 73.7% single-prompt LLM baseline, using deterministic scoring and an LLM critique loop, and correlating logs, metrics, traces, and deployment events through temporal and causal evidence.",
    whydidyoubuildchronos:
      "CHRONOS was built to solve timetable scheduling and demonstrate the power of constraint satisfaction algorithms. Using MRV and LCV heuristics, it found a valid 46-session schedule in 46 search nodes with zero backtracks, while chronological search hit the 10-million-backtrack limit without finding a solution on the same input.",
    whatisyourcompletetechstackandcoreskills:
      "Languages: JavaScript (ES6+), TypeScript, Python, C++, SQL. Backend & APIs: Node.js, Express.js, FastAPI, REST APIs, WebSockets, JWT, RBAC. Frontend: React.js, Next.js, D3.js, Tailwind CSS, HTML5, CSS3. Databases & ORM: PostgreSQL, MongoDB, MySQL, Redis, pgvector, Prisma, SQLAlchemy. AI / LLM: Gemini API, Vector Embeddings, LLM Evaluation. Systems: Yjs (CRDT), WebAssembly, Web Workers. Tools, Testing & Deployment: Git, GitHub, Docker, Postman, Vitest, Pytest, Supertest, Vercel, Render.",
    whatsyourtechstack:
      "Languages: JavaScript (ES6+), TypeScript, Python, C++, SQL. Backend & APIs: Node.js, Express.js, FastAPI, REST APIs, WebSockets, JWT, RBAC. Frontend: React.js, Next.js, D3.js, Tailwind CSS, HTML5, CSS3. Databases & ORM: PostgreSQL, MongoDB, MySQL, Redis, pgvector, Prisma, SQLAlchemy. AI / LLM: Gemini API, Vector Embeddings, LLM Evaluation. Systems: Yjs (CRDT), WebAssembly, Web Workers. Tools, Testing & Deployment: Git, GitHub, Docker, Postman, Vitest, Pytest, Supertest, Vercel, Render.",
    tellmeaboutyourinternshipatcodetechitsolutions:
      "During his Software Development Internship at Codetech IT Solutions (Jan–Apr 2026), Rakesh built a role-aware employee management system that replaced spreadsheet-based tracking and supported employee, manager, and admin workflows. He secured CRUD REST APIs for employee, department, and role modules with JWT authentication, RBAC middleware, and request validation, using Postman to test operations and validate responses.",
    tellmeaboutyourinternship:
      "During his Software Development Internship at Codetech IT Solutions (Jan–Apr 2026), Rakesh built a role-aware employee management system that replaced spreadsheet-based tracking and supported employee, manager, and admin workflows. He secured CRUD REST APIs for employee, department, and role modules with JWT authentication, RBAC middleware, and request validation, using Postman to test operations and validate responses.",
    whatmakesyourapproachdifferent:
      "Rakesh builds systems that prove they work rather than relying on guesses or unverified claims. His engineering focuses on correctness, empirical benchmarking, and deterministic architecture, as demonstrated in projects like TRACE (89.5% accuracy via deterministic scoring and an LLM critique loop), CHRONOS (finding a valid 46-session schedule in 46 search nodes with zero backtracks while chronological search hit the 10-million-backtrack limit), and SyncPad (conflict-free convergence via Yjs CRDTs).",
  });

  const normalizeForCache = (text) => (text || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');

  const executeCommand = async (rawInput) => {
    const trimmed = (rawInput || '').trim();
    if (!trimmed || isProcessing) return;

    setInput('');
    setHistoryIdx(-1);
    setCommandHistory((prev) => [trimmed, ...prev.filter((c) => c !== trimmed)]);

    const userEntryId = `cmd-${Date.now()}`;
    setHistory((prev) => [
      ...prev,
      {
        id: userEntryId,
        type: 'user',
        promptText: `rakesh@core:~$ ${trimmed}`,
      },
    ]);

    // Ensure terminal widget remains visible in viewport without jumping whole page
    if (terminalContainerRef.current) {
      const rect = terminalContainerRef.current.getBoundingClientRect();
      const isPartiallyHidden = rect.bottom > window.innerHeight || rect.top < 0;
      if (isPartiallyHidden) {
        terminalContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    const normalizedCmd = trimmed.toLowerCase();
    const cacheKey = normalizeForCache(trimmed);

    // 1. Check for 'clear'
    if (normalizedCmd === 'clear') {
      setHistory([
        {
          id: `init-${Date.now()}`,
          type: 'system',
          text: `SESSION RESET • RAKESH-CORE v2.4 READY. Ask me anything or choose a suggested query.`,
        },
      ]);
      return;
    }

    // 2. Check deterministic quick commands
    if (DETERMINISTIC_RESPONSES[normalizedCmd]) {
      setHistory((prev) => [
        ...prev,
        {
          id: `res-${Date.now()}`,
          type: 'response',
          text: DETERMINISTIC_RESPONSES[normalizedCmd],
        },
      ]);
      return;
    }

    // 3. Check client-side cached answers (Instant 0ms retrieval)
    if (clientCache.current[cacheKey]) {
      streamAnswer(clientCache.current[cacheKey]);
      return;
    }

    // 4. Free-text Natural Language Query -> Call Serverless AI API (/api/ask) with 8.5s timeout
    setIsProcessing(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8500);

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        const answerText = data.answer || '[NOTICE] No response content generated.';
        clientCache.current[cacheKey] = answerText;
        streamAnswer(answerText);
      } else {
        // Attempt local grounded fallback if API route is unavailable / rate-limited
        const localFallback = getLocalGroundedFallback(trimmed);
        if (localFallback) {
          clientCache.current[cacheKey] = localFallback;
          streamAnswer(`[LOCAL EVIDENCE GROUNDING]\n${localFallback}`);
        } else {
          setHistory((prev) => [
            ...prev,
            {
              id: `err-${Date.now()}`,
              type: 'error',
              text: `[ERROR] agent unreachable — try quick commands: 'projects --list', 'skills --list', 'whoami', 'help'`,
            },
          ]);
          setIsProcessing(false);
        }
      }
    } catch (err) {
      clearTimeout(timeoutId);
      const isTimeout = err.name === 'AbortError';

      // Network failure or timeout -> check local fallback
      const localFallback = getLocalGroundedFallback(trimmed);
      if (localFallback) {
        clientCache.current[cacheKey] = localFallback;
        streamAnswer(`[LOCAL EVIDENCE GROUNDING]\n${localFallback}`);
      } else {
        setHistory((prev) => [
          ...prev,
          {
            id: `notice-${Date.now()}`,
            type: 'system',
            text: isTimeout
              ? `[NOTICE] Agent response taking longer than usual — try quick commands: 'projects --list', 'skills --list', 'whoami', 'help'`
              : `[ERROR] agent unreachable — try quick commands: 'projects --list', 'skills --list', 'whoami', 'help'`,
          },
        ]);
        setIsProcessing(false);
      }
    }
  };

  // Stream text character-by-character for realistic terminal telemetry
  const streamAnswer = (fullText) => {
    const entryId = `ai-${Date.now()}`;
    setHistory((prev) => [
      ...prev,
      {
        id: entryId,
        type: 'ai',
        text: '',
        isStreaming: true,
      },
    ]);

    let currIdx = 0;
    const chunkSize = Math.max(3, Math.floor(fullText.length / 35));
    const interval = setInterval(() => {
      currIdx += chunkSize;
      if (currIdx >= fullText.length) {
        currIdx = fullText.length;
        clearInterval(interval);
        setHistory((prev) =>
          prev.map((item) =>
            item.id === entryId ? { ...item, text: fullText, isStreaming: false } : item
          )
        );
        setIsProcessing(false);
      } else {
        const currentSlice = fullText.slice(0, currIdx);
        setHistory((prev) =>
          prev.map((item) =>
            item.id === entryId ? { ...item, text: currentSlice } : item
          )
        );
      }

      // Auto scroll internal box while streaming
      if (outputContainerRef.current) {
        outputContainerRef.current.scrollTop = outputContainerRef.current.scrollHeight;
      }
    }, 18);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, commandHistory.length - 1);
        setHistoryIdx(nextIdx);
        setInput(commandHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(commandHistory[nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  const handleSuggestedClick = (questionPrompt) => {
    setInput(questionPrompt);
    executeCommand(questionPrompt);
  };

  // Handle external query triggers (e.g. from Operating Principles "Ask about this")
  useEffect(() => {
    const handleExternalQuery = (event) => {
      const q = event.detail?.query;
      if (q) {
        setInput(q);
        executeCommand(q);
      }
    };

    window.addEventListener('terminal-query', handleExternalQuery);
    return () => window.removeEventListener('terminal-query', handleExternalQuery);
  }, [isProcessing]);

  return (
    <div ref={terminalContainerRef} className="w-full mt-10 font-mono scroll-mt-24">
      {/* Terminal Title Bar Tag */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-slate-300 text-xs tracking-wider">
          <span className="text-cyan-400 font-bold">$</span>
          <span className="text-slate-100 font-bold">query</span>
          <span className="text-slate-500">--agent</span>
          <span className="text-cyan-300">rakesh-core</span>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-400">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-400 font-semibold">GROUNDED EVIDENCE STREAM</span>
        </div>
      </div>

      {/* Main Terminal Shell Window */}
      <div
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        className="border border-slate-800/90 rounded-xl bg-[#070B14]/90 backdrop-blur-md shadow-2xl overflow-hidden cursor-text transition-all focus-within:border-cyan-500/50 hover:border-slate-700/80"
      >
        {/* Top Shell Controls Bar */}
        <div className="px-4 py-2.5 bg-[#0B101B] border-b border-slate-800/80 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 inline-block" />
            <span className="text-xs text-slate-400 ml-2 font-mono flex items-center gap-1.5">
              <FiTerminal className="text-cyan-400 text-xs" />
              <span>rakesh@core:~ (bash)</span>
            </span>
          </div>

          <div className="text-[10px] text-slate-500 tracking-widest uppercase flex items-center gap-1.5">
            <span>MODEL: GEMINI-2.5-FLASH</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400 font-semibold">GROUNDED</span>
          </div>
        </div>

        {/* Terminal Output Area (Scrollable History) */}
        <div
          ref={outputContainerRef}
          className="p-4 sm:p-6 min-h-[260px] max-h-[380px] overflow-y-auto space-y-3.5 text-xs sm:text-sm leading-relaxed scrollbar-thin scrollbar-thumb-slate-800 scroll-smooth"
        >
          {history.map((item) => {
            if (item.type === 'user') {
              return (
                <div key={item.id} className="flex items-start gap-2 text-cyan-300 font-semibold">
                  <span className="text-slate-500 select-none">&gt;</span>
                  <span>{item.promptText}</span>
                </div>
              );
            }

            if (item.type === 'system') {
              return (
                <div
                  key={item.id}
                  className="text-slate-400 bg-slate-900/40 border-l-2 border-cyan-400 pl-3 py-1.5 text-xs whitespace-pre-wrap leading-relaxed"
                >
                  {item.text}
                </div>
              );
            }

            if (item.type === 'error') {
              return (
                <div
                  key={item.id}
                  className="text-rose-400 bg-rose-950/20 border-l-2 border-rose-500 pl-3 py-1.5 text-xs font-mono"
                >
                  {item.text}
                </div>
              );
            }

            // 'response' or 'ai'
            return (
              <div
                key={item.id}
                className="text-slate-200 bg-[#0B101B]/50 border-l-2 border-cyan-500/70 pl-3.5 py-2 whitespace-pre-wrap font-mono leading-relaxed"
              >
                {item.text}
                {item.isStreaming && (
                  <span className="inline-block w-2 h-3.5 ml-1 bg-cyan-400 animate-pulse align-middle" />
                )}
              </div>
            );
          })}

          {isProcessing && !history.some((h) => h.isStreaming) && (
            <div className="flex items-center gap-2.5 text-cyan-400 text-xs py-1.5 font-mono">
              <span className="inline-flex gap-1 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:300ms]" />
              </span>
              <span>[AI] evaluating grounded evidence against profile context...</span>
            </div>
          )}
        </div>

        {/* Input Prompt Bar with Rotating Animated Placeholder */}
        <div className="px-4 py-3 bg-[#050811]/90 border-t border-slate-800/80 flex items-center gap-2.5">
          <span className="text-emerald-400 font-bold shrink-0 select-none text-xs sm:text-sm">
            rakesh@core:~$
          </span>

          <input
            ref={inputRef}
            type="text"
            aria-label="Ask the portfolio assistant a question"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isProcessing}
            placeholder={
              isProcessing
                ? 'Processing grounded evaluation...'
                : ROTATING_PLACEHOLDERS[placeholderIdx]
            }
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-xs sm:text-sm font-mono caret-cyan-400 disabled:opacity-50 transition-all duration-300"
            maxLength={300}
            autoComplete="off"
            spellCheck="false"
          />

          <button
            type="button"
            onClick={() => executeCommand(input)}
            disabled={!input.trim() || isProcessing}
            className="p-1.5 rounded text-slate-400 hover:text-cyan-300 hover:bg-slate-800/60 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer shrink-0"
            title="Execute (Enter)"
            aria-label="Execute command"
          >
            <FiCornerDownLeft className="text-sm" />
          </button>
        </div>
      </div>

      {/* Row 1: Suggested Questions (Discoverability Chips) */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-amber-400/90 font-semibold tracking-wider uppercase flex items-center gap-1.5 mr-1 select-none">
          <FiHelpCircle className="text-amber-400 text-xs" />
          <span>Ask This:</span>
        </span>
        {SUGGESTED_QUESTIONS.map((sq) => (
          <button
            key={sq.label}
            type="button"
            onClick={() => handleSuggestedClick(sq.prompt)}
            disabled={isProcessing}
            className="px-2.5 py-1 rounded-md border border-amber-500/35 bg-amber-950/20 hover:bg-amber-900/30 hover:border-amber-400/70 text-amber-200/90 hover:text-amber-100 text-xs font-mono transition-all cursor-pointer disabled:opacity-40 flex items-center gap-1.5 shadow-sm active:scale-95"
            title={`Ask: "${sq.prompt}"`}
          >
            <span className="text-amber-400 font-bold text-[10px]">?</span>
            <span>{sq.label}</span>
          </button>
        ))}
      </div>

      {/* Row 2: Quick Commands Navigation Chips */}
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-slate-500 tracking-wider uppercase mr-1 select-none flex items-center gap-1.5">
          <FiMessageSquare className="text-slate-500 text-xs" />
          <span>Quick Commands:</span>
        </span>
        {QUICK_COMMANDS.map((qc) => (
          <button
            key={qc.cmd}
            type="button"
            onClick={() => executeCommand(qc.cmd)}
            disabled={isProcessing}
            className="px-2.5 py-1 rounded-md border border-slate-800/80 bg-[#0B101B]/60 hover:bg-cyan-950/30 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-300 text-xs font-mono transition-all cursor-pointer disabled:opacity-40 active:scale-95"
            title={qc.desc}
          >
            {qc.label}
          </button>
        ))}
      </div>
    </div>
  );
}
