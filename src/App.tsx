import React, { useState } from 'react';
import { INITIAL_USERS, INITIAL_PLANS, INITIAL_SUBGROUPS, INITIAL_NCRS, INITIAL_COPQS, INITIAL_COAS } from './data/seedData';
import { InspectionPlan, SubgroupMeasurement, NcrRecord, CopqRecord, LotCertificate, User } from './types/spc';
import { Navbar } from './components/Navbar';
import { DashboardTab } from './components/DashboardTab';
import { PlansTab } from './components/PlansTab';
import { InspectionEntryTab } from './components/InspectionEntryTab';
import { SpcChartsTab } from './components/SpcChartsTab';
import { NcrCapaTab } from './components/NcrCapaTab';
import { CopqTab } from './components/CopqTab';
import { PublicCoaTab } from './components/PublicCoaTab';
import { ReportsExportTab } from './components/ReportsExportTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]);

  const [plans, setPlans] = useState<InspectionPlan[]>(INITIAL_PLANS);
  const [subgroups, setSubgroups] = useState<SubgroupMeasurement[]>(INITIAL_SUBGROUPS);
  const [ncrs, setNcrs] = useState<NcrRecord[]>(INITIAL_NCRS);
  const [copqs, setCopqs] = useState<CopqRecord[]>(INITIAL_COPQS);
  const [coas, setCoas] = useState<LotCertificate[]>(INITIAL_COAS);

  const handleResetData = () => {
    if (window.confirm('Reset all shop-floor inspection data to default seed state?')) {
      setPlans(INITIAL_PLANS);
      setSubgroups(INITIAL_SUBGROUPS);
      setNcrs(INITIAL_NCRS);
      setCopqs(INITIAL_COPQS);
      setCoas(INITIAL_COAS);
      alert('Demo data successfully reset.');
    }
  };

  const handleAddPlan = (newPlan: InspectionPlan) => {
    setPlans([newPlan, ...plans]);
    alert('Inspection plan successfully created.');
  };

  const handleAddSubgroup = (newSub: SubgroupMeasurement) => {
    setSubgroups([...subgroups, newSub]);
  };

  const handleAddNcr = (newNcr: NcrRecord) => {
    setNcrs([newNcr, ...ncrs]);
    alert('Non-Conformance Report successfully raised.');
  };

  const handleUpdateNcr = (updatedNcr: NcrRecord) => {
    setNcrs(ncrs.map(n => n.id === updatedNcr.id ? updatedNcr : n));
  };

  const handleAddCopq = (newCopq: CopqRecord) => {
    setCopqs([newCopq, ...copqs]);
    alert('COPQ cost entry successfully logged.');
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans antialiased">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        users={INITIAL_USERS}
        onResetData={handleResetData}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <DashboardTab
            plans={plans}
            subgroups={subgroups}
            ncrs={ncrs}
            copqs={copqs}
            coas={coas}
            currentUser={currentUser}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'plans' && (
          <PlansTab
            plans={plans}
            onAddPlan={handleAddPlan}
          />
        )}
        {activeTab === 'entry' && (
          <InspectionEntryTab
            plans={plans}
            subgroups={subgroups}
            onAddSubgroup={handleAddSubgroup}
            currentUser={currentUser}
          />
        )}
        {activeTab === 'spc' && (
          <SpcChartsTab
            plans={plans}
            subgroups={subgroups}
          />
        )}
        {activeTab === 'ncr' && (
          <NcrCapaTab
            ncrs={ncrs}
            onAddNcr={handleAddNcr}
            onUpdateNcr={handleUpdateNcr}
            currentUser={currentUser}
          />
        )}
        {activeTab === 'copq' && (
          <CopqTab
            copqs={copqs}
            onAddCopq={handleAddCopq}
            currentUser={currentUser}
          />
        )}
        {activeTab === 'coa' && (
          <PublicCoaTab
            coas={coas}
            plans={plans}
          />
        )}
        {activeTab === 'reports' && (
          <ReportsExportTab
            plans={plans}
            subgroups={subgroups}
            copqs={copqs}
            ncrs={ncrs}
            coas={coas}
          />
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-xs border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div>OpenShopfloor SPC & Quality Control System (v1.0) • ISO 9001 / IATF 16949 Compliant</div>
          <div className="flex gap-4">
            <button onClick={() => setActiveTab('coa')} className="hover:text-white transition">Public CoA Lookup</button>
            <button onClick={() => setActiveTab('spc')} className="hover:text-white transition">SPC Control Charts</button>
            <button onClick={() => setActiveTab('ncr')} className="hover:text-white transition">NCR & CAPA</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
