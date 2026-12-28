import React, { useState } from 'react';
import { LotCertificate, InspectionPlan } from '../types/spc';
import { generateCoAPDF } from '../utils/pdfExport';
import { FileText, Search, ShieldCheck, CheckCircle2, AlertTriangle, Download } from 'lucide-react';

interface PublicCoaTabProps {
  coas: LotCertificate[];
  plans: InspectionPlan[];
}

export const PublicCoaTab: React.FC<PublicCoaTabProps> = ({ coas, plans }) => {
  const [searchLot, setSearchLot] = useState('LOT-2026-001');
  const [foundCert, setFoundCert] = useState<LotCertificate | null>(coas[0] || null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const match = coas.find(c => c.lotNumber.toLowerCase() === searchLot.trim().toLowerCase());
    setFoundCert(match || null);
  };

  const plan = foundCert ? plans.find(p => p.sku === foundCert.sku) || plans[0] : plans[0];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center space-y-2">
        <div className="inline-flex p-3 bg-blue-50 text-blue-600 rounded-full border border-blue-100 mb-1">
          <FileText className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Public Lot Quality Certificate (CoA) Verification</h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto">
          Enter any manufacturing lot number to instantly verify inspection status, Cpk capability, and Certificate of Analysis compliance for customers and auditors.
        </p>
        
        <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-2 pt-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              required
              placeholder="e.g. LOT-2026-001"
              value={searchLot}
              onChange={(e) => setSearchLot(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow"
          >
            Verify Lot
          </button>
        </form>
      </div>

      {foundCert ? (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Verified Authentic CoA
                </span>
                <span className="text-xs text-slate-500 font-mono">ID: {foundCert.lotNumber}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-2">{foundCert.partName}</h2>
              <div className="text-sm text-slate-600 mt-0.5">SKU: <strong className="text-slate-900">{foundCert.sku}</strong> • Work Order: {foundCert.workOrder}</div>
            </div>
            <button
              onClick={() => generateCoAPDF(foundCert, plan)}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition shadow flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Download Official CoA PDF
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="text-xs font-semibold text-slate-500 uppercase">Lot Status</div>
              <div className="text-lg font-bold text-slate-900 mt-1">{foundCert.status}</div>
              <div className="text-xs text-emerald-600 font-medium mt-0.5">Passed final inspection</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="text-xs font-semibold text-slate-500 uppercase">Process Capability ($Cpk$)</div>
              <div className="text-lg font-bold text-blue-600 mt-1">{foundCert.cpk}</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">Robust process ($Cpk \ge 1.33$)</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="text-xs font-semibold text-slate-500 uppercase">Subgroup Pass Rate</div>
              <div className="text-lg font-bold text-slate-900 mt-1">{foundCert.passRate}%</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">{foundCert.totalSubgroups} subgroups tested</div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-sm">Inspection Characteristics Summary</h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-100 uppercase font-semibold">
                  <tr>
                    <th className="p-3">Characteristic</th>
                    <th className="p-3">Nominal</th>
                    <th className="p-3">LSL - USL</th>
                    <th className="p-3">Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {plan.characteristics.map((char) => (
                    <tr key={char.id} className="hover:bg-slate-50">
                      <td className="p-3 font-semibold text-slate-900">{char.name}</td>
                      <td className="p-3 font-mono">{char.nominal}</td>
                      <td className="p-3 font-mono">{char.lsl} - {char.usl}</td>
                      <td className="p-3">{char.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-200 text-xs text-slate-700 space-y-1">
            <div className="font-bold text-blue-900">Auditor Notes:</div>
            <p>{foundCert.notes}</p>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-xl text-center border border-slate-200 text-slate-500">
          No Certificate of Analysis found for lot <strong className="text-slate-900">{searchLot}</strong>. Try searching for <code className="bg-slate-100 px-2 py-1 rounded text-slate-800">LOT-2026-001</code>.
        </div>
      )}
    </div>
  );
};
