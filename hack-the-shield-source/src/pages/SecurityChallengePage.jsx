import React, { useState } from 'react';
import {
  ShieldAlert,
  Terminal,
  GripVertical,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Target,
  Sparkles,
} from 'lucide-react';
import { CHALLENGE_LEVELS } from '../data/firewallData';
import { useProgress } from '../context/ProgressContext';

export default function SecurityChallengePage({ onNavigate }) {
  const { progress, recordChallengeResult } = useProgress();

  const [levelIdx, setLevelIdx] = useState(0);
  const [caseIdx, setCaseIdx] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  // Store answers per level: { [caseId]: { optionId, isCorrect } }
  const [levelAnswers, setLevelAnswers] = useState({});
  const [levelCompleted, setLevelCompleted] = useState(false);

  const currentLevel = CHALLENGE_LEVELS[levelIdx];
  const currentCase = currentLevel.cases[caseIdx];
  const currentAnswer = levelAnswers[currentCase.id];

  const handleSelectLevel = (idx) => {
    setLevelIdx(idx);
    setCaseIdx(0);
    setLevelAnswers({});
    setLevelCompleted(false);
  };

  const evaluateAction = (optionId) => {
    const isCorrect = optionId === currentCase.correctActionId;
    const updatedAnswers = {
      ...levelAnswers,
      [currentCase.id]: { optionId, isCorrect },
    };
    setLevelAnswers(updatedAnswers);

    // Compute live score & persist whenever all cases in this level have been answered (or correct solved)
    const correctIds = currentLevel.cases
      .filter((c) => updatedAnswers[c.id]?.isCorrect)
      .map((c) => c.id);
    const pct = Math.round((correctIds.length / currentLevel.cases.length) * 100);
    recordChallengeResult(currentLevel.id, pct, correctIds);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const optionId = e.dataTransfer.getData('text/plain');
    if (optionId) {
      evaluateAction(optionId);
    }
  };

  const handleNextCase = () => {
    if (caseIdx < currentLevel.cases.length - 1) {
      setCaseIdx((i) => i + 1);
    } else {
      setLevelCompleted(true);
    }
  };

  const handleRetryLevel = () => {
    setLevelAnswers({});
    setCaseIdx(0);
    setLevelCompleted(false);
  };

  const answeredCount = Object.keys(levelAnswers).length;
  const correctCount = currentLevel.cases.filter(
    (c) => levelAnswers[c.id]?.isCorrect
  ).length;
  const levelScorePct = Math.round((correctCount / currentLevel.cases.length) * 100);

  const selectedOption = currentAnswer
    ? currentCase.options.find((o) => o.id === currentAnswer.optionId)
    : null;

  const badgeStyles = {
    emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
    rose: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-slate-800 pb-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Fitur 02 • Security Case Challenge
        </span>
        <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
          THREAT DETECTION CHALLENGE
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Analisis permasalahan keamanan jaringan dan tentukan tindakan penanganan yang tepat.
        </p>
      </div>

      {/* Level Selector Tabs */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {CHALLENGE_LEVELS.map((lvl, idx) => {
          const active = idx === levelIdx;
          const savedScore = progress.challengeScores[lvl.id] || 0;
          return (
            <button
              key={lvl.id}
              onClick={() => handleSelectLevel(idx)}
              className={`rounded-2xl border p-4 text-left transition-all ${
                active
                  ? 'border-cyan-400/70 bg-[#0b172e] shadow-[0_0_20px_rgba(34,211,238,0.12)]'
                  : 'border-slate-800 bg-[#081020] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                    badgeStyles[lvl.badgeColor]
                  }`}
                >
                  {lvl.level}
                </span>
                <span className="font-mono text-xs font-bold text-emerald-400">
                  Best: {savedScore}%
                </span>
              </div>
              <div className="mt-2 font-display text-base font-bold text-white">{lvl.title}</div>
              <div className="mt-0.5 text-xs text-slate-400">{lvl.subtitle}</div>
            </button>
          );
        })}
      </div>

      {/* Level Progress Bar */}
      <div className="mt-6 rounded-2xl border border-slate-800 bg-[#081020] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Target className="h-4 w-4 text-cyan-400" />
            <span>
              Progres {currentLevel.level} ({currentLevel.title}):{' '}
              <strong className="text-white">
                Kasus {caseIdx + 1} dari {currentLevel.cases.length}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono">
            <span className="text-slate-400">
              Terjawab: <strong className="text-white">{answeredCount}/{currentLevel.cases.length}</strong>
            </span>
            <span className="text-emerald-400">
              Skor Sesi: <strong>{levelScorePct}%</strong>
            </span>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          {currentLevel.cases.map((c, idx) => {
            const ans = levelAnswers[c.id];
            return (
              <button
                key={c.id}
                onClick={() => {
                  setLevelCompleted(false);
                  setCaseIdx(idx);
                }}
                className={`h-2.5 flex-1 rounded-full transition-all ${
                  ans?.isCorrect
                    ? 'bg-emerald-400'
                    : ans && !ans.isCorrect
                    ? 'bg-rose-500'
                    : idx === caseIdx
                    ? 'bg-cyan-400'
                    : 'bg-slate-800'
                }`}
                title={`${c.code}: ${c.title}`}
              />
            );
          })}
        </div>
      </div>

      {/* Level Summary View when completed */}
      {levelCompleted ? (
        <div className="mt-6 rounded-2xl border border-cyan-500/40 bg-[#081224] p-7">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
              <Sparkles className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-white">
              {currentLevel.level} ({currentLevel.title}) Selesai!
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Skor kamu pada level ini: <strong className="text-emerald-400">{levelScorePct}%</strong> ({correctCount} dari {currentLevel.cases.length} kasus benar).
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {currentLevel.cases.map((c) => {
              const ans = levelAnswers[c.id];
              return (
                <div
                  key={c.id}
                  className={`rounded-xl border p-4 text-xs ${
                    ans?.isCorrect
                      ? 'border-emerald-500/30 bg-emerald-950/20'
                      : 'border-rose-500/30 bg-rose-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">
                      {c.code} — {c.title}
                    </span>
                    <span className={ans?.isCorrect ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                      {ans?.isCorrect ? 'BENAR' : 'BELUM TEPAT'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-slate-300">{c.explanation}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <button
              onClick={handleRetryLevel}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Level Ini</span>
            </button>

            <div className="flex flex-wrap gap-3">
              {levelIdx < CHALLENGE_LEVELS.length - 1 ? (
                <button
                  onClick={() => handleSelectLevel(levelIdx + 1)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:brightness-110"
                >
                  <span>Lanjut ke {CHALLENGE_LEVELS[levelIdx + 1].level}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('lab')}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:brightness-110"
                >
                  <Terminal className="h-4 w-4" />
                  <span>Praktik di Winbox Firewall Lab</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Active Case Drag & Drop Workspace */
        <div className="mt-6 space-y-6">
          {/* Top: Case Card */}
          <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-[#0a1428] to-[#070f1e] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-blue-600/20 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300 border border-cyan-500/30">
                  {currentCase.code}
                </span>
                <h2 className="font-display text-xl font-bold text-white">
                  {currentCase.title}
                </h2>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  currentCase.severity === 'Critical'
                    ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                    : currentCase.severity === 'High'
                    ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    : 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Severity: {currentCase.severity}</span>
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              {currentCase.scenario}
            </p>

            <div className="mt-4 rounded-xl border border-slate-800 bg-[#050a14] px-4 py-3 font-mono text-xs text-cyan-300">
              <span className="text-slate-500">$ log-capture: </span>
              {currentCase.logClue}
            </div>
          </div>

          {/* Middle: Drop Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`rounded-2xl border-2 border-dashed p-6 transition-all ${
              dragOver
                ? 'border-cyan-400 bg-cyan-500/10'
                : currentAnswer?.isCorrect
                ? 'border-emerald-500/60 bg-emerald-950/20'
                : currentAnswer && !currentAnswer.isCorrect
                ? 'border-rose-500/60 bg-rose-950/20'
                : 'border-slate-700 bg-[#070d1a]'
            }`}
          >
            {!currentAnswer ? (
              <div className="text-center py-4">
                <div className="font-display text-sm font-semibold text-cyan-300">
                  AREA TINDAKAN PENANGANAN (DROP ZONE)
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Seret kartu tindakan penanganan yang tepat dari bawah ke kotak ini, atau klik langsung pada kartu pilihan.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {currentAnswer.isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <XCircle className="h-5 w-5 text-rose-400" />
                    )}
                    <span
                      className={`font-display text-base font-bold ${
                        currentAnswer.isCorrect ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {currentAnswer.isCorrect
                        ? 'Tepat! Tindakan Penanganan Sesuai'
                        : 'Kurang Tepat — Coba Analisis Ulang'}
                    </span>
                  </div>
                  <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200">
                    Pilihanmu: <strong>{selectedOption?.label}</strong>
                  </span>
                </div>

                {!currentAnswer.isCorrect && (
                  <p className="mt-3 rounded-xl border border-rose-500/30 bg-rose-950/30 p-3 text-xs leading-relaxed text-rose-200">
                    {currentCase.wrongFeedback[currentAnswer.optionId]}
                  </p>
                )}

                {currentAnswer.isCorrect && (
                  <div className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3.5 text-xs leading-relaxed text-emerald-100">
                    <div className="font-semibold text-emerald-300 mb-1">Pembahasan Kasus:</div>
                    {currentCase.explanation}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom: Draggable Action Cards */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                Pilihan Tindakan Penanganan (Drag & Drop atau Klik)
              </span>
              {currentAnswer && !currentAnswer.isCorrect && (
                <span className="text-xs text-amber-300">
                  Pilih atau seret tindakan lain untuk memperbaiki jawaban
                </span>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {currentCase.options.map((opt) => {
                const isChosen = currentAnswer?.optionId === opt.id;
                const isRightChosen = isChosen && currentAnswer.isCorrect;
                const isWrongChosen = isChosen && !currentAnswer.isCorrect;

                return (
                  <div
                    key={opt.id}
                    role="button"
                    tabIndex={0}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', opt.id)}
                    onClick={() => evaluateAction(opt.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        evaluateAction(opt.id);
                      }
                    }}
                    className={`group flex cursor-grab items-start gap-3 rounded-xl border p-4 transition-all active:cursor-grabbing ${
                      isRightChosen
                        ? 'border-emerald-500 bg-emerald-950/30'
                        : isWrongChosen
                        ? 'border-rose-500 bg-rose-950/30'
                        : 'border-slate-800 bg-[#081020] hover:border-cyan-400/60 hover:bg-[#0b162c]'
                    }`}
                  >
                    <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 group-hover:text-cyan-400" />
                    <div>
                      <div className="text-sm font-bold text-white">{opt.label}</div>
                      <div className="mt-1 text-xs text-slate-400">{opt.hint}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <div className="flex gap-2">
              <button
                onClick={() => onNavigate('materi')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Materi</span>
              </button>
              {caseIdx > 0 && (
                <button
                  onClick={() => setCaseIdx((i) => i - 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  <span>Kasus Sebelumnya</span>
                </button>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleNextCase}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-bold text-white hover:brightness-110"
              >
                <span>
                  {caseIdx < currentLevel.cases.length - 1
                    ? 'Kasus Berikutnya'
                    : 'Lihat Ringkasan Level'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
