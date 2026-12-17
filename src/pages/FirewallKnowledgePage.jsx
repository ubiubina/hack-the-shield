import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Filter,
  Activity,
  ServerCog,
  ShieldAlert,
  GlobeLock,
  GitCommitHorizontal,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Link2,
} from 'lucide-react';
import { FIREWALL_TYPES } from '../data/firewallData';
import { useProgress } from '../context/ProgressContext';

const ICONS = {
  Filter,
  Activity,
  ServerCog,
  ShieldAlert,
  GlobeLock,
  GitCommitHorizontal,
};

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function FirewallKnowledgePage({ onNavigate }) {
  const { progress, markMaterialComplete, recordKnowledgeScore } = useProgress();
  const [activeTab, setActiveTab] = useState('materi'); // 'materi' | 'game'
  const [expandedId, setExpandedId] = useState(FIREWALL_TYPES[0].id);

  // Matching Game State
  const [shuffledDefs, setShuffledDefs] = useState(() =>
    shuffleArray(FIREWALL_TYPES.map((f) => ({ id: f.id, text: f.definition })))
  );
  // connections: { [firewallId]: defId }
  const [connections, setConnections] = useState({});
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [draggingFrom, setDraggingFrom] = useState(null); // { id, x, y }
  const [pointerPos, setPointerPos] = useState(null); // { x, y }
  const [checked, setChecked] = useState(false);
  const [lineCoords, setLineCoords] = useState([]);

  const boardRef = useRef(null);
  const leftAnchorRefs = useRef({});
  const rightAnchorRefs = useRef({});

  const computeLines = useCallback(() => {
    const boardEl = boardRef.current;
    if (!boardEl) return;
    const boardRect = boardEl.getBoundingClientRect();

    const coords = Object.entries(connections)
      .map(([fwId, defId]) => {
        const leftEl = leftAnchorRefs.current[fwId];
        const rightEl = rightAnchorRefs.current[defId];
        if (!leftEl || !rightEl) return null;
        const lRect = leftEl.getBoundingClientRect();
        const rRect = rightEl.getBoundingClientRect();
        return {
          fwId,
          defId,
          x1: lRect.left + lRect.width / 2 - boardRect.left,
          y1: lRect.top + lRect.height / 2 - boardRect.top,
          x2: rRect.left + rRect.width / 2 - boardRect.left,
          y2: rRect.top + rRect.height / 2 - boardRect.top,
          isCorrect: fwId === defId,
        };
      })
      .filter(Boolean);

    setLineCoords(coords);
  }, [connections]);

  useEffect(() => {
    computeLines();
    window.addEventListener('resize', computeLines);
    const timer = setTimeout(computeLines, 60);
    return () => {
      window.removeEventListener('resize', computeLines);
      clearTimeout(timer);
    };
  }, [computeLines, activeTab, shuffledDefs, checked]);

  const getBoardRelativePoint = (clientX, clientY) => {
    const boardRect = boardRef.current?.getBoundingClientRect();
    if (!boardRect) return { x: 0, y: 0 };
    return {
      x: clientX - boardRect.left,
      y: clientY - boardRect.top,
    };
  };

  const assignConnection = (fwId, defId) => {
    if (checked) return;
    setConnections((prev) => {
      const next = { ...prev };
      // Ensure 1-to-1: remove any other fwId pointing to defId
      Object.keys(next).forEach((k) => {
        if (next[k] === defId) delete next[k];
      });
      next[fwId] = defId;
      return next;
    });
    setSelectedLeft(null);
  };

  const handleLeftPointerDown = (e, fwId) => {
    if (checked) return;
    e.preventDefault();
    const anchor = leftAnchorRefs.current[fwId];
    const boardRect = boardRef.current?.getBoundingClientRect();
    if (anchor && boardRect) {
      const aRect = anchor.getBoundingClientRect();
      setDraggingFrom({
        id: fwId,
        x: aRect.left + aRect.width / 2 - boardRect.left,
        y: aRect.top + aRect.height / 2 - boardRect.top,
      });
      setPointerPos(getBoardRelativePoint(e.clientX, e.clientY));
    }
    setSelectedLeft((prev) => (prev === fwId ? null : fwId));
  };

  const handleBoardPointerMove = (e) => {
    if (!draggingFrom) return;
    setPointerPos(getBoardRelativePoint(e.clientX, e.clientY));
  };

  const handleBoardPointerUp = (e) => {
    if (!draggingFrom) return;
    // Check if pointer released over a right node card or anchor
    const elem = document.elementFromPoint(e.clientX, e.clientY);
    const rightCard = elem?.closest?.('[data-right-id]');
    if (rightCard) {
      const defId = rightCard.getAttribute('data-right-id');
      if (defId) {
        assignConnection(draggingFrom.id, defId);
      }
    }
    setDraggingFrom(null);
    setPointerPos(null);
  };

  const handleRightClick = (defId) => {
    if (checked) return;
    if (selectedLeft) {
      assignConnection(selectedLeft, defId);
      return;
    }
    // If clicking an already connected right item with no selectedLeft, unlink it
    setConnections((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (next[k] === defId) delete next[k];
      });
      return next;
    });
  };

  const handleResetGame = () => {
    setConnections({});
    setSelectedLeft(null);
    setDraggingFrom(null);
    setPointerPos(null);
    setChecked(false);
    setShuffledDefs(shuffleArray(FIREWALL_TYPES.map((f) => ({ id: f.id, text: f.definition }))));
  };

  const handleCheckAnswer = () => {
    setChecked(true);
    const correctCount = FIREWALL_TYPES.filter((f) => connections[f.id] === f.id).length;
    const pct = Math.round((correctCount / FIREWALL_TYPES.length) * 100);
    recordKnowledgeScore(pct);
  };

  const pairedCount = Object.keys(connections).length;
  const correctCount = checked
    ? FIREWALL_TYPES.filter((f) => connections[f.id] === f.id).length
    : 0;
  const wrongCount = checked ? FIREWALL_TYPES.length - correctCount : 0;
  const scorePct = checked ? Math.round((correctCount / FIREWALL_TYPES.length) * 100) : 0;

  // Build cubic bezier path string
  const makeCurve = (x1, y1, x2, y2) => {
    const dx = Math.max(50, Math.abs(x2 - x1) * 0.5);
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Fitur 01 • Firewall Knowledge
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            CONNECT THE FIREWALL
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Kenali berbagai jenis firewall dan hubungkan dengan pengertian yang tepat.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#081020] p-1">
          <button
            onClick={() => setActiveTab('materi')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              activeTab === 'materi'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>A. Materi Firewall ({progress.completedMaterials.length}/6)</span>
          </button>
          <button
            onClick={() => setActiveTab('game')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              activeTab === 'game'
                ? 'bg-cyan-500 text-slate-950 shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Link2 className="h-4 w-4" />
            <span>B. Game Tarik Garis</span>
          </button>
        </div>
      </div>

      {/* TAB A: MATERI JENIS-JENIS FIREWALL */}
      {activeTab === 'materi' && (
        <div className="mt-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FIREWALL_TYPES.map((fw, idx) => {
              const Icon = ICONS[fw.iconName] || Filter;
              const isDone = progress.completedMaterials.includes(fw.id);
              const isExpanded = expandedId === fw.id;

              return (
                <div
                  key={fw.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                    isExpanded
                      ? 'border-cyan-400/50 bg-[#0a1529] shadow-[0_0_24px_rgba(34,211,238,0.08)]'
                      : 'border-slate-800 bg-[#081020] hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-cyan-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] text-cyan-400">
                            0{idx + 1} • {fw.shortTag}
                          </span>
                          <h2 className="font-display text-base font-bold text-white">
                            {fw.name}
                          </h2>
                        </div>
                      </div>
                      {isDone && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" title="Sudah dipelajari" />
                      )}
                    </div>

                    <div className="mt-4 space-y-3 text-xs leading-relaxed">
                      <div>
                        <div className="font-semibold uppercase tracking-wider text-slate-400 text-[10px]">
                          Pengertian Singkat
                        </div>
                        <p className="mt-1 text-slate-200">{fw.summary}</p>
                      </div>

                      <div className="rounded-xl border border-slate-800/80 bg-[#060c18] p-3">
                        <div className="font-semibold uppercase tracking-wider text-cyan-400 text-[10px]">
                          Cara Kerja
                        </div>
                        <p className="mt-1 text-slate-300">{fw.howItWorks}</p>
                      </div>

                      <div className="rounded-xl border border-slate-800/80 bg-[#060c18] p-3">
                        <div className="font-semibold uppercase tracking-wider text-emerald-400 text-[10px]">
                          Contoh Penggunaan
                        </div>
                        <p className="mt-1 text-slate-300">{fw.example}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3">
                    <button
                      onClick={() => {
                        setExpandedId(fw.id);
                        markMaterialComplete(fw.id);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                        isDone
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'bg-blue-600/20 text-blue-300 border border-blue-500/30 hover:bg-blue-600/30'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{isDone ? 'Materi Selesai' : 'Tandai Selesai'}</span>
                    </button>

                    <span className="font-mono text-[11px] text-slate-500">SKJ • Firewall</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-[#09152b] to-[#081020] p-6">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Sudah Paham Jenis-Jenis Firewall?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Uji pemahamanmu dengan menarik garis antara nama firewall dan pengertiannya yang tepat!
              </p>
            </div>
            <button
              onClick={() => setActiveTab('game')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow hover:brightness-110"
            >
              <span>Mulai Game Tarik Garis</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB B: GAME TARIK GARIS */}
      {activeTab === 'game' && (
        <div className="mt-8">
          {/* Instruction & Controls */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#081020] p-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                <Sparkles className="h-4 w-4" />
                <span>Instruksi Permainan</span>
              </div>
              <p className="mt-1 text-sm font-medium text-white">
                Tarik garis dari nama jenis firewall menuju pengertian yang sesuai.
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Tips: Seret (drag) dari titik kiri ke kotak kanan, atau klik item kiri lalu klik pengertian di kanan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-300">
                Terpasang: {pairedCount}/{FIREWALL_TYPES.length}
              </span>
              <button
                onClick={handleResetGame}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/60 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
              <button
                onClick={handleCheckAnswer}
                disabled={pairedCount === 0 || checked}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Check Answer</span>
              </button>
            </div>
          </div>

          {/* Interactive Matching Board */}
          <div
            ref={boardRef}
            onPointerMove={handleBoardPointerMove}
            onPointerUp={handleBoardPointerUp}
            className="relative mt-6 select-none rounded-2xl border border-slate-800 bg-[#070d1a] p-4 sm:p-6"
          >
            {/* SVG Layer for Lines */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              style={{ zIndex: 10 }}
            >
              {lineCoords.map((line) => {
                const strokeColor = !checked
                  ? '#22d3ee'
                  : line.isCorrect
                  ? '#10b981'
                  : '#f43f5e';
                return (
                  <g key={line.fwId}>
                    <path
                      d={makeCurve(line.x1, line.y1, line.x2, line.y2)}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity="0.9"
                    />
                    <circle cx={line.x1} cy={line.y1} r="5" fill={strokeColor} />
                    <circle cx={line.x2} cy={line.y2} r="5" fill={strokeColor} />
                  </g>
                );
              })}

              {/* Active dragging preview line */}
              {draggingFrom && pointerPos && (
                <path
                  d={makeCurve(draggingFrom.x, draggingFrom.y, pointerPos.x, pointerPos.y)}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
              )}
            </svg>

            <div className="relative z-20 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-20">
              {/* Left Column: Firewall Names */}
              <div className="space-y-3.5">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Jenis Firewall (Tarik dari sini)
                </div>
                {FIREWALL_TYPES.map((fw) => {
                  const isSelected = selectedLeft === fw.id;
                  const pairedDef = connections[fw.id];
                  const isCorrect = checked && pairedDef === fw.id;
                  const isWrong = checked && pairedDef && pairedDef !== fw.id;

                  return (
                    <div
                      key={fw.id}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (!checked) setSelectedLeft((prev) => (prev === fw.id ? null : fw.id));
                        }
                      }}
                      onPointerDown={(e) => handleLeftPointerDown(e, fw.id)}
                      className={`group flex cursor-grab items-center justify-between rounded-xl border px-4 py-3.5 transition-all active:cursor-grabbing ${
                        isCorrect
                          ? 'border-emerald-500/70 bg-emerald-950/35'
                          : isWrong
                          ? 'border-rose-500/70 bg-rose-950/35'
                          : isSelected
                          ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                          : pairedDef
                          ? 'border-blue-500/50 bg-[#0b172c]'
                          : 'border-slate-800 bg-[#0a1222] hover:border-cyan-500/50'
                      }`}
                    >
                      <div className="pr-3">
                        <div className="font-display text-sm font-bold text-white">{fw.name}</div>
                        <div className="font-mono text-[11px] text-slate-400">{fw.shortTag}</div>
                      </div>

                      <div className="flex items-center gap-2">
                        {checked && pairedDef && (
                          isCorrect ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          ) : (
                            <XCircle className="h-4 w-4 text-rose-400" />
                          )
                        )}
                        <span
                          ref={(el) => {
                            leftAnchorRefs.current[fw.id] = el;
                          }}
                          className={`h-4 w-4 rounded-full border-2 transition-transform group-hover:scale-125 ${
                            isCorrect
                              ? 'border-emerald-300 bg-emerald-500'
                              : isWrong
                              ? 'border-rose-300 bg-rose-500'
                              : isSelected || pairedDef
                              ? 'border-cyan-300 bg-cyan-400'
                              : 'border-slate-500 bg-slate-800'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Shuffled Definitions */}
              <div className="space-y-3.5">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Pengertian Firewall (Lepas di sini)
                </div>
                {shuffledDefs.map((def) => {
                  const pairedFwId = Object.keys(connections).find((k) => connections[k] === def.id);
                  const isCorrect = checked && pairedFwId === def.id;
                  const isWrong = checked && pairedFwId && pairedFwId !== def.id;

                  return (
                    <div
                      key={def.id}
                      role="button"
                      tabIndex={0}
                      data-right-id={def.id}
                      onClick={() => handleRightClick(def.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleRightClick(def.id);
                        }
                      }}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all ${
                        isCorrect
                          ? 'border-emerald-500/70 bg-emerald-950/35'
                          : isWrong
                          ? 'border-rose-500/70 bg-rose-950/35'
                          : pairedFwId
                          ? 'border-blue-500/50 bg-[#0b172c]'
                          : selectedLeft
                          ? 'border-cyan-500/40 bg-[#0a1528] hover:border-cyan-400'
                          : 'border-slate-800 bg-[#0a1222] hover:border-slate-700'
                      }`}
                    >
                      <span
                        ref={(el) => {
                          rightAnchorRefs.current[def.id] = el;
                        }}
                        className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                          isCorrect
                            ? 'border-emerald-300 bg-emerald-500'
                            : isWrong
                            ? 'border-rose-300 bg-rose-500'
                            : pairedFwId
                            ? 'border-cyan-300 bg-cyan-400'
                            : 'border-slate-500 bg-slate-800'
                        }`}
                      />
                      <p className="text-xs leading-relaxed text-slate-200">{def.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* C. Sistem Penilaian */}
          {checked && (
            <div className="mt-6 rounded-2xl border border-blue-500/30 bg-[#081224] p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/25 p-4 text-center">
                  <div className="text-xs text-emerald-300">Total Jawaban Benar</div>
                  <div className="mt-1 font-display text-3xl font-bold text-emerald-400">
                    {correctCount}
                  </div>
                </div>
                <div className="rounded-xl border border-rose-500/30 bg-rose-950/25 p-4 text-center">
                  <div className="text-xs text-rose-300">Total Jawaban Salah</div>
                  <div className="mt-1 font-display text-3xl font-bold text-rose-400">
                    {wrongCount}
                  </div>
                </div>
                <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/25 p-4 text-center">
                  <div className="text-xs text-cyan-300">Persentase Nilai</div>
                  <div className="mt-1 font-display text-3xl font-bold text-cyan-400">
                    {scorePct}%
                  </div>
                </div>
              </div>

              {/* Pembahasan Jawaban yang Benar */}
              <div className="mt-6">
                <h3 className="font-display text-base font-bold text-white">
                  Pembahasan Jawaban yang Benar
                </h3>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {FIREWALL_TYPES.map((fw) => {
                    const userCorrect = connections[fw.id] === fw.id;
                    return (
                      <div
                        key={fw.id}
                        className={`rounded-xl border p-3.5 text-xs ${
                          userCorrect
                            ? 'border-emerald-500/30 bg-emerald-950/15'
                            : 'border-rose-500/30 bg-rose-950/15'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{fw.name}</span>
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              userCorrect ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                          >
                            {userCorrect ? 'BENAR' : 'PERLU DIPERBAIKI'}
                          </span>
                        </div>
                        <p className="mt-1.5 text-slate-300">{fw.definition}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                <button
                  onClick={() => setActiveTab('materi')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Materi</span>
                </button>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleResetGame}
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-2.5 text-xs font-bold text-cyan-300 hover:bg-cyan-500/20"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Try Again</span>
                  </button>
                  <button
                    onClick={() => onNavigate('challenge')}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-bold text-white hover:brightness-110"
                  >
                    <span>Next Challenge</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Back/Next navigation even before check */}
          {!checked && (
            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => setActiveTab('materi')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali ke Kartu Materi</span>
              </button>
              <button
                onClick={() => onNavigate('challenge')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
              >
                <span>Lanjut ke Security Challenge</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
