import React from 'react';
import { ShieldCheck, Server, Laptop, AlertTriangle, Lock } from 'lucide-react';

export default function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-lg select-none">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/20 via-cyan-500/10 to-emerald-500/10 blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-[#081020]/90 p-5 shadow-2xl">
        <div className="cyber-grid-fine pointer-events-none absolute inset-0 opacity-70" />

        {/* Top simulated telemetry bar */}
        <div className="relative mb-4 flex items-center justify-between border-b border-slate-800/90 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs text-cyan-300">FIREWALL SHIELD: ACTIVE</span>
          </div>
          <span className="rounded bg-blue-500/15 px-2 py-0.5 font-mono text-[11px] text-blue-300 border border-blue-500/30">
            MikroTik Packet Filter
          </span>
        </div>

        {/* SVG Topology + Shield Barrier */}
        <div className="relative">
          <svg
            viewBox="0 0 460 270"
            className="h-auto w-full"
            role="img"
            aria-label="Ilustrasi firewall melindungi jaringan komputer internal dari ancaman siber"
          >
            <defs>
              <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="barrierGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Connection lines: Threats -> Firewall Barrier */}
            <path
              d="M 75 72 L 195 120"
              stroke="#f43f5e"
              strokeWidth="2"
              strokeDasharray="5 5"
              className="animate-packet-dash"
              fill="none"
            />
            <path
              d="M 75 198 L 195 148"
              stroke="#22d3ee"
              strokeWidth="2"
              strokeDasharray="6 6"
              className="animate-packet-dash"
              fill="none"
            />

            {/* Connection lines: Firewall -> Protected Nodes */}
            <path
              d="M 265 135 L 365 75"
              stroke="#10b981"
              strokeWidth="2.2"
              fill="none"
            />
            <path
              d="M 265 135 L 365 135"
              stroke="#3b82f6"
              strokeWidth="2.2"
              fill="none"
            />
            <path
              d="M 265 135 L 365 198"
              stroke="#10b981"
              strokeWidth="2.2"
              fill="none"
            />

            {/* Firewall Vertical Barrier */}
            <line
              x1="230"
              y1="22"
              x2="230"
              y2="248"
              stroke="url(#barrierGrad)"
              strokeWidth="3"
              strokeDasharray="4 4"
            />

            {/* Blocked Threat Marker */}
            <g transform="translate(152, 92)">
              <rect x="-24" y="-12" width="48" height="20" rx="5" fill="#450a0a" stroke="#f43f5e" strokeWidth="1" />
              <text x="0" y="2" textAnchor="middle" fill="#fda4af" fontSize="9" fontFamily="monospace" fontWeight="bold">
                DROP
              </text>
            </g>

            {/* Allowed Marker */}
            <g transform="translate(152, 174)">
              <rect x="-28" y="-12" width="56" height="20" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
              <text x="0" y="2" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontFamily="monospace" fontWeight="bold">
                ACCEPT
              </text>
            </g>

            {/* Left Node 1: Threat Source */}
            <g transform="translate(22, 42)">
              <rect width="92" height="54" rx="10" fill="#170c18" stroke="#f43f5e" strokeOpacity="0.65" />
              <text x="46" y="24" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">
                Port Scan
              </text>
              <text x="46" y="40" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                198.51.100.25
              </text>
            </g>

            {/* Left Node 2: Trusted Traffic */}
            <g transform="translate(22, 170)">
              <rect width="92" height="54" rx="10" fill="#0b172c" stroke="#22d3ee" strokeOpacity="0.6" />
              <text x="46" y="24" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">
                HTTPS Client
              </text>
              <text x="46" y="40" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                TCP :443
              </text>
            </g>

            {/* Center Digital Shield */}
            <g transform="translate(230, 135)">
              <g className="animate-float-subtle">
                <path
                  d="M 0 -52 L 42 -34 L 42 4 C 42 30 22 48 0 58 C -22 48 -42 30 -42 4 L -42 -34 Z"
                  fill="url(#shieldGrad)"
                  stroke="#22d3ee"
                  strokeWidth="2"
                />
                <circle cx="0" cy="-2" r="16" fill="#081226" stroke="#3b82f6" strokeWidth="1.5" />
                <path
                  d="M -7 -1 L -2 5 L 8 -7"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x="0" y="34" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                  FIREWALL
                </text>
              </g>
            </g>

            {/* Right Nodes: Protected Internal Network */}
            <g transform="translate(345, 45)">
              <rect width="100" height="46" rx="9" fill="#0a162b" stroke="#10b981" strokeOpacity="0.6" />
              <text x="50" y="20" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">
                Web Server
              </text>
              <text x="50" y="35" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                203.0.113.10
              </text>
            </g>

            <g transform="translate(345, 112)">
              <rect width="100" height="46" rx="9" fill="#0a162b" stroke="#3b82f6" strokeOpacity="0.6" />
              <text x="50" y="20" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="700">
                LAN SIJA
              </text>
              <text x="50" y="35" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                192.168.88.0/24
              </text>
            </g>

            <g transform="translate(345, 178)">
              <rect width="100" height="46" rx="9" fill="#0a162b" stroke="#10b981" strokeOpacity="0.6" />
              <text x="50" y="20" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">
                DB Server
              </text>
              <text x="50" y="35" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                192.0.2.20
              </text>
            </g>
          </svg>
        </div>

        {/* Bottom mini status bar */}
        <div className="relative mt-3 grid grid-cols-3 gap-2 border-t border-slate-800/90 pt-3 text-center">
          <div className="rounded-lg bg-slate-900/70 px-2 py-1.5">
            <div className="flex items-center justify-center gap-1 text-[11px] text-rose-400">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Blocked</span>
            </div>
            <div className="font-mono text-xs font-semibold text-white">Port 8291 / 23</div>
          </div>
          <div className="rounded-lg bg-slate-900/70 px-2 py-1.5">
            <div className="flex items-center justify-center gap-1 text-[11px] text-cyan-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Inspected</span>
            </div>
            <div className="font-mono text-xs font-semibold text-white">Stateful Track</div>
          </div>
          <div className="rounded-lg bg-slate-900/70 px-2 py-1.5">
            <div className="flex items-center justify-center gap-1 text-[11px] text-emerald-400">
              <Lock className="h-3.5 w-3.5" />
              <span>Protected</span>
            </div>
            <div className="font-mono text-xs font-semibold text-white">Internal LAN</div>
          </div>
        </div>
      </div>
    </div>
  );
}
