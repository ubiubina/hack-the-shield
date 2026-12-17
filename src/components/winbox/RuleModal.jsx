import React, { useState, useEffect } from 'react';
import { X, Shield } from 'lucide-react';

const EMPTY_RULE = {
  chain: 'forward',
  action: 'accept',
  protocol: 'tcp',
  srcAddress: '',
  dstAddress: '',
  dstPort: '',
  connectionState: 'any',
  comment: '',
};

export default function RuleModal({ isOpen, initialRule, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_RULE);

  useEffect(() => {
    if (isOpen) {
      setForm(initialRule ? { ...EMPTY_RULE, ...initialRule } : EMPTY_RULE);
    }
  }, [isOpen, initialRule]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      srcAddress: form.srcAddress.trim(),
      dstAddress: form.dstAddress.trim(),
      dstPort: form.dstPort.trim(),
      comment: form.comment.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-blue-500/40 bg-[#0b1324] shadow-2xl">
        {/* Winbox Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#111c33] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-cyan-400" />
            <h3 className="font-display text-sm font-bold text-white">
              {initialRule ? 'Edit Firewall Rule' : 'New Firewall Rule'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block font-semibold text-slate-300">Chain</label>
              <select
                value={form.chain}
                onChange={(e) => setForm({ ...form, chain: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-[#060c18] px-3 py-2 font-mono text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="input">input</option>
                <option value="forward">forward</option>
                <option value="output">output</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-semibold text-slate-300">Action</label>
              <select
                value={form.action}
                onChange={(e) => setForm({ ...form, action: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-[#060c18] px-3 py-2 font-mono text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="accept">accept</option>
                <option value="drop">drop</option>
                <option value="reject">reject</option>
                <option value="log">log</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block font-semibold text-slate-300">Protocol</label>
              <select
                value={form.protocol}
                onChange={(e) => setForm({ ...form, protocol: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-[#060c18] px-3 py-2 font-mono text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="tcp">tcp</option>
                <option value="udp">udp</option>
                <option value="icmp">icmp</option>
                <option value="any">any (all)</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-semibold text-slate-300">Connection State</label>
              <select
                value={form.connectionState}
                onChange={(e) => setForm({ ...form, connectionState: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-[#060c18] px-3 py-2 font-mono text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="any">any</option>
                <option value="new">new</option>
                <option value="established,related">established,related</option>
                <option value="invalid">invalid</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block font-semibold text-slate-300">Source Address</label>
              <input
                type="text"
                placeholder="misal: 192.168.88.0/24"
                value={form.srcAddress}
                onChange={(e) => setForm({ ...form, srcAddress: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-[#060c18] px-3 py-2 font-mono text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-semibold text-slate-300">Destination Address</label>
              <input
                type="text"
                placeholder="misal: 203.0.113.10"
                value={form.dstAddress}
                onChange={(e) => setForm({ ...form, dstAddress: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-[#060c18] px-3 py-2 font-mono text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block font-semibold text-slate-300">Destination Port</label>
              <input
                type="text"
                placeholder="misal: 80, 443, 8291, 3306"
                value={form.dstPort}
                onChange={(e) => setForm({ ...form, dstPort: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-[#060c18] px-3 py-2 font-mono text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-semibold text-slate-300">Comment</label>
              <input
                type="text"
                placeholder="Catatan rule..."
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-[#060c18] px-3 py-2 text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 font-semibold text-slate-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2 font-bold text-white hover:brightness-110"
            >
              OK / Apply
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
