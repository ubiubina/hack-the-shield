import React from 'react';
import { Shield, Lock } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#040811] py-10 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Shield className="h-5 w-5 text-cyan-400" />
              <span className="font-display text-base font-bold tracking-wider text-white">
                HACK THE <span className="text-cyan-400">SHIELD</span>
              </span>
            </div>
            <p className="mt-2 text-xs font-medium tracking-wide text-cyan-400/90">
              "Understand the Threat. Build the Defense."
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Platform edukasi interaktif Sistem Keamanan Jaringan (SKJ) khusus Implementasi Firewall untuk siswa SMK jurusan SIJA.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Modul Pembelajaran
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('materi')} className="hover:text-cyan-400 transition-colors">
                  Firewall Knowledge (Tarik Garis)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('challenge')} className="hover:text-cyan-400 transition-colors">
                  Security Case Challenge (Drag & Drop)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lab')} className="hover:text-cyan-400 transition-colors">
                  MikroTik Winbox Firewall Lab
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dashboard')} className="hover:text-cyan-400 transition-colors">
                  Dashboard & Progress
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Keamanan Simulasi
            </h4>
            <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 text-xs leading-relaxed text-slate-400">
              <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-emerald-400">
                <Lock className="h-3.5 w-3.5" />
                <span>100% Simulasi Edukasi Lokal</span>
              </div>
              Seluruh fitur MikroTik Winbox, topologi jaringan, dan IP dokumentasi (RFC 5737) berjalan secara virtual di browser tanpa terhubung ke perangkat atau jaringan nyata.
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} HACK THE SHIELD — Interactive Network Security Learning Platform.</p>
          <p>Materi SKJ • Implementasi Firewall • SMK Jurusan SIJA</p>
        </div>
      </div>
    </footer>
  );
}
