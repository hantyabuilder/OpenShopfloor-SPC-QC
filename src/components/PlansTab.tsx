import React, { useState } from 'react';
import { InspectionPlan } from '../types/spc';
import { ClipboardList, Plus, Search, ShieldCheck } from 'lucide-react';

interface PlansTabProps {
  plans: InspectionPlan[];
  onAddPlan: (plan: InspectionPlan) => void;
}

export const PlansTab: React.FC<PlansTabProps> = ({ plans, onAddPlan }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New plan form state
  const [sku, setSku] = useState('');
  const [partName, setPartName] = useState('');
  const [operation, setOperation] = useState('');
  const [charName, setCharName] = useState('');
  const [nominal, setNominal] = useState('50.00');
  const [lsl, setLsl] = useState('49.80');
  const [usl, setUsl] = useState('50.20');
  const [unit, setUnit] = useState('mm');
  const [subgroupSize, setSubgroupSize] = useState('5');

  const filteredPlans = plans.filter(p =>
    p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.partName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.operation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sku || !partName || !charName) return;

    const newPlan: InspectionPlan = {
      id: `plan-${Date.now()}`,
      sku,
      partName,
      version: 'v1.0',
      operation: operation || 'CNC Machining',
      active: true,
      createdAt: new Date().toISOString().split('T')[0],
      characteristics: [
        {
          id: `char-${Date.now()}`,
          name: charName,
          type: 'VARIABLE',
          nominal: parseFloat(nominal) || 50,
          lsl: parseFloat(lsl) || 49.8,
          usl: parseFloat(usl) || 50.2,
          unit: unit || 'mm',
          subgroupSize: parseInt(subgroupSize) || 5,
        }
      ]
    };

    onAddPlan(newPlan);
    setIsModalOpen(false);
    setSku('');
    setPartName('');
    setOperation('');
    setCharName('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-xl shadow-sm border border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-blue-600" />
            Inspection Plans & Specification Limits
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Configure dimensional and attribute characteristics with LSL, USL, and subgroup sizes ($n$).</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition shadow flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Inspection Plan
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search by SKU, part name, or operation..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent text-slate-900 focus:outline-none text-sm"
        />
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlans.map((plan) => (
          <div key={plan.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between hover:shadow-md transition">
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded border border-blue-200">
                  {plan.sku}
                </span>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                  {plan.version}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 text-base">{plan.partName}</h3>
              <div className="text-xs text-slate-500 mt-1">Operation: <strong className="text-slate-700">{plan.operation}</strong></div>

              <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Quality Characteristics</div>
                {plan.characteristics.map((char) => (
                  <div key={char.id} className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1">
                    <div className="font-semibold text-slate-900 flex justify-between">
                      <span>{char.name}</span>
                      <span className="text-blue-600 font-bold">n = {char.subgroupSize}</span>
                    </div>
                    <div className="text-slate-600 grid grid-cols-3 gap-1 pt-1">
                      <div>Nom: <strong className="text-slate-900">{char.nominal} {char.unit}</strong></div>
                      <div>LSL: <strong className="text-slate-900">{char.lsl}</strong></div>
                      <div>USL: <strong className="text-slate-900">{char.usl}</strong></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
              <span>Created: {plan.createdAt}</span>
              <span className="text-emerald-600 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Active
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* New Plan Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Create New Inspection Plan</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">SKU Number</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SKU-PART-99"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Operation</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CNC Milling"
                    value={operation}
                    onChange={(e) => setOperation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Part / Assembly Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Titanium Drive Shaft"
                  value={partName}
                  onChange={(e) => setPartName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="pt-2 border-t border-slate-200">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Characteristic Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Outer Diameter"
                  value={charName}
                  onChange={(e) => setCharName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nominal</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={nominal}
                    onChange={(e) => setNominal(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">LSL</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={lsl}
                    onChange={(e) => setLsl(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">USL</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={usl}
                    onChange={(e) => setUsl(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Subgroup ($n$)</label>
                  <input
                    type="number"
                    min="2"
                    max="10"
                    required
                    value={subgroupSize}
                    onChange={(e) => setSubgroupSize(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Unit of Measure</label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm text-slate-900"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition shadow"
                >
                  Save Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
