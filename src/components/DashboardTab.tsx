import React from 'react';
import { InspectionPlan, SubgroupMeasurement, NcrRecord, CopqRecord, LotCertificate, User } from '../types/spc';
import { ShieldCheck, AlertTriangle, AlertOctagon, DollarSign, Activity, CheckCircle2, XCircle, ArrowUpRight } from 'lucide-react';

interface DashboardTabProps {
  plans: InspectionPlan[];
  subgroups: SubgroupMeasurement[];
  ncrs: NcrRecord[];
  copqs: CopqRecord[];
  coas: LotCertificate[];
  currentUser: User;
  onNavigate: (tab: string) => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  plans,
  subgroups,
  ncrs,
  copqs,
  coas,
  currentUser,
  onNavigate,
}) => {
  const totalSubgroups = subgroups.length;
  const passSubgroups = subgroups.filter(s => s.status === 'PASS').length;
  const passRate = totalSubgroups > 0 ? (passSubgroups / totalSubgroups) * 100 : 100;

  const oosHolds = subgroups.filter(s => s.status === 'OOS_HOLD' || s.status === 'FAIL');
  const openNcrs = ncrs.filter(n => n.status !== 'CLOSED');
  const totalCopqLoss = copqs.reduce((acc, curr) => acc + curr.totalLoss, 0);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-xl p-6 text-white shadow-lg border border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2.5 py-0.5 rounded-full border border-emerald-500/35 font-medium">
                Live Production Active
              </span>
              <span className="text-slate-400 text-xs">• ISO 9001 / IATF 16949 Compliant Engine</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Shop-Floor Quality Control & SPC Command Center</h1>
            <p className="text-slate-300 text-sm mt-1">
              Welcome back, <strong className="text-white">{currentUser.name}</strong> ({currentUser.role}). Monitoring active manufacturing cells, control limits, and CAPA workflows.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onNavigate('entry')}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition shadow flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Log Inspection
            </button>
            <button
              onClick={() => onNavigate('spc')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2.5 rounded-lg text-sm font-semibold transition border border-slate-700 flex items-center gap-2"
            >
              <Activity className="w-4 h-4 text-blue-400" />
              View SPC Charts
            </button>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Subgroup Pass Rate</div>
            <div className="text-3xl font-bold text-slate-900 mt-1">{passRate.toFixed(1)}%</div>
            <div className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {passSubgroups} of {totalSubgroups} subgroups passed
            </div>
          </div>
          <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600 border border-emerald-100">
            <ShieldCheck className="w-8 h-8" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active OOS / Holds</div>
            <div className="text-3xl font-bold text-red-600 mt-1">{oosHolds.length}</div>
            <div className="text-xs text-red-500 font-medium mt-1 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              Requires engineering review
            </div>
          </div>
          <div className="bg-red-50 p-3 rounded-xl text-red-600 border border-red-100">
            <XCircle className="w-8 h-8" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Open NCRs & CAPAs</div>
            <div className="text-3xl font-bold text-amber-600 mt-1">{openNcrs.length}</div>
            <div className="text-xs text-amber-600 font-medium mt-1 flex items-center gap-1">
              <AlertOctagon className="w-3.5 h-3.5" />
              Pending 5-Why investigation
            </div>
          </div>
          <div className="bg-amber-50 p-3 rounded-xl text-amber-600 border border-amber-100">
            <AlertOctagon className="w-8 h-8" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total COPQ Loss</div>
            <div className="text-3xl font-bold text-slate-900 mt-1">${totalCopqLoss.toLocaleString()}</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Scrap, rework & downtime</div>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl text-blue-600 border border-blue-100">
            <DollarSign className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Out-of-Spec / OOS Holds */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              Active Out-of-Spec & Quarantine Holds
            </h2>
            <button
              onClick={() => onNavigate('spc')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              View Charts <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          {oosHolds.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm">No active out-of-spec holds detected. All cells operating normally.</div>
          ) : (
            <div className="space-y-3">
              {oosHolds.map((sub) => {
                const plan = plans.find(p => p.id === sub.planId);
                return (
                  <div key={sub.id} className="p-3.5 bg-red-50/60 border border-red-200 rounded-lg flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-red-900 text-sm">{sub.lotNumber}</span>
                        <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded font-medium">{sub.status}</span>
                      </div>
                      <div className="text-xs text-slate-600 mt-1">
                        {plan?.partName} ({plan?.sku}) • Shift: {sub.shift} • Mean: <strong className="text-slate-900">{sub.mean}</strong>
                      </div>
                      {sub.nelsonViolations.length > 0 && (
                        <div className="text-[11px] text-red-600 font-medium mt-1">
                          ⚠️ {sub.nelsonViolations[0]}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => onNavigate('ncr')}
                      className="bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 rounded text-xs font-semibold transition"
                    >
                      Raise NCR
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent NCRs & CAPAs */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-amber-500" />
              Recent Non-Conformance Reports (NCR)
            </h2>
            <button
              onClick={() => onNavigate('ncr')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              Manage NCRs <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {ncrs.map((ncr) => (
              <div key={ncr.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900 text-sm">{ncr.ncrNumber}</span>
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                      ncr.severity === 'CRITICAL' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {ncr.severity}
                    </span>
                    <span className="text-xs bg-slate-200 text-slate-700 px-2 py-0.5 rounded">{ncr.status}</span>
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    {ncr.sku} • {ncr.defectDescription}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                    {ncr.disposition}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inspection Plans Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-900">Active Shop-Floor Inspection Plans ({plans.length})</h2>
          <button
            onClick={() => onNavigate('plans')}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
          >
            View All Plans <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div key={plan.id} className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 hover:bg-white transition shadow-sm">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">{plan.sku}</span>
                <span className="text-xs text-slate-500">{plan.operation}</span>
              </div>
              <h3 className="font-bold text-slate-900 text-sm mt-2">{plan.partName}</h3>
              <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                <div>Characteristics: {plan.characteristics.length} specs</div>
                <div>Subgroup Size ($n$): {plan.characteristics[0]?.subgroupSize || 5}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
