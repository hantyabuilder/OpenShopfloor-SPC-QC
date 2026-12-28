import React, { useState } from 'react';
import { InspectionPlan, SubgroupMeasurement } from '../types/spc';
import { calculateControlLimits, calculateCapabilityIndices, checkNelsonRules } from '../utils/spcMath';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { BarChart2, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';

interface SpcChartsTabProps {
  plans: InspectionPlan[];
  subgroups: SubgroupMeasurement[];
}

export const SpcChartsTab: React.FC<SpcChartsTabProps> = ({ plans, subgroups }) => {
  const [selectedPlanId, setSelectedPlanId] = useState(plans[1]?.id || plans[0]?.id || '');
  const selectedPlan = plans.find(p => p.id === selectedPlanId) || plans[0];
  const char = selectedPlan?.characteristics[0];

  const planSubgroups = subgroups.filter(s => s.planId === selectedPlanId);
  const limits = calculateControlLimits(planSubgroups, char?.subgroupSize || 5);
  const capability = calculateCapabilityIndices(planSubgroups, char?.usl || 10, char?.lsl || 0, char?.subgroupSize || 5);
  const nelsonViolations = checkNelsonRules(planSubgroups, limits);

  const chartData = planSubgroups.map((sub, index) => ({
    index: index + 1,
    lotNumber: sub.lotNumber,
    mean: sub.mean,
    range: sub.range,
    ucl: limits.xBarUcl,
    lcl: limits.xBarLcl,
    center: limits.xBarCenter,
    rUcl: limits.rUcl,
    rCenter: limits.rCenter,
  }));

  return (
    <div className="space-y-6">
      {/* Header & Plan Selector */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BarChart2 className="w-6 h-6 text-blue-600" />
            SPC X-bar & R Control Charts & Process Capability
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Real-time statistical process control limits, Nelson rule checks, and $Cp / Cpk$ indices.</p>
        </div>
        <div className="w-full sm:w-72">
          <select
            value={selectedPlanId}
            onChange={(e) => setSelectedPlanId(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
          >
            {plans.map(p => (
              <option key={p.id} value={p.id}>{p.sku} - {p.partName}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Capability & Limits Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Process Capability ($Cp$)</div>
          <div className="text-3xl font-bold text-slate-900 mt-1">{capability.cp}</div>
          <div className={`text-xs font-medium mt-1 ${capability.cp >= 1.33 ? 'text-emerald-600' : 'text-amber-600'}`}>
            {capability.cp >= 1.33 ? '✓ Capable process (Cp ≥ 1.33)' : '⚠️ Low capability (Cp < 1.33)'}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Process Capability Index ($Cpk$)</div>
          <div className="text-3xl font-bold text-blue-600 mt-1">{capability.cpk}</div>
          <div className={`text-xs font-medium mt-1 ${capability.cpk >= 1.33 ? 'text-emerald-600' : 'text-amber-600'}`}>
            {capability.cpk >= 1.33 ? '✓ Centered & capable (Cpk ≥ 1.33)' : '⚠️ Process off-center'}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Performance Index ($Ppk$)</div>
          <div className="text-3xl font-bold text-slate-900 mt-1">{capability.ppk}</div>
          <div className="text-xs text-slate-500 font-medium mt-1">Overall process performance</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Specification Limits</div>
          <div className="text-lg font-bold text-slate-900 mt-1">
            LSL: {char?.lsl} | USL: {char?.usl} {char?.unit}
          </div>
          <div className="text-xs text-slate-500 font-medium mt-1">Nominal Target: {char?.nominal}</div>
        </div>
      </div>

      {/* Nelson Rules Warning Banner */}
      {nelsonViolations.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-red-900">Statistical Process Control Alert: Nelson Rule Violation</h3>
            <ul className="text-xs text-red-700 mt-1 list-disc list-inside space-y-0.5">
              {nelsonViolations.map((v, idx) => (
                <li key={idx}>{v}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* X-bar Control Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">X-bar Control Chart (Subgroup Means)</h2>
            <p className="text-xs text-slate-500">Centerline (X-double-bar) = {limits.xBarCenter.toFixed(3)} | UCL = {limits.xBarUcl.toFixed(3)} | LCL = {limits.xBarLcl.toFixed(3)}</p>
          </div>
          <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded border border-blue-200 font-semibold">
            Subgroup Size n = {char?.subgroupSize || 5}
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="index" stroke="#64748b" fontSize={12} />
              <YAxis domain={['auto', 'auto']} stroke="#64748b" fontSize={12} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 text-white p-3 rounded-lg shadow-lg text-xs space-y-1">
                        <div className="font-bold">Subgroup #{data.index} ({data.lotNumber})</div>
                        <div>Mean (X-bar): <strong>{data.mean}</strong></div>
                        <div>UCL: {data.ucl.toFixed(3)}</div>
                        <div>Center: {data.center.toFixed(3)}</div>
                        <div>LCL: {data.lcl.toFixed(3)}</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ReferenceLine y={limits.xBarUcl} stroke="#ef4444" strokeDasharray="5 5" label={{ value: 'UCL', fill: '#ef4444', fontSize: 10 }} />
              <ReferenceLine y={limits.xBarCenter} stroke="#3b82f6" strokeDasharray="3 3" label={{ value: 'Center', fill: '#3b82f6', fontSize: 10 }} />
              <ReferenceLine y={limits.xBarLcl} stroke="#ef4444" strokeDasharray="5 5" label={{ value: 'LCL', fill: '#ef4444', fontSize: 10 }} />
              <Line type="monotone" dataKey="mean" stroke="#2563eb" strokeWidth={2} dot={{ r: 4, fill: '#2563eb' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* R (Range) Control Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">R (Range) Control Chart (Subgroup Variability)</h2>
            <p className="text-xs text-slate-500">Centerline (R-bar) = {limits.rCenter.toFixed(3)} | R-UCL = {limits.rUcl.toFixed(3)}</p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="index" stroke="#64748b" fontSize={12} />
              <YAxis domain={[0, 'auto']} stroke="#64748b" fontSize={12} />
              <Tooltip />
              <ReferenceLine y={limits.rUcl} stroke="#ef4444" strokeDasharray="5 5" label={{ value: 'R-UCL', fill: '#ef4444', fontSize: 10 }} />
              <ReferenceLine y={limits.rCenter} stroke="#10b981" strokeDasharray="3 3" label={{ value: 'R-Center', fill: '#10b981', fontSize: 10 }} />
              <Line type="monotone" dataKey="range" stroke="#10b981" strokeWidth={2} dot={{ r: 4, fill: '#10b981' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
