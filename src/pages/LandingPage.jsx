import React from 'react';
import {
  Shield,
  ArrowRight,
  Terminal,
  BookOpen,
  ShieldAlert,
  Cpu,
  CheckCircle2,
  Network,
  Layers,
  Activity,
  Award,
  Compass,
  Sparkles,
} from 'lucide-react';
import HeroIllustration from '../components/HeroIllustration';
import { useProgress } from '../context/ProgressContext';

export default function LandingPage({ onNavigate }) {
  const { stats } = useProgress();

  const overviewCards = [
    {
      id: 'materi',
      icon: BookOpen,
      badge: 'Fitur 01 • Visual + Tarik Garis',
      title: 'Firewall Knowledge',
      desc: 'Mengenal jenis dan konsep firewall mulai dari Packet Filtering hingga NGFW melalui kartu materi dan game tarik garis.',
      accent: 'from-blue-600/20 to-cyan-500/10 border-blue-500/30 hover:border-cyan-400/60',
      iconColor: 'text-cyan-400',
      cta: 'Buka Materi',
    },
    {
      id: 'challenge',
      icon: ShieldAlert,
      badge: 'Fitur 02 • Drag & Drop Kasus',
      title: 'Security Challenge',
      desc: 'Menguji pemahaman melalui studi kasus ancaman jaringan nyata di tiga tingkat kesulitan: Beginner, Intermediate, dan Advanced.',
      accent: 'from-cyan-600/20 to-emerald-500/10 border-cyan-500/30 hover:border-emerald-400/60',
      iconColor: 'text-emerald-400',
      cta: 'Mulai Challenge',
    },
    {
      id: 'lab',
      icon: Terminal,
      badge: 'Fitur 03 • Simulasi Utama',
      title: 'Winbox Simulation',
      desc: 'Belajar implementasi firewall melalui simulasi konfigurasi ala MikroTik Winbox, topologi kabel LAN, dan uji alur paket.',
      accent: 'from-indigo-600/20 to-blue-500/10 border-indigo-500/30 hover:border-blue-400/60',
      iconColor: 'text-blue-400',
      cta: 'Masuk Firewall Lab',
    },
  ];

  const whyItems = [
    {
      icon: Shield,
      title: 'Garda Terdepan Jaringan',
      text: 'Firewall menyaring setiap paket masuk dan keluar untuk mencegah akses ilegal sebelum mencapai server atau komputer klien.',
    },
    {
      icon: Activity,
      title: 'Kompetensi Inti SMK SIJA',
      text: 'Materi Sistem Keamanan Jaringan (SKJ) menuntut kemampuan analisis ancaman sekaligus praktik konfigurasi router secara tepat.',
    },
    {
      icon: Layers,
      title: 'Dari Konsep ke Praktik Nyata',
      text: 'Memahami perbedaan chain Input, Forward, dan Output serta action Accept, Drop, Reject, dan Log adalah fondasi admin jaringan.',
    },
  ];

  const journeySteps = [
    {
      step: '01',
      title: 'Pahami Konsep Firewall',
      desc: 'Pelajari 6 jenis firewall dan uji ingatan lewat game tarik garis Connect The Firewall.',
      action: () => onNavigate('materi'),
    },
    {
      step: '02',
      title: 'Analisis Studi Kasus',
      desc: 'Selesaikan skenario Unauthorized Access, Port Scan, hingga serangan kombinasi di 3 level.',
      action: () => onNavigate('challenge'),
    },
    {
      step: '03',
      title: 'Bangun Topologi & Rules',
      desc: 'Tambahkan PC, Router, Switch dengan kabel LAN di Winbox Lab, atur IP, dan buat Filter Rules.',
      action: () => onNavigate('lab'),
    },
    {
      step: '04',
      title: 'Selesaikan Misi & Raih Badge',
      desc: 'Evaluasi konfigurasi di Mission 01–04 dan pantau progres hingga meraih gelar Firewall Master.',
      action: () => onNavigate('dashboard'),
    },
  ];

  const features = [
    {
      icon: Network,
      title: 'Builder Topologi Kabel LAN',
      desc: 'Tambahkan perangkat jaringan (PC, Server, Router, Switch) lalu hubungkan dengan kabel LAN virtual seperti lab praktikum.',
    },
    {
      icon: Cpu,
      title: 'Antarmuka MikroTik Winbox',
      desc: 'Navigasi menu Quick Set, Interfaces, IP, Firewall (Filter Rules, NAT, Mangle, Address Lists, Connections), Tools, dan Log.',
    },
    {
      icon: Sparkles,
      title: 'Animasi Aliran Paket Real-time',
      desc: 'Lihat paket bergerak melewati router dan langsung mengetahui apakah statusnya ACCEPT, DROP, REJECT, atau LOG.',
    },
    {
      icon: Award,
      title: 'Skor Otomatis & Achievement',
      desc: 'Setiap aktivitas tersimpan otomatis ke Dashboard belajar untuk memantau pencapaian siswa secara mandiri.',
    },
  ];

  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="cyber-grid relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-950/20 via-transparent to-[#050a14]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-cyan-300">
              <Compass className="h-3.5 w-3.5" />
              <span>Understand the Threat. Build the Defense.</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              MASTER THE FIREWALL,{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                PROTECT THE NETWORK.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Pelajari bagaimana firewall bekerja, kenali berbagai ancaman jaringan, dan bangun sistem keamanan jaringan melalui pengalaman belajar interaktif.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('materi')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(37,99,235,0.35)] transition-all hover:brightness-110 active:scale-[0.98]"
              >
                <span>Start Learning</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => onNavigate('lab')}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-900/80 px-6 py-3.5 text-sm font-bold text-cyan-300 transition-all hover:border-cyan-300 hover:bg-cyan-500/10 active:scale-[0.98]"
              >
                <Terminal className="h-4 w-4" />
                <span>Explore Firewall Lab</span>
              </button>
            </div>

            {/* Quick Progress Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-800/80 pt-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>
                  Materi: <strong className="text-slate-200">{stats.materialsDone}/{stats.totalMaterials}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                <span>
                  Kasus Selesai: <strong className="text-slate-200">{stats.casesSolved}/{stats.totalCases}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-400" />
                <span>
                  Misi Winbox: <strong className="text-slate-200">{stats.missionsDone}/{stats.totalMissions}</strong>
                </span>
              </div>
            </div>
          </div>

          <div>
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* LEARNING OVERVIEW (3 MAIN CARDS) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Learning Modules
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Tiga Pilar Pembelajaran Interaktif
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Dirancang khusus untuk siswa SMK SIJA agar memahami teori, analisis masalah, hingga simulasi konfigurasi firewall ala MikroTik Winbox.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {overviewCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={`group flex flex-col justify-between rounded-2xl border bg-gradient-to-br p-6 transition-all duration-200 hover:-translate-y-1 ${card.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#070d1a]">
                      <Icon className={`h-5 w-5 ${card.iconColor}`} />
                    </div>
                    <span className="rounded-full border border-slate-700/80 bg-[#070d1a]/80 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{card.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{card.desc}</p>
                </div>

                <button
                  onClick={() => onNavigate(card.id)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors group-hover:text-white"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* WHY LEARN FIREWALL */}
      <section className="border-y border-slate-800/80 bg-[#070d1a]/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Why Learn Firewall?
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Mengapa Memahami Firewall Itu Penting?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Setiap jaringan modern—dari lab sekolah hingga data center—bergantung pada kebijakan firewall yang akurat. Kesalahan satu rule dapat membuka celah serangan atau memutus akses pengguna.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
              {whyItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-800 bg-[#091224] p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
            Learning Journey
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Alur Belajar Terstruktur
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {journeySteps.map((item) => (
            <button
              key={item.step}
              onClick={item.action}
              className="group rounded-2xl border border-slate-800 bg-[#081020] p-5 text-left transition-all hover:border-cyan-500/50 hover:bg-[#0b162c]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan-400">STEP {item.step}</span>
                <ArrowRight className="h-4 w-4 text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-cyan-400" />
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* WEBSITE FEATURES */}
      <section className="border-t border-slate-800/80 bg-[#070d1a]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Website Features
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Dirancang untuk Praktik Aktif
              </h2>
            </div>
            <button
              onClick={() => onNavigate('lab')}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-blue-500/40 bg-blue-600/15 px-4 py-2.5 text-xs font-semibold text-blue-300 hover:bg-blue-600/25"
            >
              <span>Coba Winbox Lab Sekarang</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-800 bg-[#081020] p-5"
                >
                  <Icon className="h-5 w-5 text-cyan-400" />
                  <h3 className="mt-3 font-display text-base font-bold text-white">{feat.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
