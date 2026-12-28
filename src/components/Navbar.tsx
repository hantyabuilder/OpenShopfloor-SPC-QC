import React from 'react';
import { User, UserRole } from '../types/spc';
import { Activity, ShieldCheck, ClipboardList, BarChart2, AlertOctagon, DollarSign, FileText, Download, Users, RefreshCw } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  onResetData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  setCurrentUser,
  users,
  onResetData,
}) => {
  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: Activity },
    { id: 'plans', name: 'Inspection Plans', icon: ClipboardList },
    { id: 'entry', name: 'Shop-Floor QC Entry', icon: ShieldCheck },
    { id: 'spc', name: 'SPC Control Charts', icon: BarChart2 },
    { id: 'ncr', name: 'NCR & CAPA', icon: AlertOctagon },
    { id: 'copq', name: 'COPQ Ledger', icon: DollarSign },
    { id: 'coa', name: 'Public CoA Lookup', icon: FileText },
    { id: 'reports', name: 'Reports & Exports', icon: Download },
  ];

  return (
    <header className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white font-bold flex items-center justify-center shadow">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="font-bold text-lg tracking-wide flex items-center gap-2">
                OpenShopfloor SPC & QC
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded border border-blue-500/30">v1.0</span>
              </div>
              <div className="text-xs text-slate-400">Statistical Process Control & Quality Management</div>
            </div>
          </div>

          {/* Role Switcher & Reset */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onResetData}
              title="Reset Demo Data"
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition text-xs flex items-center gap-1 border border-slate-700"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Demo</span>
            </button>

            <div className="flex items-center space-x-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              <Users className="w-4 h-4 text-blue-400" />
              <div className="text-xs">
                <div className="text-slate-400 text-[10px]">Active Persona (RBAC):</div>
                <select
                  value={currentUser.id}
                  onChange={(e) => {
                    const u = users.find(x => x.id === e.target.value);
                    if (u) setCurrentUser(u);
                  }}
                  className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
                >
                  {users.map(u => (
                    <option key={u.id} value={u.id} className="bg-slate-800 text-white">
                      {u.name} ({u.role})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 overflow-x-auto py-2 border-t border-slate-800 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
