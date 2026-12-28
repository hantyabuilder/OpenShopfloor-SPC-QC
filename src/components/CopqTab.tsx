import React, { useState } from 'react';
import { CopqRecord, User } from '../types/spc';
import { DollarSign, Plus, PieChart, TrendingDown } from 'lucide-react';

interface CopqTabProps {
  copqs: CopqRecord[];
  onAddCopq: (copq: CopqRecord) => void;
  currentUser: User;
}

export const CopqTab: React.FC<CopqTabProps> = ({ copqs, onAddCopq, currentUser }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New COPQ form
  const [category, setCategory] = useState<'SCRAP' | 'REWORK' | 'WARRANTY_RETURN' | 'DOWNTIME' | 'SORTING'>('SCRAP');
  const [defectType, setDefectType] = useState('DEF-SURF-01');
  const [lotNumber, setLotNumber] = useState('LOT-2026-006');
  const [sku, setSku] = useState('SKU-BRAKE-402');
  const [quantity, setQuantity] = useState('10');
  const [unitCost, setUnitCost] = useState('85.00');

  const totalLoss = copqs.reduce((acc, curr) => acc + curr.totalLoss, 0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseInt(quantity) || 0;
    const cost = parseFloat(unitCost) || 0;
    const loss = qty * cost;

    const newRecord: CopqRecord = {
      id: `copq-${Date.now()}`,
      copqNumber: `COPQ-2026-00${copqs.length + 1}`,
      category,
      defectType,
      lotNumber,
      sku,
      quantityAffected: qty,
      unitCost: cost,
      totalLoss: loss,
      date: new Date().toISOString().split('T')[0],
      loggedBy: currentUser.name,
    };

    onAddCopq(newRecord);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-emerald-600" />
            Defect Cost of Poor Quality (COPQ) Ledger
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Quantify scrap, rework, warranty returns, and machine downtime losses per defect category.</p>
        </div>
        {currentUser.role !== 'QC_INSPECTOR' && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition shadow flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Log COPQ Entry
          </button>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total COPQ Financial Loss</div>
          <div className="text-3xl font-bold text-red-600 mt-1">${totalLoss.toLocaleString()}</div>
          <div className="text-xs text-slate-500 font-medium mt-1">Accumulated scrap & rework losses</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Loss Entries</div>
          <div className="text-3xl font-bold text-slate-900 mt-1">{copqs.length} records</div>
          <div className="text-xs text-slate-500 font-medium mt-1">Across active manufacturing lots</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Primary Cost Driver</div>
          <div className="text-2xl font-bold text-slate-900 mt-1">Scrap & Warranty</div>
          <div className="text-xs text-emerald-600 font-medium mt-1">Targeting 15% reduction this quarter</div>
        </div>
      </div>

      {/* COPQ Ledger Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-base font-bold text-slate-900 mb-4">COPQ Ledger Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-100 text-slate-700 uppercase font-semibold">
              <tr>
                <th className="p-3 rounded-l-lg">COPQ # / Date</th>
                <th className="p-3">Category</th>
                <th className="p-3">Defect Type / SKU</th>
                <th className="p-3">Lot Number</th>
                <th className="p-3">Qty Affected</th>
                <th className="p-3">Unit Cost</th>
                <th className="p-3 rounded-r-lg">Total Loss ($)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {copqs.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition">
                  <td className="p-3">
                    <div className="font-semibold text-slate-900">{c.copqNumber}</div>
                    <div className="text-[11px] text-slate-500">{c.date}</div>
                  </td>
                  <td className="p-3">
                    <span className="bg-amber-100 text-amber-800 font-semibold px-2 py-0.5 rounded text-[11px]">
                      {c.category}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="font-medium text-slate-900">{c.defectType}</div>
                    <div className="text-[11px] text-slate-500">{c.sku}</div>
                  </td>
                  <td className="p-3 font-semibold text-slate-800">{c.lotNumber}</td>
                  <td className="p-3 font-mono">{c.quantityAffected}</td>
                  <td className="p-3 font-mono">${c.unitCost.toFixed(2)}</td>
                  <td className="p-3 font-bold font-mono text-red-600">${c.totalLoss.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New COPQ Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Log COPQ Financial Entry</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  >
                    <option value="SCRAP">Scrap</option>
                    <option value="REWORK">Rework</option>
                    <option value="WARRANTY_RETURN">Warranty Return</option>
                    <option value="DOWNTIME">Downtime</option>
                    <option value="SORTING">Sorting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Lot Number</label>
                  <input
                    type="text"
                    required
                    value={lotNumber}
                    onChange={(e) => setLotNumber(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Defect Description / Type</label>
                <input
                  type="text"
                  required
                  value={defectType}
                  onChange={(e) => setDefectType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">SKU</label>
                  <input
                    type="text"
                    required
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Qty Affected</label>
                  <input
                    type="number"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Unit Cost ($)</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={unitCost}
                    onChange={(e) => setUnitCost(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition shadow"
                >
                  Save COPQ Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
