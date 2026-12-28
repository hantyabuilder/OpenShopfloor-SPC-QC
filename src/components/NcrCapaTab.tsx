import React, { useState } from 'react';
import { NcrRecord, User, NcrSeverity, NcrStatus, DispositionType } from '../types/spc';
import { generateNcrPDF } from '../utils/pdfExport';
import { AlertOctagon, Plus, FileText, CheckCircle2, Search, ArrowRight } from 'lucide-react';

interface NcrCapaTabProps {
  ncrs: NcrRecord[];
  onAddNcr: (ncr: NcrRecord) => void;
  onUpdateNcr: (ncr: NcrRecord) => void;
  currentUser: User;
}

export const NcrCapaTab: React.FC<NcrCapaTabProps> = ({
  ncrs,
  onAddNcr,
  onUpdateNcr,
  currentUser,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNcr, setSelectedNcr] = useState<NcrRecord | null>(null);

  // New NCR form
  const [lotNumber, setLotNumber] = useState('LOT-2026-006');
  const [sku, setSku] = useState('SKU-BRAKE-402');
  const [partName, setPartName] = useState('Ventilated Automotive Brake Rotor');
  const [defectCode, setDefectCode] = useState('DEF-DIM-01');
  const [defectDescription, setDefectDescription] = useState('Face thickness exceeded USL due to tool wear.');
  const [severity, setSeverity] = useState<NcrSeverity>('MAJOR');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newNcr: NcrRecord = {
      id: `ncr-${Date.now()}`,
      ncrNumber: `NCR-2026-00${ncrs.length + 1}`,
      lotNumber,
      sku,
      partName,
      defectCode,
      defectDescription,
      severity,
      status: 'INVESTIGATING',
      reportedBy: currentUser.name,
      assignedTo: 'Dr. Carol Vance',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      fiveWhy: {
        problemStatement: defectDescription,
        why1: 'Initial observation during shop-floor inspection.',
        why2: 'Pending investigation analysis.',
        why3: '',
        why4: '',
        why5: '',
        rootCause: 'Pending root cause verification.',
      },
      capaAction: '',
      disposition: 'REWORK',
    };

    onAddNcr(newNcr);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <AlertOctagon className="w-6 h-6 text-amber-600" />
            Non-Conformance Reports (NCR) & CAPA Workflows
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Quarantine affected lots, conduct 5-Why root-cause investigation, and track Corrective & Preventive Actions.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition shadow flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Raise New NCR
        </button>
      </div>

      {/* NCR Cards Grid */}
      <div className="grid grid-cols-1 gap-4">
        {ncrs.map((ncr) => (
          <div key={ncr.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2.5">
                <span className="font-bold text-slate-900 text-base">{ncr.ncrNumber}</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                  ncr.severity === 'CRITICAL' ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-amber-100 text-amber-700 border border-amber-200'
                }`}>
                  {ncr.severity}
                </span>
                <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded font-medium">{ncr.status}</span>
                <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded font-medium">Disposition: {ncr.disposition}</span>
              </div>

              <div className="text-sm text-slate-800">
                <strong>{ncr.sku}</strong> ({ncr.partName}) • Lot: <strong className="text-slate-900">{ncr.lotNumber}</strong>
              </div>
              <div className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <strong>Defect:</strong> [{ncr.defectCode}] {ncr.defectDescription}
              </div>

              <div className="text-xs text-slate-500 flex items-center gap-4">
                <span>Reported By: {ncr.reportedBy}</span>
                <span>Assigned To: {ncr.assignedTo}</span>
                <span>Created: {ncr.createdAt}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSelectedNcr(ncr)}
                className="bg-slate-800 hover:bg-slate-700 text-white px-3.5 py-2 rounded-lg text-xs font-semibold transition shadow flex items-center gap-1.5"
              >
                <Search className="w-3.5 h-3.5" /> 5-Why / CAPA
              </button>
              <button
                onClick={() => generateNcrPDF(ncr)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 border border-slate-300"
              >
                <FileText className="w-3.5 h-3.5 text-blue-600" /> Export PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 5-Why / CAPA Detail Modal */}
      {selectedNcr && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded">{selectedNcr.ncrNumber}</span>
                <h2 className="text-lg font-bold text-slate-900 mt-1">5-Why Root-Cause Investigation & CAPA</h2>
              </div>
              <button
                onClick={() => setSelectedNcr(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div className="font-bold text-slate-900 mb-1">Problem Statement:</div>
                <div className="text-slate-700">{selectedNcr.fiveWhy.problemStatement}</div>
              </div>

              <div className="space-y-2">
                <div className="font-bold text-slate-900">5-Why Iterations:</div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 bg-slate-50 p-2 rounded border"><span className="font-bold text-blue-600">Why 1:</span> {selectedNcr.fiveWhy.why1}</div>
                  <div className="flex items-center gap-2 bg-slate-50 p-2 rounded border"><span className="font-bold text-blue-600">Why 2:</span> {selectedNcr.fiveWhy.why2}</div>
                  <div className="flex items-center gap-2 bg-slate-50 p-2 rounded border"><span className="font-bold text-blue-600">Why 3:</span> {selectedNcr.fiveWhy.why3 || 'N/A'}</div>
                  <div className="flex items-center gap-2 bg-slate-50 p-2 rounded border"><span className="font-bold text-blue-600">Why 4:</span> {selectedNcr.fiveWhy.why4 || 'N/A'}</div>
                  <div className="flex items-center gap-2 bg-slate-50 p-2 rounded border"><span className="font-bold text-blue-600">Why 5:</span> {selectedNcr.fiveWhy.why5 || 'N/A'}</div>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                <div className="font-bold text-blue-900 mb-1">Identified Root Cause:</div>
                <div className="text-blue-800 font-medium">{selectedNcr.fiveWhy.rootCause}</div>
              </div>

              <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
                <div className="font-bold text-amber-900 mb-1">Corrective & Preventive Action (CAPA):</div>
                <div className="text-amber-800">{selectedNcr.capaAction || 'No CAPA action recorded yet.'}</div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  onClick={() => setSelectedNcr(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New NCR Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Raise Non-Conformance Report (NCR)</h2>
            <form onSubmit={handleCreate} className="space-y-4">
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
                  <label className="block text-xs font-semibold text-slate-700 mb-1">SKU Number</label>
                  <input
                    type="text"
                    required
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Part Name</label>
                <input
                  type="text"
                  required
                  value={partName}
                  onChange={(e) => setPartName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Defect Code</label>
                  <input
                    type="text"
                    required
                    value={defectCode}
                    onChange={(e) => setDefectCode(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Severity</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as NcrSeverity)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  >
                    <option value="MINOR">Minor</option>
                    <option value="MAJOR">Major</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Defect Description</label>
                <textarea
                  required
                  rows={3}
                  value={defectDescription}
                  onChange={(e) => setDefectDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                />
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
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-lg transition shadow"
                >
                  Submit NCR
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
