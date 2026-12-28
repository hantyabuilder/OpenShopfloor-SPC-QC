import React from 'react';
import { InspectionPlan, SubgroupMeasurement, CopqRecord, NcrRecord, LotCertificate } from '../types/spc';
import { generateCoAPDF, generateNcrPDF } from '../utils/pdfExport';
import { Download, FileText, FileSpreadsheet, ShieldCheck } from 'lucide-react';

interface ReportsExportTabProps {
  plans: InspectionPlan[];
  subgroups: SubgroupMeasurement[];
  copqs: CopqRecord[];
  ncrs: NcrRecord[];
  coas: LotCertificate[];
}

export const ReportsExportTab: React.FC<ReportsExportTabProps> = ({
  plans,
  subgroups,
  copqs,
  ncrs,
  coas,
}) => {
  const exportSubgroupsCsv = () => {
    const headers = ['Subgroup ID', 'Lot Number', 'Work Order', 'Shift', 'Inspector', 'Timestamp', 'Readings', 'Mean', 'Range', 'Status'];
    const rows = subgroups.map(s => [
      s.id,
      s.lotNumber,
      s.workOrder,
      s.shift,
      s.inspectorName,
      s.timestamp,
      `"${s.readings.join(';')}"`,
      s.mean,
      s.range,
      s.status
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `inspection_measurements_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportCopqCsv = () => {
    const headers = ['COPQ Number', 'Category', 'Defect Type', 'Lot Number', 'SKU', 'Quantity Affected', 'Unit Cost', 'Total Loss', 'Date'];
    const rows = copqs.map(c => [
      c.copqNumber,
      c.category,
      `"${c.defectType}"`,
      c.lotNumber,
      c.sku,
      c.quantityAffected,
      c.unitCost,
      c.totalLoss,
      c.date
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `copq_ledger_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Download className="w-6 h-6 text-blue-600" />
          Reports, Certificates & Data Exports
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">One-click PDF generation for Certificates of Analysis and NCR reports, plus CSV raw data downloads.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CSV Exports */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
            Raw Data CSV Exports
          </h2>
          <p className="text-xs text-slate-500">Download raw inspection subgroups, measurement readings, and COPQ financial ledgers for offline statistical analysis in Minitab or Excel.</p>
          
          <div className="space-y-3 pt-2">
            <button
              onClick={exportSubgroupsCsv}
              className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-lg p-3 text-left flex justify-between items-center transition"
            >
              <div>
                <div className="font-bold text-slate-900 text-sm">Inspection Measurements CSV</div>
                <div className="text-xs text-slate-500">{subgroups.length} logged subgroups</div>
              </div>
              <Download className="w-4 h-4 text-slate-600" />
            </button>

            <button
              onClick={exportCopqCsv}
              className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-lg p-3 text-left flex justify-between items-center transition"
            >
              <div>
                <div className="font-bold text-slate-900 text-sm">COPQ Financial Ledger CSV</div>
                <div className="text-xs text-slate-500">{copqs.length} cost transactions</div>
              </div>
              <Download className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>

        {/* PDF Document Generation */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Instant PDF Document Generator
          </h2>
          <p className="text-xs text-slate-500">Generate professional, audit-ready PDF Certificates of Analysis and Non-Conformance Reports instantly using <code className="bg-slate-100 px-1 py-0.5 rounded">pdf-lib</code>.</p>

          <div className="space-y-3 pt-2">
            {coas.map(cert => {
              const plan = plans.find(p => p.sku === cert.sku) || plans[0];
              return (
                <div key={cert.lotNumber} className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-slate-900 text-xs">CoA - {cert.lotNumber} ({cert.sku})</div>
                    <div className="text-[11px] text-slate-500">Status: {cert.status} • Cpk: {cert.cpk}</div>
                  </div>
                  <button
                    onClick={() => generateCoAPDF(cert, plan)}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded text-xs font-semibold transition shadow flex items-center gap-1"
                  >
                    <FileText className="w-3.5 h-3.5" /> PDF
                  </button>
                </div>
              );
            })}

            {ncrs.map(ncr => (
              <div key={ncr.id} className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex justify-between items-center">
                <div>
                  <div className="font-bold text-slate-900 text-xs">NCR - {ncr.ncrNumber} ({ncr.sku})</div>
                  <div className="text-[11px] text-slate-500">Severity: {ncr.severity} • {ncr.status}</div>
                </div>
                <button
                  onClick={() => generateNcrPDF(ncr)}
                  className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1.5 rounded text-xs font-semibold transition shadow flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" /> PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
