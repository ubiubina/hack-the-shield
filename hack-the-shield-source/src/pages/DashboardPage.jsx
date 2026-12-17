import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  ShieldAlert,
  Terminal,
  Shield,
  SearchCheck,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { CHALLENGE_LEVELS, WINBOX_MISSIONS } from '../data/firewallData';

const ICON_MAP = {
  Shield,
  SearchCheck,
  ShieldCheck,
  Award,
};

export default function DashboardPage({ onNavigate }) {
  const { progress, stats, resetProgress } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Learning Dashboard
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            Progres Belajar & Pencapaian
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Pantau perkembangan penguasaan materi firewall, studi kasus ancaman, dan misi Winbox Lab.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-rose-500/50 hover:text-rose-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progres</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-950/40 px-3 py-1.5">
              <span className="text-xs text-rose-200">Hapus semua progres?</span>
              <button
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="rounded bg-rose-600 px-2 py-1 text-xs font-semibold text-white hover:bg-rose-500"
              >
                Ya
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-300 hover:bg-slate-700"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Overall Progress Hero Card */}
      <div className="mt-8 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-[#0a1428] to-[#071020] p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Total Progres Belajar
            </div>
            <div className="mt-1 font-display text-3xl font-bold text-white">
              {stats.overallProgress}%{' '}
              <span className="text-base font-normal text-slate-400">terselesaikan</span>
            </div>
          </div>
          <div className="text-xs text-slate-400">
            Terus selesaikan modul untuk membuka seluruh badge pencapaian.
          </div>
        </div>
        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-800/90">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-all duration-500"
            style={{ width: `${stats.overallProgress}%` }}
          />
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-[#081020] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Total Materi Selesai</span>
            <BookOpen className="h-4 w-4 text-blue-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-white">
            {stats.materialsDone} / {stats.totalMaterials}
          </div>
          <div className="mt-1 text-xs text-slate-400">Jenis firewall dipelajari</div>
          <button
            onClick={() => onNavigate('materi')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
          >
            <span>Lihat Materi</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#081020] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Skor Firewall Knowledge</span>
            <Award className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-white">
            {progress.knowledgeBestScore}%
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Nilai terbaik game tarik garis ({progress.knowledgeAttempts} percobaan)
          </div>
          <button
            onClick={() => onNavigate('materi')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
          >
            <span>Main Tarik Garis</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#081020] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Skor Security Challenge</span>
            <ShieldAlert className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-white">
            {stats.avgChallengeScore}%
          </div>
          <div className="mt-1 text-xs text-slate-400">
            {stats.casesSolved} / {stats.totalCases} studi kasus terselesaikan
          </div>
          <button
            onClick={() => onNavigate('challenge')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
          >
            <span>Buka Challenge</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#081020] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Misi Winbox Selesai</span>
            <Terminal className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-white">
            {stats.missionsDone} / {stats.totalMissions}
          </div>
          <div className="mt-1 text-xs text-slate-400">Simulasi konfigurasi MikroTik</div>
          <button
            onClick={() => onNavigate('lab')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
          >
            <span>Buka Winbox Lab</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-10">
        <h2 className="font-display text-xl font-bold text-white">Achievements</h2>
        <p className="mt-1 text-xs text-slate-400">
          Lencana penghargaan yang terbuka otomatis sesuai pencapaian belajarmu.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.achievements.map((ach) => {
            const Icon = ICON_MAP[ach.iconName] || Award;
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border p-5 transition-all ${
                  ach.unlocked
                    ? 'border-emerald-500/40 bg-gradient-to-br from-emerald-950/30 to-[#081020] shadow-[0_0_20px_rgba(16,185,129,0.08)]'
                    : 'border-slate-800/90 bg-[#070c17] opacity-75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      ach.unlocked
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                        : 'border-slate-800 bg-slate-900 text-slate-500'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  {ach.unlocked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      Unlocked
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] text-slate-400">
                      <Lock className="h-3 w-3" />
                      Locked
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-white">{ach.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{ach.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed breakdown: Challenge levels & Winbox Missions */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#081020] p-6">
          <h3 className="font-display text-lg font-bold text-white">Rincian Security Challenge</h3>
          <div className="mt-4 space-y-3">
            {CHALLENGE_LEVELS.map((lvl) => {
              const score = progress.challengeScores[lvl.id] || 0;
              return (
                <div key={lvl.id} className="rounded-xl border border-slate-800/90 bg-[#060c18] p-4">
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="font-mono text-xs text-cyan-400">{lvl.level}</span>{' '}
                      <span className="font-semibold text-white">— {lvl.title}</span>
                    </div>
                    <span className="font-mono text-sm font-bold text-emerald-400">{score}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-cyan-500 transition-all"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#081020] p-6">
          <h3 className="font-display text-lg font-bold text-white">Rincian Misi Winbox Lab</h3>
          <div className="mt-4 space-y-3">
            {WINBOX_MISSIONS.map((m) => {
              const done = progress.completedMissions.includes(m.id);
              return (
                <div
                  key={m.id}
                  className="flex items-center justify-between rounded-xl border border-slate-800/90 bg-[#060c18] p-4"
                >
                  <div>
                    <div className="font-mono text-xs text-blue-400">{m.code}</div>
                    <div className="text-sm font-semibold text-white">{m.title}</div>
                  </div>
                  {done ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Selesai
                    </span>
                  ) : (
                    <button
                      onClick={() => onNavigate('lab')}
                      className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300 hover:border-cyan-400 hover:text-cyan-300"
                    >
                      Kerjakan
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
