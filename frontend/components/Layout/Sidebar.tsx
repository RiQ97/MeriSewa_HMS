
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CalendarDays, 
  Stethoscope, 
  MessageSquare, 
  Settings, 
  LogOut,
  Activity,
  Pill,
  ClipboardPlus
} from 'lucide-react';
import { ActiveTab } from '../../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isOpen: boolean;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, onLogout }) => {
  const menuItems = [
    { id: ActiveTab.DASHBOARD, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: ActiveTab.PATIENTS, label: 'Patients', icon: <Users size={20} /> },
    { id: ActiveTab.APPOINTMENTS, label: 'Appointments', icon: <CalendarDays size={20} /> },
    { id: ActiveTab.DOCTORS, label: 'Doctors', icon: <Stethoscope size={20} /> },
    { id: ActiveTab.PRESCRIPTIONS, label: 'Prescriptions', icon: <ClipboardPlus size={20} /> },
    { id: ActiveTab.MESSAGES, label: 'Messages', icon: <MessageSquare size={20} />, badge: 3 },
  ];

  const secondaryItems = [
    { id: ActiveTab.SETTINGS, label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className={`
      fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:inset-auto md:flex md:flex-col
    `}>
      {/* Logo */}
      <div className="flex items-center justify-center h-20 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Activity className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">MeriSewa</span>
        </div>
      </div>

      {/* Main Menu */}
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Main Menu</p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`
              w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group
              ${activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'}
            `}
          >
            <div className="flex items-center gap-3">
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </div>
            {item.badge && (
              <span className={`
                text-xs font-bold px-2 py-0.5 rounded-full
                ${activeTab === item.id ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-600'}
              `}>
                {item.badge}
              </span>
            )}
          </button>
        ))}

        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-8 mb-2">Management</p>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
           <Pill size={20} />
           <span className="font-medium text-sm">Pharmacy</span>
        </button>
        {secondaryItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
              ${activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'}
            `}
          >
            {item.icon}
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Profile/Logout */}
      <div className="p-4 border-t border-slate-100">
        <button 
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-4 py-3 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
