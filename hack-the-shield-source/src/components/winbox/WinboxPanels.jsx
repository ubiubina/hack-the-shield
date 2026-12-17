import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Check,
  Ban,
  Edit3,
  ArrowUp,
  ArrowDown,
  Play,
  Shield,
  Terminal,
  RefreshCw,
} from 'lucide-react';

const FIREWALL_TABS = [
  { id: 'filter', label: 'Filter Rules' },
  { id: 'nat', label: 'NAT' },
  { id: 'mangle', label: 'Mangle' },
  { id: 'address-lists', label: 'Address Lists' },
  { id: 'connections', label: 'Connections' },
];

export default function WinboxPanels({
  activeMenu,
  firewallTab,
  onChangeFirewallTab,
  rules,
  selectedRuleId,
  onSelectRule,
  onOpenAddRule,
  onOpenEditRule,
  onRemoveRule,
  onToggleRule,
  onMoveRule,
  natRules,
  onToggleNat,
  addressLists,
  onAddAddressList,
  onRemoveAddressList,
  connections,
  devices,
  cables,
  selectedDeviceId,
  onUpdateDevice,
  logs,
  onClearLogs,
  onRunPingTool,
}) {
  const [newListName, setNewListName] = useState('suspicious-ips');
  const [newListIp, setNewListIp] = useState('');
  const [pingSrc, setPingSrc] = useState('');
  const [pingDst, setPingDst] = useState('');
  const [pingOutput, setPingOutput] = useState([]);

  // 1. FIREWALL (with 5 tabs)
  if (activeMenu === 'firewall' || activeMenu === 'ip-firewall') {
    const selectedRule = rules.find((r) => r.id === selectedRuleId);

    return (
      <div className="flex h-full flex-col">
        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-800 bg-[#0d1629] px-3 pt-2">
          {FIREWALL_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => onChangeFirewallTab(t.id)}
              className={`rounded-t-lg border-x border-t px-3 py-1.5 text-xs font-semibold transition-all ${
                firewallTab === t.id
                  ? 'border-slate-700 bg-[#081020] text-cyan-300'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab: Filter Rules */}
        {firewallTab === 'filter' && (
          <div className="flex flex-1 flex-col p-3">
            {/* Winbox Action Toolbar */}
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <button
                onClick={onOpenAddRule}
                className="inline-flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-1 text-xs font-bold text-cyan-300 hover:bg-cyan-500/25"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add (+)</span>
              </button>
              <button
                onClick={() => selectedRule && onRemoveRule(selectedRule.id)}
                disabled={!selectedRule}
                className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-rose-500/50 hover:text-rose-300 disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove</span>
              </button>
              <button
                onClick={() => selectedRule && onToggleRule(selectedRule.id, false)}
                disabled={!selectedRule}
                className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-emerald-300 hover:border-emerald-500/50 disabled:opacity-40"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Enable</span>
              </button>
              <button
                onClick={() => selectedRule && onToggleRule(selectedRule.id, true)}
                disabled={!selectedRule}
                className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-amber-300 hover:border-amber-500/50 disabled:opacity-40"
              >
                <Ban className="h-3.5 w-3.5" />
                <span>Disable</span>
              </button>
              <button
                onClick={() => selectedRule && onOpenEditRule(selectedRule)}
                disabled={!selectedRule}
                className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-blue-300 hover:border-blue-500/50 disabled:opacity-40"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>

              <div className="ml-auto flex items-center gap-1">
                <button
                  onClick={() => selectedRule && onMoveRule(selectedRule.id, -1)}
                  disabled={!selectedRule}
                  title="Naikkan prioritas rule"
                  className="rounded border border-slate-700 bg-slate-900 p-1 text-slate-300 hover:text-white disabled:opacity-40"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => selectedRule && onMoveRule(selectedRule.id, 1)}
                  disabled={!selectedRule}
                  title="Turunkan prioritas rule"
                  className="rounded border border-slate-700 bg-slate-900 p-1 text-slate-300 hover:text-white disabled:opacity-40"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Filter Rules Table */}
            <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[#050a14]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-slate-800 bg-[#0d1629] text-[11px] text-slate-400">
                  <tr>
                    <th className="px-2.5 py-2">No.</th>
                    <th className="px-2.5 py-2">Action</th>
                    <th className="px-2.5 py-2">Chain</th>
                    <th className="px-2.5 py-2">Src. Address</th>
                    <th className="px-2.5 py-2">Dst. Address</th>
                    <th className="px-2.5 py-2">Protocol</th>
                    <th className="px-2.5 py-2">Dst. Port</th>
                    <th className="px-2.5 py-2">Pkts</th>
                    <th className="px-2.5 py-2">Comment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {rules.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-4 py-8 text-center font-sans text-xs text-slate-500">
                        Belum ada rule firewall. Klik <strong className="text-cyan-400">Add (+)</strong> untuk menambahkan Filter Rule pertama.
                      </td>
                    </tr>
                  ) : (
                    rules.map((r, index) => {
                      const isSelected = r.id === selectedRuleId;
                      return (
                        <tr
                          key={r.id}
                          onClick={() => onSelectRule(r.id)}
                          onDoubleClick={() => onOpenEditRule(r)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-blue-600/25'
                              : 'hover:bg-slate-900/80'
                          } ${r.disabled ? 'opacity-45' : ''}`}
                        >
                          <td className="px-2.5 py-2 text-slate-400">
                            {index} {r.disabled && <span className="ml-1 text-amber-400 font-bold">X</span>}
                          </td>
                          <td className="px-2.5 py-2">
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                                r.action === 'accept'
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : r.action === 'drop'
                                  ? 'bg-rose-500/20 text-rose-300'
                                  : r.action === 'reject'
                                  ? 'bg-amber-500/20 text-amber-300'
                                  : 'bg-cyan-500/20 text-cyan-300'
                              }`}
                            >
                              {r.action}
                            </span>
                          </td>
                          <td className="px-2.5 py-2 text-slate-200">{r.chain}</td>
                          <td className="px-2.5 py-2 text-cyan-300">{r.srcAddress || 'any'}</td>
                          <td className="px-2.5 py-2 text-cyan-300">{r.dstAddress || 'any'}</td>
                          <td className="px-2.5 py-2 text-slate-300">{r.protocol}</td>
                          <td className="px-2.5 py-2 text-blue-300">{r.dstPort || 'any'}</td>
                          <td className="px-2.5 py-2 text-slate-400">{r.packets || 0}</td>
                          <td className="px-2.5 py-2 font-sans text-slate-400">
                            {r.comment || '—'}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: NAT */}
        {firewallTab === 'nat' && (
          <div className="p-3">
            <div className="mb-2 text-xs text-slate-400">
              Network Address Translation (NAT) menerjemahkan IP privat LAN ke IP WAN melalui masquerade.
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[#050a14]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-slate-800 bg-[#0d1629] text-[11px] text-slate-400">
                  <tr>
                    <th className="px-3 py-2">No.</th>
                    <th className="px-3 py-2">Action</th>
                    <th className="px-3 py-2">Chain</th>
                    <th className="px-3 py-2">Src. Address</th>
                    <th className="px-3 py-2">Out. Interface</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {natRules.map((n, idx) => (
                    <tr key={n.id} className={n.disabled ? 'opacity-50' : ''}>
                      <td className="px-3 py-2">{idx}</td>
                      <td className="px-3 py-2 text-emerald-300">{n.action}</td>
                      <td className="px-3 py-2">{n.chain}</td>
                      <td className="px-3 py-2 text-cyan-300">{n.srcAddress}</td>
                      <td className="px-3 py-2">{n.outInterface}</td>
                      <td className="px-3 py-2">
                        <button
                          onClick={() => onToggleNat(n.id)}
                          className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                            n.disabled
                              ? 'bg-slate-800 text-slate-400'
                              : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          {n.disabled ? 'Disabled' : 'Enabled'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Mangle */}
        {firewallTab === 'mangle' && (
          <div className="p-4 text-xs text-slate-300">
            <div className="rounded-xl border border-slate-800 bg-[#050a14] p-4">
              <div className="font-semibold text-cyan-300">Mangle — Packet Marking Simulation</div>
              <p className="mt-1 text-slate-400">
                Mangle digunakan untuk menandai paket (`mark-packet`, `mark-connection`, `mark-routing`) guna kebutuhan QoS atau Policy Routing.
              </p>
              <div className="mt-3 rounded border border-slate-800 bg-[#091224] p-2.5 font-mono text-[11px] text-slate-300">
                0 ;;; Mark HTTP Traffic | chain=prerouting protocol=tcp dst-port=80,443 action=mark-packet new-packet-mark=http-pkt
              </div>
            </div>
          </div>
        )}

        {/* Tab: Address Lists */}
        {firewallTab === 'address-lists' && (
          <div className="space-y-3 p-3 text-xs">
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                placeholder="List Name (misal: blacklist)"
                className="rounded-lg border border-slate-700 bg-[#050a14] px-3 py-1.5 font-mono text-white"
              />
              <input
                type="text"
                value={newListIp}
                onChange={(e) => setNewListIp(e.target.value)}
                placeholder="Address (misal: 198.51.100.77)"
                className="rounded-lg border border-slate-700 bg-[#050a14] px-3 py-1.5 font-mono text-white"
              />
              <button
                onClick={() => {
                  if (!newListIp.trim()) return;
                  onAddAddressList(newListName.trim() || 'blacklist', newListIp.trim());
                  setNewListIp('');
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-cyan-500 px-3 py-1.5 font-bold text-slate-950 hover:brightness-110"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add IP</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[#050a14]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-slate-800 bg-[#0d1629] text-[11px] text-slate-400">
                  <tr>
                    <th className="px-3 py-2">List Name</th>
                    <th className="px-3 py-2">Address</th>
                    <th className="px-3 py-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {addressLists.map((item) => (
                    <tr key={item.id}>
                      <td className="px-3 py-2 text-amber-300">{item.list}</td>
                      <td className="px-3 py-2 text-cyan-300">{item.address}</td>
                      <td className="px-3 py-2">
                        <button
                          onClick={() => onRemoveAddressList(item.id)}
                          className="text-rose-400 hover:text-rose-300"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Connections */}
        {firewallTab === 'connections' && (
          <div className="p-3">
            <div className="mb-2 text-xs text-slate-400">
              Tabel Connection Tracking aktif (Stateful Inspection). Jalankan simulasi paket untuk melihat sesi baru tercatat di sini.
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[#050a14]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-slate-800 bg-[#0d1629] text-[11px] text-slate-400">
                  <tr>
                    <th className="px-3 py-2">Protocol</th>
                    <th className="px-3 py-2">Src. Address</th>
                    <th className="px-3 py-2">Dst. Address</th>
                    <th className="px-3 py-2">State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {connections.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-3 py-5 text-center font-sans text-slate-500">
                        Belum ada koneksi aktif. Jalankan simulasi kirim paket.
                      </td>
                    </tr>
                  ) : (
                    connections.map((c) => (
                      <tr key={c.id}>
                        <td className="px-3 py-2 text-slate-200">{c.protocol}</td>
                        <td className="px-3 py-2 text-cyan-300">{c.src}</td>
                        <td className="px-3 py-2 text-blue-300">{c.dst}</td>
                        <td className="px-3 py-2 text-emerald-400">{c.state}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. IP -> ADDRESSES (Edit IP untuk setiap PC, Server, Router di topologi!)
  if (activeMenu === 'ip-addresses') {
    const selectedDev = devices.find((d) => d.id === selectedDeviceId);

    return (
      <div className="space-y-4 p-4 text-xs">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              IP &gt; Addresses (Perangkat Topologi & Interface)
            </h3>
            <p className="text-slate-400">
              Atur IP Address, Subnet Mask, dan Gateway untuk setiap PC, Server, atau Router di lab.
            </p>
          </div>
        </div>

        {devices.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-[#050a14] p-5 text-center text-slate-400">
            Tambahkan perangkat terlebih dahulu melalui tombol <strong className="text-cyan-400">( + )</strong> di pojok kiri atas lab untuk mengatur IP-nya.
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {devices.map((dev) => (
              <div
                key={dev.id}
                className={`rounded-xl border p-3.5 ${
                  selectedDev?.id === dev.id
                    ? 'border-cyan-400/70 bg-[#0b172e]'
                    : 'border-slate-800 bg-[#050a14]'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-bold text-white">{dev.name}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] uppercase text-cyan-300">
                    {dev.type}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 font-mono">
                  <div>
                    <label className="block text-[10px] text-slate-400">IP Address</label>
                    <input
                      type="text"
                      value={dev.ip}
                      onChange={(e) => onUpdateDevice(dev.id, { ip: e.target.value })}
                      className="mt-0.5 w-full rounded border border-slate-700 bg-[#081020] px-2 py-1 text-cyan-300 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400">Gateway</label>
                    <input
                      type="text"
                      value={dev.gateway || '192.168.88.1'}
                      onChange={(e) => onUpdateDevice(dev.id, { gateway: e.target.value })}
                      className="mt-0.5 w-full rounded border border-slate-700 bg-[#081020] px-2 py-1 text-slate-200 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 3. INTERFACES
  if (activeMenu === 'interfaces') {
    return (
      <div className="p-4 text-xs">
        <h3 className="font-display text-sm font-bold text-white">Interfaces</h3>
        <p className="mb-3 text-slate-400">Status port Ethernet Router MikroTik dan tautan kabel LAN aktif ({cables.length} kabel terhubung).</p>
        <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[#050a14]">
          <table className="w-full text-left font-mono">
            <thead className="border-b border-slate-800 bg-[#0d1629] text-[11px] text-slate-400">
              <tr>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Type</th>
                <th className="px-3 py-2">MTU</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              <tr>
                <td className="px-3 py-2 text-cyan-300">ether1-wan</td>
                <td className="px-3 py-2">Ethernet</td>
                <td className="px-3 py-2">1500</td>
                <td className="px-3 py-2 text-emerald-400">Running (R)</td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-cyan-300">ether2-lan</td>
                <td className="px-3 py-2">Ethernet</td>
                <td className="px-3 py-2">1500</td>
                <td className="px-3 py-2 text-emerald-400">Running (R)</td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-cyan-300">ether3-dmz</td>
                <td className="px-3 py-2">Ethernet</td>
                <td className="px-3 py-2">1500</td>
                <td className="px-3 py-2 text-slate-400">{cables.length > 1 ? 'Running (R)' : 'Standby'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // 4. LOG
  if (activeMenu === 'log') {
    return (
      <div className="p-4 text-xs">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="font-display text-sm font-bold text-white">System & Firewall Log</h3>
            <p className="text-slate-400">Merekam seluruh aktivitas simulasi paket (ACCEPT, DROP, REJECT, LOG).</p>
          </div>
          <button
            onClick={onClearLogs}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-300 hover:text-white"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Clear Log</span>
          </button>
        </div>

        <div className="max-h-56 space-y-1.5 overflow-y-auto rounded-xl border border-slate-800 bg-[#050a14] p-3 font-mono text-[11px]">
          {logs.length === 0 ? (
            <div className="py-4 text-center font-sans text-slate-500">
              Belum ada aktivitas log. Kirim paket pada topologi untuk melihat pencatatan log firewall.
            </div>
          ) : (
            logs.map((entry) => (
              <div key={entry.id} className="flex flex-wrap items-center gap-2 border-b border-slate-900 pb-1">
                <span className="text-slate-500">{entry.time}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                    entry.verdict === 'ACCEPT'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : entry.verdict === 'DROP'
                      ? 'bg-rose-500/20 text-rose-300'
                      : entry.verdict === 'REJECT'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-cyan-500/20 text-cyan-300'
                  }`}
                >
                  {entry.verdict}
                </span>
                <span className="text-slate-200">{entry.message}</span>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // 5. TOOLS (Ping Simulator)
  if (activeMenu === 'tools') {
    const handlePing = () => {
      if (!pingSrc || !pingDst) return;
      const result = onRunPingTool(pingSrc, pingDst);
      setPingOutput(result);
    };

    return (
      <div className="space-y-3 p-4 text-xs">
        <h3 className="font-display text-sm font-bold text-white">Tools &gt; Ping Simulator</h3>
        <p className="text-slate-400">Uji konektivitas ICMP antar perangkat di kanvas melewati Firewall.</p>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={pingSrc}
            onChange={(e) => setPingSrc(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#050a14] px-3 py-1.5 text-white"
          >
            <option value="">Pilih Source Device...</option>
            {devices.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.ip})
              </option>
            ))}
          </select>
          <span className="text-slate-500">→</span>
          <select
            value={pingDst}
            onChange={(e) => setPingDst(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#050a14] px-3 py-1.5 text-white"
          >
            <option value="">Pilih Destination Device...</option>
            {devices.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.ip})
              </option>
            ))}
          </select>
          <button
            onClick={handlePing}
            disabled={!pingSrc || !pingDst || pingSrc === pingDst}
            className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3.5 py-1.5 font-bold text-white hover:bg-blue-500 disabled:opacity-40"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Start Ping</span>
          </button>
        </div>

        {pingOutput.length > 0 && (
          <div className="rounded-xl border border-slate-800 bg-[#050a14] p-3 font-mono text-[11px] text-cyan-300 space-y-1">
            {pingOutput.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 6. QUICK SET / DHCP / DNS / ROUTES / ROUTING / SYSTEM
  const INFO_PANELS = {
    quickset: {
      title: 'Quick Set — MikroTik RouterOS (Simulasi)',
      items: [
        ['Identity', 'MikroTik-SKJ-Lab'],
        ['WAN IP', '203.0.113.1 /24'],
        ['LAN Gateway', '192.168.88.1 /24'],
        ['Perangkat di Topologi', `${devices.length} device, ${cables.length} kabel LAN`],
        ['Filter Rules Aktif', `${rules.filter((r) => !r.disabled).length} rules`],
      ],
    },
    'ip-dhcp-client': {
      title: 'IP > DHCP Client',
      items: [
        ['Interface', 'ether1-wan'],
        ['Status', 'bound (Simulasi Lokal)'],
        ['IP Address', '203.0.113.1/24'],
        ['Gateway', '203.0.113.254'],
      ],
    },
    'ip-dhcp-server': {
      title: 'IP > DHCP Server',
      items: [
        ['Name', 'dhcp-lan-sija'],
        ['Interface', 'ether2-lan'],
        ['Address Pool', '192.168.88.10 - 192.168.88.254'],
        ['Lease Time', '00:10:00'],
      ],
    },
    'ip-dns': {
      title: 'IP > DNS Settings',
      items: [
        ['Servers', '1.1.1.1, 8.8.8.8 (Virtual)'],
        ['Allow Remote Requests', 'yes'],
        ['Cache Size', '2048 KiB'],
      ],
    },
    'ip-routes': {
      title: 'IP > Routes',
      items: [
        ['0.0.0.0/0 (Default)', 'Gateway 203.0.113.254 (AS)'],
        ['192.168.88.0/24', 'ether2-lan (DAC)'],
        ['203.0.113.0/24', 'ether1-wan (DAC)'],
      ],
    },
    routing: {
      title: 'Routing Overview',
      items: [
        ['Static Routes', '1 aktif (Default Gateway)'],
        ['OSPF / BGP', 'Nonaktif (Mode Praktikum Dasar)'],
      ],
    },
    system: {
      title: 'System Identity & Safe Simulation',
      items: [
        ['RouterOS Version', 'v6.49.10 (Virtual Sandbox)'],
        ['Board Name', 'RB-SKJ-Edu'],
        ['Mode Keamanan', 'Simulasi edukasi lokal — tidak terhubung ke router fisik'],
      ],
    },
  };

  const panel = INFO_PANELS[activeMenu] || INFO_PANELS.quickset;

  return (
    <div className="p-4 text-xs">
      <div className="flex items-center gap-2">
        <Shield className="h-4 w-4 text-cyan-400" />
        <h3 className="font-display text-sm font-bold text-white">{panel.title}</h3>
      </div>
      <div className="mt-3 divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-[#050a14]">
        {panel.items.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between px-4 py-2.5">
            <span className="text-slate-400">{k}</span>
            <span className="font-mono text-cyan-300">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
