import React from 'react';
import { GraduationCap, MousePointerClick, Terminal, ShieldCheck, ArrowRight, Lock } from 'lucide-react';

export default function AboutPage({ onNavigate }) {
  const pillars = [
    {
      icon: GraduationCap,
      title: 'Educational Purpose',
      desc: 'Mendukung pembelajaran Sistem Keamanan Jaringan (SKJ) pada kompetensi keahlian SMK SIJA agar konsep firewall mudah dipahami.',
      color: 'text-blue-400 bg-blue-500/15',
    },
    {
      icon: MousePointerClick,
      title: 'Interactive Learning',
      desc: 'Mengubah materi hafalan menjadi aktivitas visual interaktif melalui game tarik garis, analisis kasus drag-and-drop, dan umpan balik instan.',
      color: 'text-cyan-400 bg-cyan-500/15',
    },
    {
      icon: Terminal,
      title: 'Practical Simulation',
      desc: 'Menghadirkan lingkungan praktikum terinspirasi MikroTik Winbox dan builder topologi kabel LAN untuk memahami cara kerja Filter Rules.',
      color: 'text-emerald-400 bg-emerald-500/15',
    },
    {
      icon: ShieldCheck,
      title: 'Network Security Awareness',
      desc: 'Melatih kepekaan siswa terhadap ancaman seperti Unauthorized Access, Port Scanning, Suspicious Traffic, serta pentingnya prinsip Least Privilege.',
      color: 'text-indigo-400 bg-indigo-500/15',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-blue-500/25 bg-gradient-to-br from-[#0a1326] to-[#060c18] p-8 sm:p-10">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          About Platform
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          WHY HACK THE SHIELD?
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
          HACK THE SHIELD merupakan platform pembelajaran interaktif yang dirancang untuk membantu siswa memahami konsep Sistem Keamanan Jaringan, khususnya implementasi firewall. Melalui materi visual, studi kasus, dan simulasi Winbox, siswa dapat belajar memahami serta menerapkan konsep keamanan jaringan secara lebih menarik dan praktis.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300">
          <Lock className="h-4 w-4" />
          <span>
            Seluruh simulasi konfigurasi menggunakan jaringan virtual dan alamat IP dokumentasi yang aman untuk praktik siswa.
          </span>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-[#081020] p-6"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#081020] p-6">
        <div>
          <h3 className="font-display text-lg font-bold text-white">Siap Memulai Praktik Firewall?</h3>
          <p className="mt-1 text-sm text-slate-400">
            Mulai dari konsep jenis firewall atau langsung masuk ke MikroTik Winbox Firewall Lab.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('materi')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-cyan-400 hover:text-white"
          >
            <span>Buka Materi</span>
          </button>
          <button
            onClick={() => onNavigate('lab')}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-bold text-white hover:brightness-110"
          >
            <span>Explore Firewall Lab</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
