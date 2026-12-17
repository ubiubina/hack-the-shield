import React, { useState } from 'react';
import { Shield, Menu, X, Award, Terminal } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'materi', label: 'Materi' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'lab', label: 'Firewall Lab' },
  { id: 'about', label: 'About' },
];

export default function Navbar({ currentPage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { stats } = useProgress();

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-blue-500/20 bg-[#050a14]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => handleNav('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-blue-600/30 to-cyan-500/20 shadow-[0_0_20px_rgba(34,211,238,0.18)] transition-transform group-hover:scale-105">
            <Shield className="h-5 w-5 text-cyan-400" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#050a14]" />
          </div>
          <div>
            <div className="font-display text-base font-bold tracking-wider text-white sm:text-lg">
              HACK THE <span className="text-cyan-400">SHIELD</span>
            </div>
            <div className="hidden text-[10px] font-medium tracking-widest text-slate-400 uppercase sm:block">
              SKJ • SMK SIJA Firewall Lab
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
                  active
                    ? 'bg-blue-600/20 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.35)]'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                {item.id === 'lab' && (
                  <Terminal className="mr-1.5 inline-block h-3.5 w-3.5 text-cyan-400" />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Progress / Dashboard Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleNav('dashboard')}
            className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
              currentPage === 'dashboard'
                ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300'
            }`}
            title="Lihat Dashboard Progres & Achievement"
          >
            <Award className="h-4 w-4 text-emerald-400" />
            <span className="hidden sm:inline">Progress</span>
            <span className="rounded-md bg-emerald-500/20 px-1.5 py-0.5 font-mono text-xs text-emerald-300">
              {stats.overallProgress}%
            </span>
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-slate-300 hover:text-white md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#070d1a] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    active
                      ? 'bg-blue-600/20 text-cyan-300'
                      : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-2 w-2 rounded-full bg-cyan-400" />}
                </button>
              );
            })}
            <button
              onClick={() => handleNav('dashboard')}
              className={`mt-1 flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                currentPage === 'dashboard'
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'text-slate-300 hover:bg-slate-800/60'
              }`}
            >
              <span>Dashboard & Achievements</span>
              <span className="font-mono text-xs text-emerald-400">{stats.overallProgress}%</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
