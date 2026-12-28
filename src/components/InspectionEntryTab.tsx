import React, { useState } from 'react';
import { InspectionPlan, SubgroupMeasurement, User } from '../types/spc';
import { calculateSubgroupStats, calculateControlLimits, checkNelsonRules } from '../utils/spcMath';
import { ShieldCheck, Plus, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

interface InspectionEntryTabProps {
  plans: InspectionPlan[];
  subgroups: SubgroupMeasurement[];
  onAddSubgroup: (sub: SubgroupMeasurement) => void;
  currentUser: User;
}

export const InspectionEntryTab: React.FC<InspectionEntryTabProps> = ({
  plans,
  subgroups,
  onAddSubgroup,
  currentUser,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState(plans[0]?.id || '');
  const selectedPlan = plans.find(p => p.id === selectedPlanId) || plans[0];
  const char = selectedPlan?.characteristics[0];

  const [lotNumber, setLotNumber] = useState('LOT-2026-007');
  const [workOrder, setWorkOrder] = useState('WO-9910');
  const [shift, setShift] = useState<'Shift 1' | 'Shift 2' | 'Shift 3'>('Shift 1');
  const [readingsStr, setReadingsStr] = useState('28.01, 27.99, 28.02, 28.00, 28.01');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan || !char) return;

    const readings = readingsStr
      .split(',')
      .map(s => parseFloat(s.trim()))
      .filter(n => !isNaN(n));

    if (readings.length === 0) return;

    const { mean, range } = calculateSubgroupStats(readings);

    // Check against LSL / USL
    let status: 'PASS' | 'FAIL' | 'OOS_HOLD' | 'WARNING' = 'PASS';
    const isOos = readings.some(r => r < char.lsl || r > char.usl);
    if (isOos) {
      status = 'OOS_HOLD';
    }

    // Check Nelson rules against existing subgroups for this plan
    const planSubgroups = subgroups.filter(s => s.planId === selectedPlan.id);
    const updatedSubgroupsForCalc = [...planSubgroups, { mean, range, readings, id: 'temp', planId: '', characteristicId: '', lotNumber: '', workOrder: '', shift: 'Shift 1', inspectorName: '', timestamp: '', status: 'PASS', nelsonViolations: [] }];
    const limits = calculateControlLimits(updatedSubgroupsForCalc, char.subgroupSize);
    const nelsonViolations = checkNelsonRules(updatedSubgroupsForCalc, limits);

    if (nelsonViolations.length > 0 && status === 'PASS') {
      status = 'WARNING';
    }

    const newSubgroup: SubgroupMeasurement = {
      id: `sub-${Date.now()}`,
      planId: selectedPlan.id,
      characteristicId: char.id,
      lotNumber,
      workOrder,
      shift,
      inspectorName: currentUser.name,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      readings,
      mean: Number(mean.toFixed(4)),
      range: Number(range.toFixed(4)),
      status,
      nelsonViolations,
    };

    onAddSubgroup(newSubgroup);
    alert(`Subgroup successfully recorded! Status: ${status}${nelsonViolations.length > 0 ? ' (Nelson Rule Violation Detected!)' : ''}`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-blue-600" />
          Shop-Floor Measurement Entry & Subgroup Logging
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">Record variable measurements against active work orders with instant OOS limit verification.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inspection Form */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 lg:col-span-1">
          <h2 className="text-base font-bold text-slate-900 mb-4">New Subgroup Entry Form</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Select Inspection Plan</label>
              <select
                value={selectedPlanId}
                onChange={(e) => setSelectedPlanId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
              >
                {plans.map(p => (
                  <option key={p.id} value={p.id}>{p.sku} - {p.partName}</option>
                ))}
              </select>
            </div>

            {char && (
              <div className="bg-blue-50 p-3.5 rounded-lg border border-blue-200 text-xs space-y-1">
                <div className="font-bold text-blue-900">Characteristic: {char.name}</div>
                <div className="text-blue-700 grid grid-cols-3 gap-1 pt-1">
                  <div>Nominal: <strong>{char.nominal} {char.unit}</strong></div>
                  <div>LSL: <strong>{char.lsl}</strong></div>
                  <div>USL: <strong>{char.usl}</strong></div>
                </div>
                <div className="text-blue-600 font-semibold pt-1">Required Subgroup Size ($n$): {char.subgroupSize} readings</div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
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
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Work Order</label>
                <input
                  type="text"
                  required
                  value={workOrder}
                  onChange={(e) => setWorkOrder(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Shift</label>
                <select
                  value={shift}
                  onChange={(e) => setShift(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                >
                  <option value="Shift 1">Shift 1 (Day)</option>
                  <option value="Shift 2">Shift 2 (Evening)</option>
                  <option value="Shift 3">Shift 3 (Night)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Inspector</label>
                <input
                  type="text"
                  disabled
                  value={currentUser.name}
                  className="w-full bg-slate-100 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-600 cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Readings (comma separated, exactly $n$={char?.subgroupSize || 5})
              </label>
              <input
                type="text"
                required
                value={readingsStr}
                onChange={(e) => setReadingsStr(e.target.value)}
                placeholder="28.01, 27.99, 28.02, 28.00, 28.01"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900 font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 rounded-lg transition shadow flex items-center justify-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Log & Verify Subgroup
            </button>
          </form>
        </div>

        {/* Subgroup Log Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 lg:col-span-2 flex flex-col">
          <h2 className="text-base font-bold text-slate-900 mb-4">Recent Subgroup Measurement Log</h2>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-100 text-slate-700 uppercase font-semibold">
                <tr>
                  <th className="p-3 rounded-l-lg">Timestamp / Lot</th>
                  <th className="p-3">Readings (n)</th>
                  <th className="p-3">Mean (X-bar)</th>
                  <th className="p-3">Range (R)</th>
                  <th className="p-3 rounded-r-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subgroups.slice(-10).reverse().map((sub) => {
                  const p = plans.find(x => x.id === sub.planId);
                  return (
                    <tr key={sub.id} className="hover:bg-slate-50/80 transition">
                      <td className="p-3">
                        <div className="font-semibold text-slate-900">{sub.lotNumber}</div>
                        <div className="text-[11px] text-slate-500">{sub.timestamp} • {sub.shift}</div>
                      </td>
                      <td className="p-3 font-mono text-[11px] text-slate-600">
                        [{sub.readings.join(', ')}]
                      </td>
                      <td className="p-3 font-bold text-slate-900">
                        {sub.mean} {p?.characteristics[0]?.unit}
                      </td>
                      <td className="p-3 font-mono text-slate-600">{sub.range}</td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold ${
                          sub.status === 'PASS' ? 'bg-emerald-100 text-emerald-800' :
                          sub.status === 'WARNING' ? 'bg-amber-100 text-amber-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {sub.status === 'PASS' ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                          {sub.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
