import React, { useState, useRef } from 'react';
import {
  Monitor,
  Server,
  Router,
  Network,
  Globe,
  Plus,
  Cable,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Trash2,
  Sparkles,
} from 'lucide-react';

export const DEVICE_CATALOG = [
  {
    type: 'pc',
    label: 'PC / Client',
    desc: 'Workstation siswa / VMware guest',
    defaultIp: '192.168.88.',
    icon: Monitor,
    color: 'text-cyan-400 border-cyan-500/50 bg-cyan-950/40',
  },
  {
    type: 'router',
    label: 'MikroTik Router',
    desc: 'RouterOS Firewall Gateway',
    defaultIp: '192.168.88.1',
    icon: Router,
    color: 'text-blue-400 border-blue-500/60 bg-blue-950/50',
  },
  {
    type: 'switch',
    label: 'Switch',
    desc: 'Layer-2 Ethernet Switch',
    defaultIp: '192.168.88.250',
    icon: Network,
    color: 'text-indigo-400 border-indigo-500/50 bg-indigo-950/40',
  },
  {
    type: 'server',
    label: 'Server',
    desc: 'Web / Database Server',
    defaultIp: '203.0.113.10',
    icon: Server,
    color: 'text-emerald-400 border-emerald-500/50 bg-emerald-950/40',
  },
  {
    type: 'internet',
    label: 'WAN / Internet',
    desc: 'Jaringan eksternal / publik',
    defaultIp: '198.51.100.25',
    icon: Globe,
    color: 'text-rose-400 border-rose-500/50 bg-rose-950/40',
  },
];

export default function TopologyCanvas({
  devices,
  cables,
  selectedDeviceId,
  cableMode,
  cableStartId,
  packetAnim,
  onSelectDevice,
  onMoveDevice,
  onDeviceClickForCable,
  onRemoveCable,
  onDeleteDevice,
  onOpenAddMenu,
  onLoadDefaultPreset,
}) {
  const canvasRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  const handleDevicePointerDown = (e, dev) => {
    e.stopPropagation();
    if (cableMode) {
      onDeviceClickForCable(dev.id);
      return;
    }
    onSelectDevice(dev.id);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    setDraggingId(dev.id);
    dragOffset.current = {
      x: e.clientX - rect.left - dev.x,
      y: e.clientY - rect.top - dev.y,
    };
  };

  const handleCanvasPointerMove = (e) => {
    if (!draggingId) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = Math.max(52, Math.min(rect.width - 52, e.clientX - rect.left - dragOffset.current.x));
    const ny = Math.max(46, Math.min(rect.height - 46, e.clientY - rect.top - dragOffset.current.y));
    onMoveDevice(draggingId, Math.round(nx), Math.round(ny));
  };

  const handleCanvasPointerUp = () => {
    setDraggingId(null);
  };

  const handleCanvasBackgroundClick = (e) => {
    if (e.target === canvasRef.current) {
      if (devices.length === 0) {
        onOpenAddMenu();
      } else {
        onSelectDevice(null);
      }
    }
  };

  // Compute animated packet coordinates along path [fromDevice, routerOrMid, toDevice]
  const getPacketDot = () => {
    if (!packetAnim || !packetAnim.pathIds || packetAnim.pathIds.length < 2) return null;
    const pts = packetAnim.pathIds
      .map((id) => devices.find((d) => d.id === id))
      .filter(Boolean);
    if (pts.length < 2) return null;

    const totalSegs = pts.length - 1;
    const p = Math.max(0, Math.min(1, packetAnim.progress));
    const scaled = p * totalSegs;
    const segIdx = Math.min(totalSegs - 1, Math.floor(scaled));
    const t = scaled - segIdx;
    const a = pts[segIdx];
    const b = pts[segIdx + 1];

    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
    };
  };

  const packetDot = getPacketDot();

  return (
    <div
      ref={canvasRef}
      onPointerMove={handleCanvasPointerMove}
      onPointerUp={handleCanvasPointerUp}
      onClick={handleCanvasBackgroundClick}
      className="cyber-grid-fine relative h-[320px] w-full select-none overflow-hidden rounded-xl border border-slate-800 bg-[#050a14] sm:h-[340px]"
    >
      {/* Cable mode banner */}
      {cableMode && (
        <div className="pointer-events-none absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-full border border-emerald-400/50 bg-emerald-950/90 px-4 py-1 text-xs font-semibold text-emerald-300 shadow">
          <Cable className="mr-1.5 inline h-3.5 w-3.5" />
          {cableStartId
            ? 'Klik perangkat kedua untuk menyambungkan Kabel LAN'
            : 'Mode Kabel LAN aktif — Klik perangkat pertama'}
        </div>
      )}

      {/* Packet verdict toast */}
      {packetAnim && packetAnim.verdict && (
        <div
          className={`pointer-events-none absolute right-3 top-3 z-30 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold shadow-lg ${
            packetAnim.verdict === 'ACCEPT'
              ? 'border-emerald-400/60 bg-emerald-950/90 text-emerald-300'
              : packetAnim.verdict === 'DROP'
              ? 'border-rose-400/60 bg-rose-950/90 text-rose-300'
              : packetAnim.verdict === 'REJECT'
              ? 'border-amber-400/60 bg-amber-950/90 text-amber-300'
              : 'border-cyan-400/60 bg-cyan-950/90 text-cyan-300'
          }`}
        >
          {packetAnim.verdict === 'ACCEPT' ? (
            <ShieldCheck className="h-4 w-4" />
          ) : packetAnim.verdict === 'DROP' ? (
            <ShieldX className="h-4 w-4" />
          ) : (
            <ShieldAlert className="h-4 w-4" />
          )}
          <span>FIREWALL: {packetAnim.verdict}</span>
        </div>
      )}

      {/* Empty Canvas State (as requested in Penjelasan GAME no.3) */}
      {devices.length === 0 && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md rounded-2xl border border-blue-500/30 bg-[#081226]/95 p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-300">
              <Plus className="h-6 w-6" />
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-white">
              Lab Topologi Masih Kosong
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Klik tombol <strong className="text-cyan-300">( + )</strong> di pojok kiri atas navbar lab, klik area kosong ini, atau tekan tombol <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-cyan-300">+</kbd> untuk menambahkan PC, Router MikroTik, Switch, atau Server, lalu hubungkan dengan Kabel LAN.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenAddMenu();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-2 text-xs font-bold text-white hover:brightness-110"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Perangkat</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onLoadDefaultPreset();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/60"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span>Muat Topologi Praktikum</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SVG Cables Layer */}
      <svg className="absolute inset-0 h-full w-full" style={{ zIndex: 10 }}>
        {cables.map((c) => {
          const fromDev = devices.find((d) => d.id === c.from);
          const toDev = devices.find((d) => d.id === c.to);
          if (!fromDev || !toDev) return null;

          const mx = (fromDev.x + toDev.x) / 2;
          const my = (fromDev.y + toDev.y) / 2;

          // Green link indicators near each endpoint
          const dx = toDev.x - fromDev.x;
          const dy = toDev.y - fromDev.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;

          return (
            <g key={c.id} className="group cursor-pointer" onClick={() => onRemoveCable(c.id)}>
              <line
                x1={fromDev.x}
                y1={fromDev.y}
                x2={toDev.x}
                y2={toDev.y}
                stroke="transparent"
                strokeWidth="14"
              />
              <line
                x1={fromDev.x}
                y1={fromDev.y}
                x2={toDev.x}
                y2={toDev.y}
                stroke="#38bdf8"
                strokeWidth="2.4"
                strokeOpacity="0.75"
                className="group-hover:stroke-rose-400 transition-colors"
              />
              {/* Link-up green LEDs (Packet Tracer style) */}
              <circle cx={fromDev.x + ux * 36} cy={fromDev.y + uy * 36} r="3.5" fill="#10b981" />
              <circle cx={toDev.x - ux * 36} cy={toDev.y - uy * 36} r="3.5" fill="#10b981" />
              <g transform={`translate(${mx}, ${my})`}>
                <rect
                  x="-26"
                  y="-9"
                  width="52"
                  height="16"
                  rx="4"
                  fill="#071022"
                  stroke="#1e293b"
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="2"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  LAN UTP
                </text>
              </g>
            </g>
          );
        })}

        {/* Animated Packet Dot */}
        {packetDot && (
          <g transform={`translate(${packetDot.x}, ${packetDot.y})`}>
            <circle
              r="11"
              fill={
                packetAnim.verdict === 'DROP' || packetAnim.verdict === 'REJECT'
                  ? '#f43f5e'
                  : '#10b981'
              }
              opacity="0.3"
            />
            <circle
              r="6"
              fill={
                packetAnim.verdict === 'DROP' || packetAnim.verdict === 'REJECT'
                  ? '#fb7185'
                  : '#34d399'
              }
              stroke="#ffffff"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>

      {/* Devices Layer */}
      {devices.map((dev) => {
        const meta = DEVICE_CATALOG.find((d) => d.type === dev.type) || DEVICE_CATALOG[0];
        const Icon = meta.icon;
        const isSelected = selectedDeviceId === dev.id;
        const isCableStart = cableStartId === dev.id;

        return (
          <div
            key={dev.id}
            onPointerDown={(e) => handleDevicePointerDown(e, dev)}
            style={{
              left: `${dev.x}px`,
              top: `${dev.y}px`,
              transform: 'translate(-50%, -50%)',
              zIndex: isSelected ? 25 : 20,
            }}
            className={`group absolute flex w-28 cursor-move flex-col items-center rounded-xl border p-2 transition-shadow ${
              meta.color
            } ${
              isCableStart
                ? 'ring-2 ring-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.35)]'
                : isSelected
                ? 'ring-2 ring-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.25)]'
                : 'hover:ring-1 hover:ring-slate-500'
            }`}
          >
            {isSelected && !cableMode && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteDevice(dev.id);
                }}
                title="Hapus perangkat"
                className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-rose-400/60 bg-rose-950 text-rose-300 hover:bg-rose-600 hover:text-white"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            )}

            <div className="flex items-center gap-1">
              <Icon className="h-5 w-5" />
              {dev.type === 'router' && (
                <span className="rounded bg-cyan-500/20 px-1 font-mono text-[8px] font-bold text-cyan-300">
                  FW
                </span>
              )}
            </div>
            <div className="mt-1 max-w-full truncate text-[11px] font-bold text-white">
              {dev.name}
            </div>
            <div className="font-mono text-[9.5px] text-slate-300">{dev.ip}</div>
          </div>
        );
      })}
    </div>
  );
}
