import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Cable,
  Trash2,
  Play,
  ChevronRight,
  ChevronDown,
  Shield,
  Network,
  Globe,
  Server,
  Settings,
  Wrench,
  FileText,
  Zap,
  CheckCircle2,
  XCircle,
  Sparkles,
  Lock,
  ArrowLeft,
  ArrowRight,
  Target,
  Activity,
} from 'lucide-react';
import { WINBOX_MISSIONS } from '../data/firewallData';
import { useProgress } from '../context/ProgressContext';
import TopologyCanvas, { DEVICE_CATALOG } from '../components/winbox/TopologyCanvas';
import WinboxPanels from '../components/winbox/WinboxPanels';
import RuleModal from '../components/winbox/RuleModal';

// Match IP or simple /24 CIDR prefix
function ipMatches(rulePattern, targetIp) {
  if (!rulePattern || rulePattern === 'any') return true;
  const p = rulePattern.trim();
  if (p === targetIp) return true;
  if (p.endsWith('/24')) {
    const prefix = p.slice(0, p.lastIndexOf('.') + 1);
    return targetIp.startsWith(prefix);
  }
  if (p.endsWith('/16')) {
    const parts = p.split('.');
    return targetIp.startsWith(`${parts[0]}.${parts[1]}.`);
  }
  return targetIp.includes(p);
}

// Match port (e.g. "80" or "80,443")
function portMatches(rulePort, targetPort) {
  if (!rulePort || rulePort === 'any') return true;
  const list = rulePort.split(',').map((s) => s.trim());
  return list.includes(String(targetPort).trim());
}

// Shortest path BFS across LAN cables
function findPath(devices, cables, srcId, dstId) {
  if (!srcId || !dstId || srcId === dstId) return null;
  const adj = {};
  devices.forEach((d) => {
    adj[d.id] = [];
  });
  cables.forEach((c) => {
    if (adj[c.from] && adj[c.to]) {
      adj[c.from].push(c.to);
      adj[c.to].push(c.from);
    }
  });

  const queue = [[srcId]];
  const visited = new Set([srcId]);
  while (queue.length > 0) {
    const path = queue.shift();
    const curr = path[path.length - 1];
    if (curr === dstId) return path;
    for (const nxt of adj[curr] || []) {
      if (!visited.has(nxt)) {
        visited.add(nxt);
        queue.push([...path, nxt]);
      }
    }
  }
  return null;
}

export default function WinboxLabPage({ onNavigate }) {
  const { progress, markMissionComplete } = useProgress();

  // Winbox Navigation State
  const [activeMenu, setActiveMenu] = useState('ip-firewall');
  const [ipExpanded, setIpExpanded] = useState(true);
  const [firewallTab, setFirewallTab] = useState('filter');

  // Topology State — starts EMPTY per user specification ("halaman kosong")
  const [devices, setDevices] = useState([]);
  const [cables, setCables] = useState([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState(null);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [cableMode, setCableMode] = useState(false);
  const [cableStartId, setCableStartId] = useState(null);

  // Winbox Rules & State
  const [rules, setRules] = useState([]);
  const [selectedRuleId, setSelectedRuleId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [natRules, setNatRules] = useState([
    { id: 'nat-1', action: 'masquerade', chain: 'srcnat', srcAddress: '192.168.88.0/24', outInterface: 'ether1-wan', disabled: false },
  ]);
  const [addressLists, setAddressLists] = useState([
    { id: 'al-1', list: 'suspicious-ips', address: '198.51.100.25' },
  ]);
  const [connections, setConnections] = useState([]);
  const [logs, setLogs] = useState([]);

  // Packet Simulation Bar
  const [simSrcId, setSimSrcId] = useState('');
  const [simDstId, setSimDstId] = useState('');
  const [simProto, setSimProto] = useState('tcp');
  const [simPort, setSimPort] = useState('80');
  const [packetAnim, setPacketAnim] = useState(null);
  const [simFeedback, setSimFeedback] = useState(null);
  const animTimerRef = useRef(null);

  // Missions State (Section 6)
  const [activeMissionIdx, setActiveMissionIdx] = useState(0);
  const [missionResult, setMissionResult] = useState(null);
  const activeMission = WINBOX_MISSIONS[activeMissionIdx];

  // Keyboard shortcut (+) or (a) to open Add Device menu
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === '+' || e.key === '=' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setShowAddMenu((v) => !v);
      } else if (e.key === 'Escape') {
        setShowAddMenu(false);
        setCableMode(false);
        setCableStartId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Keep simulation src/dst selectors valid
  useEffect(() => {
    if (devices.length >= 2) {
      if (!devices.some((d) => d.id === simSrcId)) setSimSrcId(devices[0].id);
      if (!devices.some((d) => d.id === simDstId)) setSimDstId(devices[devices.length - 1].id);
    } else {
      setSimSrcId('');
      setSimDstId('');
    }
  }, [devices, simSrcId, simDstId]);

  const appendLog = (verdict, message) => {
    const now = new Date().toLocaleTimeString('id-ID', { hour12: false });
    setLogs((prev) => [{ id: `${Date.now()}-${Math.random()}`, time: now, verdict, message }, ...prev].slice(0, 40));
  };

  // Add Device onto Topology Canvas
  const handleAddDevice = (type) => {
    const count = devices.filter((d) => d.type === type).length + 1;
    const baseNames = {
      pc: `PC-Siswa-0${count}`,
      router: `MikroTik-SKJ-${count}`,
      switch: `Switch-Lab-${count}`,
      server: `Server-0${count}`,
      internet: `WAN-Cloud-${count}`,
    };
    const defaultIps = {
      pc: `192.168.88.${10 + count}`,
      router: '192.168.88.1',
      switch: `192.168.88.${240 + count}`,
      server: `203.0.113.${10 + count - 1}`,
      internet: `198.51.100.${24 + count}`,
    };

    const offsetX = 115 + ((devices.length * 195) % 440);
    const offsetY = 95 + (Math.floor((devices.length * 195) / 440) * 120) % 180;

    const newDev = {
      id: `${type}-${Date.now()}`,
      type,
      name: baseNames[type],
      ip: defaultIps[type],
      subnet: '255.255.255.0',
      gateway: '192.168.88.1',
      x: Math.min(590, offsetX),
      y: Math.min(255, offsetY),
    };
    setDevices((prev) => [...prev, newDev]);
    setSelectedDeviceId(newDev.id);
    setShowAddMenu(false);
    appendLog('LOG', `Perangkat ${newDev.name} (${newDev.ip}) ditambahkan ke lab.`);
  };

  const handleLoadPreset = (preset) => {
    const chosen = preset || WINBOX_MISSIONS[0].presetTopology;
    setDevices(chosen.devices.map((d) => ({ ...d })));
    setCables(chosen.cables.map((c) => ({ ...c })));
    if (chosen.testPacket) {
      setSimSrcId(chosen.testPacket.srcId);
      setSimDstId(chosen.testPacket.dstId);
      setSimProto(chosen.testPacket.protocol);
      setSimPort(chosen.testPacket.dstPort || '');
    }
    setCableMode(false);
    setCableStartId(null);
    appendLog('LOG', 'Topologi praktikum dimuat ke workspace.');
  };

  const handleClearLab = () => {
    setDevices([]);
    setCables([]);
    setSelectedDeviceId(null);
    setCableMode(false);
    setCableStartId(null);
    setPacketAnim(null);
    setSimFeedback(null);
  };

  const handleDeviceClickForCable = (devId) => {
    if (!cableStartId) {
      setCableStartId(devId);
      return;
    }
    if (cableStartId === devId) {
      setCableStartId(null);
      return;
    }
    const exists = cables.some(
      (c) => (c.from === cableStartId && c.to === devId) || (c.from === devId && c.to === cableStartId)
    );
    if (!exists) {
      setCables((prev) => [
        ...prev,
        { id: `cable-${Date.now()}`, from: cableStartId, to: devId },
      ]);
      const d1 = devices.find((d) => d.id === cableStartId);
      const d2 = devices.find((d) => d.id === devId);
      appendLog('LOG', `Kabel LAN tersambung: ${d1?.name} <-> ${d2?.name}`);
    }
    setCableStartId(null);
    setCableMode(false);
  };

  // Evaluate Firewall Rules for a simulated packet
  const evaluatePacket = (srcDev, dstDev, proto, port) => {
    const path = findPath(devices, cables, srcDev.id, dstDev.id);
    if (!path) {
      return {
        ok: false,
        verdict: 'NO_LINK',
        path: null,
        message: `Tidak ada koneksi Kabel LAN dari ${srcDev.name} ke ${dstDev.name}. Hubungkan kabel terlebih dahulu!`,
      };
    }

    // Determine chain: if dst is router -> input; if src is router -> output; else -> forward
    const chain =
      dstDev.type === 'router' ? 'input' : srcDev.type === 'router' ? 'output' : 'forward';

    const routerIdx = path.findIndex((id) => devices.find((d) => d.id === id)?.type === 'router');
    const activeRules = rules.filter((r) => !r.disabled);

    let loggedRule = null;
    let matchedFinalRule = null;

    for (const r of activeRules) {
      if (r.chain !== chain) continue;
      if (r.protocol !== 'any' && r.protocol !== proto) continue;
      if (!ipMatches(r.srcAddress, srcDev.ip)) continue;
      if (!ipMatches(r.dstAddress, dstDev.ip)) continue;
      if (proto !== 'icmp' && !portMatches(r.dstPort, port)) continue;

      // Increment rule counter
      setRules((prev) =>
        prev.map((item) => (item.id === r.id ? { ...item, packets: (item.packets || 0) + 1 } : item))
      );

      if (r.action === 'log') {
        loggedRule = r;
        appendLog(
          'LOG',
          `[firewall,info] ${chain}: ${srcDev.ip} -> ${dstDev.ip} proto=${proto.toUpperCase()}${
            port ? `:${port}` : ''
          } (${r.comment || 'matched log rule'})`
        );
        continue; // MikroTik log action logs and passes to next rule
      }

      matchedFinalRule = r;
      break;
    }

    const verdict = matchedFinalRule ? matchedFinalRule.action.toUpperCase() : 'ACCEPT';

    // Stop packet animation at router if dropped/rejected
    const animPath =
      (verdict === 'DROP' || verdict === 'REJECT') && routerIdx > 0
        ? path.slice(0, routerIdx + 1)
        : path;

    return {
      ok: true,
      verdict,
      chain,
      path: animPath,
      matchedRule: matchedFinalRule,
      loggedRule,
      message:
        verdict === 'ACCEPT'
          ? `Paket ${proto.toUpperCase()}${port ? `:${port}` : ''} dari ${srcDev.ip} ke ${dstDev.ip} (chain=${chain}) DIIZINKAN (ACCEPT).`
          : `Paket ${proto.toUpperCase()}${port ? `:${port}` : ''} dari ${srcDev.ip} ke ${dstDev.ip} (chain=${chain}) DIHENTIKAN oleh rule ${verdict}.`,
    };
  };

  const handleRunSimulation = () => {
    const srcDev = devices.find((d) => d.id === simSrcId);
    const dstDev = devices.find((d) => d.id === simDstId);
    if (!srcDev || !dstDev || srcDev.id === dstDev.id) return;

    const result = evaluatePacket(srcDev, dstDev, simProto, simPort);
    setSimFeedback(result);

    if (!result.ok) {
      appendLog('DROP', result.message);
      return;
    }

    appendLog(
      result.verdict,
      `chain=${result.chain} ${srcDev.ip} -> ${dstDev.ip} (${simProto.toUpperCase()}${
        simPort ? `:${simPort}` : ''
      }) => ${result.verdict}`
    );

    if (result.verdict === 'ACCEPT') {
      setConnections((prev) => [
        {
          id: `${Date.now()}`,
          protocol: `${simProto.toUpperCase()}${simPort ? `:${simPort}` : ''}`,
          src: srcDev.ip,
          dst: dstDev.ip,
          state: 'established',
        },
        ...prev,
      ].slice(0, 12));
    }

    // Animate packet along path
    if (animTimerRef.current) clearInterval(animTimerRef.current);
    let step = 0;
    setPacketAnim({ pathIds: result.path, progress: 0, verdict: result.verdict });
    animTimerRef.current = setInterval(() => {
      step += 0.05;
      if (step >= 1) {
        clearInterval(animTimerRef.current);
        setPacketAnim({ pathIds: result.path, progress: 1, verdict: result.verdict });
      } else {
        setPacketAnim({ pathIds: result.path, progress: step, verdict: result.verdict });
      }
    }, 35);
  };

  const handleRunPingTool = (srcId, dstId) => {
    const srcDev = devices.find((d) => d.id === srcId);
    const dstDev = devices.find((d) => d.id === dstId);
    if (!srcDev || !dstDev) return [];
    const res = evaluatePacket(srcDev, dstDev, 'icmp', '');
    appendLog(res.verdict === 'NO_LINK' ? 'DROP' : res.verdict, `PING ${srcDev.ip} -> ${dstDev.ip}: ${res.verdict}`);
    if (!res.ok) {
      return [`PING ${dstDev.ip} from ${srcDev.ip}: no route / cable disconnected`];
    }
    if (res.verdict === 'ACCEPT') {
      return [
        `SEQ  HOST            SIZE TTL TIME  STATUS`,
        `0    ${dstDev.ip.padEnd(15)} 56   64  1ms   echo reply`,
        `1    ${dstDev.ip.padEnd(15)} 56   64  1ms   echo reply`,
        `sent=2 received=2 packet-loss=0%`,
      ];
    }
    return [
      `SEQ  HOST            SIZE TTL TIME  STATUS`,
      `0    ${dstDev.ip.padEnd(15)}               timeout (${res.verdict} by firewall)`,
      `1    ${dstDev.ip.padEnd(15)}               timeout (${res.verdict} by firewall)`,
      `sent=2 received=0 packet-loss=100%`,
    ];
  };

  // Rule CRUD Handlers
  const handleSaveRule = (ruleData) => {
    if (editingRule) {
      setRules((prev) => prev.map((r) => (r.id === editingRule.id ? { ...r, ...ruleData } : r)));
      appendLog('LOG', `Rule diubah: chain=${ruleData.chain} action=${ruleData.action}`);
    } else {
      const newRule = {
        ...ruleData,
        id: `rule-${Date.now()}`,
        disabled: false,
        packets: 0,
      };
      setRules((prev) => [...prev, newRule]);
      setSelectedRuleId(newRule.id);
      appendLog('LOG', `Rule baru ditambahkan: chain=${ruleData.chain} action=${ruleData.action}`);
    }
    setModalOpen(false);
    setEditingRule(null);
  };

  const handleRemoveRule = (id) => {
    setRules((prev) => prev.filter((r) => r.id !== id));
    if (selectedRuleId === id) setSelectedRuleId(null);
  };

  const handleToggleRule = (id, disabled) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, disabled } : r)));
  };

  const handleMoveRule = (id, delta) => {
    setRules((prev) => {
      const idx = prev.findIndex((r) => r.id === id);
      const target = idx + delta;
      if (idx < 0 || target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const handleCheckMission = () => {
    const evaluation = activeMission.evaluate(rules);
    setMissionResult(evaluation);
    if (evaluation.passed) {
      markMissionComplete(activeMission.id);
    }
  };

  const sidebarItems = [
    { id: 'quickset', label: 'Quick Set', icon: Zap },
    { id: 'interfaces', label: 'Interfaces', icon: Network },
    {
      id: 'ip',
      label: 'IP',
      icon: Globe,
      children: [
        { id: 'ip-addresses', label: 'Addresses' },
        { id: 'ip-dhcp-client', label: 'DHCP Client' },
        { id: 'ip-dhcp-server', label: 'DHCP Server' },
        { id: 'ip-dns', label: 'DNS' },
        { id: 'ip-firewall', label: 'Firewall' },
        { id: 'ip-routes', label: 'Routes' },
      ],
    },
    { id: 'firewall', label: 'Firewall', icon: Shield },
    { id: 'routing', label: 'Routing', icon: Server },
    { id: 'system', label: 'System', icon: Settings },
    { id: 'tools', label: 'Tools', icon: Wrench },
    { id: 'log', label: 'Log', icon: FileText },
  ];

  return (
    <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Fitur 03 • Simulasi Utama
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            MIKROTIK FIREWALL LAB
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Pelajari implementasi firewall melalui simulasi konfigurasi yang terinspirasi dari MikroTik Winbox.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-300">
          <Lock className="h-4 w-4 shrink-0" />
          <span>Simulasi edukasi lokal & aman (IP virtual RFC 5737)</span>
        </div>
      </div>

      {/* SECTION 6: FIREWALL LAB PRACTICE MISSIONS BAR */}
      <div className="mt-6 rounded-2xl border border-blue-500/30 bg-[#081020] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-cyan-400" />
            <h2 className="font-display text-base font-bold text-white">
              Latihan Konfigurasi (Firewall Lab Practice)
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {WINBOX_MISSIONS.map((m, idx) => {
              const done = progress.completedMissions.includes(m.id);
              const active = idx === activeMissionIdx;
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    setActiveMissionIdx(idx);
                    setMissionResult(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300'
                      : done
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                  <span>{m.code}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Mission Detail */}
        <div className="mt-4 grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center gap-2">
              <span className="rounded bg-blue-600/20 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-300">
                {activeMission.code}
              </span>
              <h3 className="font-display text-lg font-bold text-white">{activeMission.title}</h3>
            </div>
            <p className="text-xs text-cyan-300">
              <strong>Tujuan:</strong> {activeMission.goal}
            </p>
            <p className="text-xs leading-relaxed text-slate-300">
              <strong>Masalah:</strong> {activeMission.problem}
            </p>
            <div className="rounded-xl border border-slate-800 bg-[#050a14] p-3 text-xs text-slate-200">
              <strong className="text-emerald-400">Target Konfigurasi:</strong> {activeMission.configGoal}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#060c18] p-4 lg:col-span-5">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Petunjuk Langkah demi Langkah
              </div>
              <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-slate-300">
                {activeMission.steps.map((st, i) => (
                  <li key={i}>{st}</li>
                ))}
              </ol>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => handleLoadPreset(activeMission.presetTopology)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/60"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span>Muat Topologi Misi</span>
              </button>
              <button
                onClick={handleCheckMission}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:brightness-110"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Check Configuration</span>
              </button>
            </div>
          </div>
        </div>

        {missionResult && (
          <div
            className={`mt-4 rounded-xl border p-4 text-xs ${
              missionResult.passed
                ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              {missionResult.passed ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <XCircle className="h-4 w-4 text-rose-400" />
              )}
              <span>{missionResult.message}</span>
            </div>
            {missionResult.passed && (
              <p className="mt-2 border-t border-emerald-500/20 pt-2 text-slate-200">
                <strong>Penjelasan Konsep:</strong> {activeMission.conceptExplanation}
              </p>
            )}
          </div>
        )}
      </div>

      {/* MAIN WINBOX DESKTOP SIMULATION SHELL */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-blue-500/30 bg-[#070d1a] shadow-2xl">
        {/* Winbox Top Titlebar + Lab Navbar with (+) button at Top-Left */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#0e172a] px-3 py-2.5">
          {/* Left: (+) Add Device button & Cable Tool (Penjelasan GAME no.3) */}
          <div className="relative flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowAddMenu((v) => !v)}
              title="Tambah PC, Router, Switch, atau Server (Shortcut: +)"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1.5 text-xs font-bold text-white shadow hover:brightness-110"
            >
              <Plus className="h-4 w-4" />
              <span>( + ) Tambah Perangkat</span>
            </button>

            <button
              onClick={() => {
                setCableMode((v) => !v);
                setCableStartId(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                cableMode
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50 hover:text-white'
              }`}
            >
              <Cable className="h-3.5 w-3.5" />
              <span>{cableMode ? 'Kabel LAN: AKTIF' : 'Kabel LAN'}</span>
            </button>

            <button
              onClick={() => handleLoadPreset(activeMission.presetTopology)}
              className="hidden items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Preset Lab</span>
            </button>

            {devices.length > 0 && (
              <button
                onClick={handleClearLab}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-400 hover:border-rose-500/50 hover:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Kosongkan</span>
              </button>
            )}

            {/* Dropdown Menu for (+) Add Device */}
            {showAddMenu && (
              <div className="absolute left-0 top-11 z-40 w-64 rounded-xl border border-blue-500/40 bg-[#0b1324] p-2 shadow-2xl">
                <div className="px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                  Pilih Perangkat Jaringan
                </div>
                {DEVICE_CATALOG.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.type}
                      onClick={() => handleAddDevice(item.type)}
                      className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-blue-600/20"
                    >
                      <Icon className="h-4 w-4 text-cyan-400" />
                      <div>
                        <div className="text-xs font-bold text-white">{item.label}</div>
                        <div className="text-[10px] text-slate-400">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Winbox Identity Badge */}
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="hidden md:inline">WinBox v6.49 • admin@192.168.88.1 (MikroTik-SKJ)</span>
            <span className="md:hidden">WinBox Simulasi</span>
          </div>
        </div>

        {/* Winbox Body: Left Full Sidebar + Right Topology & Config Workspace */}
        <div className="grid lg:grid-cols-12">
          {/* LEFT FULL WINBOX SIDEBAR */}
          <aside className="border-b border-slate-800 bg-[#0a1120] p-2.5 lg:col-span-3 lg:border-b-0 lg:border-r xl:col-span-2">
            <div className="mb-2 px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Winbox Menu
            </div>
            <nav className="space-y-1 text-xs">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                if (item.children) {
                  return (
                    <div key={item.id}>
                      <button
                        onClick={() => setIpExpanded((v) => !v)}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 font-medium text-slate-200 hover:bg-slate-800/70"
                      >
                        <span className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-cyan-400" />
                          <span>{item.label}</span>
                        </span>
                        {ipExpanded ? (
                          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                        )}
                      </button>

                      {ipExpanded && (
                        <div className="ml-4 mt-0.5 space-y-0.5 border-l border-slate-800 pl-2">
                          {item.children.map((sub) => {
                            const active = activeMenu === sub.id;
                            return (
                              <button
                                key={sub.id}
                                onClick={() => setActiveMenu(sub.id)}
                                className={`block w-full rounded-md px-2.5 py-1.5 text-left transition-colors ${
                                  active
                                    ? 'bg-blue-600/25 font-semibold text-cyan-300'
                                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                                }`}
                              >
                                {sub.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                const active = activeMenu === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveMenu(item.id)}
                    className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 font-medium transition-colors ${
                      active
                        ? 'bg-blue-600/25 text-cyan-300'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-cyan-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Quick Device Inspector on Left Panel */}
            {selectedDeviceId && (
              <div className="mt-4 rounded-xl border border-cyan-500/30 bg-[#060c18] p-3 text-xs">
                {(() => {
                  const dev = devices.find((d) => d.id === selectedDeviceId);
                  if (!dev) return null;
                  return (
                    <>
                      <div className="font-mono text-[10px] font-bold uppercase text-cyan-400">
                        Perangkat Terpilih
                      </div>
                      <input
                        type="text"
                        value={dev.name}
                        onChange={(e) =>
                          setDevices((prev) =>
                            prev.map((d) => (d.id === dev.id ? { ...d, name: e.target.value } : d))
                          )
                        }
                        className="mt-1.5 w-full rounded border border-slate-700 bg-[#0a1222] px-2 py-1 text-xs font-bold text-white"
                      />
                      <label className="mt-2 block font-mono text-[10px] text-slate-400">
                        IP Address
                      </label>
                      <input
                        type="text"
                        value={dev.ip}
                        onChange={(e) =>
                          setDevices((prev) =>
                            prev.map((d) => (d.id === dev.id ? { ...d, ip: e.target.value } : d))
                          )
                        }
                        className="mt-0.5 w-full rounded border border-slate-700 bg-[#0a1222] px-2 py-1 font-mono text-xs text-cyan-300"
                      />
                    </>
                  );
                })()}
              </div>
            )}
          </aside>

          {/* RIGHT WORKSPACE: TOPOLOGY CANVAS + PACKET FLOW + WINBOX WINDOW */}
          <div className="flex flex-col lg:col-span-9 xl:col-span-10">
            {/* Topology Builder & Packet Animation */}
            <div className="border-b border-slate-800 p-3.5">
              <TopologyCanvas
                devices={devices}
                cables={cables}
                selectedDeviceId={selectedDeviceId}
                cableMode={cableMode}
                cableStartId={cableStartId}
                packetAnim={packetAnim}
                onSelectDevice={setSelectedDeviceId}
                onMoveDevice={(id, x, y) =>
                  setDevices((prev) => prev.map((d) => (d.id === id ? { ...d, x, y } : d)))
                }
                onDeviceClickForCable={handleDeviceClickForCable}
                onRemoveCable={(cableId) =>
                  setCables((prev) => prev.filter((c) => c.id !== cableId))
                }
                onDeleteDevice={(devId) => {
                  setDevices((prev) => prev.filter((d) => d.id !== devId));
                  setCables((prev) => prev.filter((c) => c.from !== devId && c.to !== devId));
                  if (selectedDeviceId === devId) setSelectedDeviceId(null);
                }}
                onOpenAddMenu={() => setShowAddMenu(true)}
                onLoadDefaultPreset={() => handleLoadPreset(activeMission.presetTopology)}
              />

              {/* Packet Simulation Controls Bar */}
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-800 bg-[#0a1222] p-2.5 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-cyan-300">
                  <Activity className="h-4 w-4" />
                  <span>Uji Aliran Paket:</span>
                </div>

                <select
                  value={simSrcId}
                  onChange={(e) => setSimSrcId(e.target.value)}
                  disabled={devices.length < 2}
                  className="rounded-lg border border-slate-700 bg-[#050a14] px-2.5 py-1.5 text-white disabled:opacity-40"
                >
                  <option value="">Source...</option>
                  {devices.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.ip})
                    </option>
                  ))}
                </select>

                <span className="text-slate-500">→</span>

                <select
                  value={simDstId}
                  onChange={(e) => setSimDstId(e.target.value)}
                  disabled={devices.length < 2}
                  className="rounded-lg border border-slate-700 bg-[#050a14] px-2.5 py-1.5 text-white disabled:opacity-40"
                >
                  <option value="">Destination...</option>
                  {devices.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.ip})
                    </option>
                  ))}
                </select>

                <select
                  value={simProto}
                  onChange={(e) => setSimProto(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-[#050a14] px-2.5 py-1.5 font-mono text-white"
                >
                  <option value="tcp">TCP</option>
                  <option value="udp">UDP</option>
                  <option value="icmp">ICMP</option>
                </select>

                {simProto !== 'icmp' && (
                  <input
                    type="text"
                    value={simPort}
                    onChange={(e) => setSimPort(e.target.value)}
                    placeholder="Port (80)"
                    className="w-24 rounded-lg border border-slate-700 bg-[#050a14] px-2.5 py-1.5 font-mono text-cyan-300"
                  />
                )}

                <button
                  onClick={handleRunSimulation}
                  disabled={!simSrcId || !simDstId || simSrcId === simDstId}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-1.5 font-bold text-white hover:brightness-110 disabled:opacity-40"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Kirim Paket</span>
                </button>
              </div>

              {simFeedback && (
                <div
                  className={`mt-2 rounded-lg border px-3 py-2 text-xs ${
                    simFeedback.verdict === 'ACCEPT'
                      ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
                      : 'border-rose-500/40 bg-rose-950/30 text-rose-300'
                  }`}
                >
                  {simFeedback.message}
                </div>
              )}
            </div>

            {/* Winbox Active Panel (Filter Rules / IP Addresses / Log / etc.) */}
            <div className="min-h-[260px] bg-[#081020]">
              <WinboxPanels
                activeMenu={activeMenu}
                firewallTab={firewallTab}
                onChangeFirewallTab={setFirewallTab}
                rules={rules}
                selectedRuleId={selectedRuleId}
                onSelectRule={setSelectedRuleId}
                onOpenAddRule={() => {
                  setEditingRule(null);
                  setModalOpen(true);
                }}
                onOpenEditRule={(rule) => {
                  setEditingRule(rule);
                  setModalOpen(true);
                }}
                onRemoveRule={handleRemoveRule}
                onToggleRule={handleToggleRule}
                onMoveRule={handleMoveRule}
                natRules={natRules}
                onToggleNat={(id) =>
                  setNatRules((prev) =>
                    prev.map((n) => (n.id === id ? { ...n, disabled: !n.disabled } : n))
                  )
                }
                addressLists={addressLists}
                onAddAddressList={(list, address) =>
                  setAddressLists((prev) => [...prev, { id: `al-${Date.now()}`, list, address }])
                }
                onRemoveAddressList={(id) =>
                  setAddressLists((prev) => prev.filter((item) => item.id !== id))
                }
                connections={connections}
                devices={devices}
                cables={cables}
                selectedDeviceId={selectedDeviceId}
                onUpdateDevice={(id, patch) =>
                  setDevices((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)))
                }
                logs={logs}
                onClearLogs={() => setLogs([])}
                onRunPingTool={handleRunPingTool}
              />
            </div>

            {/* Live Compact Log Strip Always Visible at Bottom of Winbox */}
            {activeMenu !== 'log' && (
              <div className="border-t border-slate-800 bg-[#050a14] px-3.5 py-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Panel Log Simulasi Aktivitas Paket
                  </span>
                  <button
                    onClick={() => setActiveMenu('log')}
                    className="font-mono text-[10px] text-cyan-400 hover:underline"
                  >
                    Buka Log Lengkap →
                  </button>
                </div>
                <div className="mt-1.5 max-h-20 overflow-y-auto font-mono text-[11px] text-slate-300 space-y-0.5">
                  {logs.length === 0 ? (
                    <div className="text-slate-500">
                      Menunggu simulasi paket atau perubahan konfigurasi...
                    </div>
                  ) : (
                    logs.slice(0, 4).map((l) => (
                      <div key={l.id} className="truncate">
                        <span className="text-slate-500">[{l.time}]</span>{' '}
                        <span
                          className={
                            l.verdict === 'ACCEPT'
                              ? 'text-emerald-400'
                              : l.verdict === 'DROP'
                              ? 'text-rose-400'
                              : l.verdict === 'REJECT'
                              ? 'text-amber-400'
                              : 'text-cyan-400'
                          }
                        >
                          {l.verdict}
                        </span>{' '}
                        {l.message}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Back & Next Navigation */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onNavigate('challenge')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Security Challenge</span>
        </button>
        <button
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-bold text-white hover:brightness-110"
        >
          <span>Lihat Dashboard & Achievements</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Add / Edit Firewall Rule Modal */}
      <RuleModal
        isOpen={modalOpen}
        initialRule={editingRule}
        onClose={() => {
          setModalOpen(false);
          setEditingRule(null);
        }}
        onSave={handleSaveRule}
      />
    </div>
  );
}
