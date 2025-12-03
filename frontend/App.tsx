import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Settings,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  Activity,
  Stethoscope,
  Pill,
  ClipboardList,
  Building2
} from 'lucide-react';
import LoginPage from './components/Auth/LoginPage';
import PatientList from './components/Patients/PatientList';
import { fetchStats, fetchChartData, fetchDepartmentData, fetchRecentPatients, fetchDoctors } from './services/api';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Dashboard Components (Placeholders for now)
const AdminDashboard = ({ stats, chartData, departmentData, recentPatients, availableDoctors, loading }: any) => (
  <div className="space-y-8">
    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat: any, index: number) => (
        <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
              {stat.iconName === 'users' && <Users size={24} />}
              {stat.iconName === 'calendar' && <Calendar size={24} />}
              {stat.iconName === 'bed' && <Activity size={24} />}
              {stat.iconName === 'activity' && <Activity size={24} />}
            </div>
            <span className={`flex items-center text-sm font-medium ${stat.trend >= 0 ? 'text-green-600' : 'text-red-600'} bg-${stat.trend >= 0 ? 'green' : 'red'}-50 px-2 py-1 rounded-lg`}>
              {stat.trend >= 0 ? '+' : ''}{stat.trend}%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">{stat.title}</h3>
          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          <p className="text-xs text-gray-400 mt-1">{stat.trendLabel}</p>
        </div>
      ))}
    </div>

    {/* Charts Section */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-900">Patient Overview</h3>
          <select className="bg-gray-50 border-none text-sm font-medium text-gray-500 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors p-2">
            <option>This Week</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorInpatient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorOutpatient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontSize: '12px', fontWeight: 500 }}
              />
              <Area type="monotone" dataKey="inpatient" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorInpatient)" />
              <Area type="monotone" dataKey="outpatient" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorOutpatient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Departments</h3>
        <div className="h-64 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {departmentData.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="text-3xl font-bold text-gray-900">
              {departmentData.reduce((acc: number, curr: any) => acc + curr.value, 0)}
            </p>
            <p className="text-xs text-gray-500 font-medium">Total Patients</p>
          </div>
        </div>
        <div className="mt-6 space-y-3">
          {departmentData.map((dept: any, index: number) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                <span className="text-sm text-gray-600 font-medium">{dept.name}</span>
              </div>
              <span className="text-sm font-bold text-gray-900">{dept.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Recent Patients & Doctors */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-900">Recent Patients</h3>
          <button className="text-blue-600 text-sm font-semibold hover:text-blue-700">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-100">
                <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Patient Name</th>
                <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Diagnosis</th>
                <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Doctor</th>
                <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentPatients.map((patient: any) => (
                <tr key={patient.id} className="group hover:bg-gray-50 transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img src={patient.imgUrl} alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm" />
                      <span className="font-semibold text-gray-900">{patient.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-gray-600">{patient.diagnosis}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium 
                      ${patient.status === 'Admitted' ? 'bg-purple-50 text-purple-600' :
                        patient.status === 'Recovered' ? 'bg-green-50 text-green-600' :
                          'bg-blue-50 text-blue-600'}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="py-4 text-sm text-gray-600">{patient.doctor}</td>
                  <td className="py-4 text-sm text-gray-500">{patient.admissionDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-900">Available Doctors</h3>
          <button className="text-blue-600 text-sm font-semibold hover:text-blue-700">View All</button>
        </div>
        <div className="space-y-4">
          {availableDoctors.map((doctor: any) => (
            <div key={doctor.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
              <div className="relative">
                <img src={doctor.imgUrl} alt="" className="w-12 h-12 rounded-xl object-cover shadow-sm" />
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white 
                  ${doctor.status === 'Available' ? 'bg-green-500' :
                    doctor.status === 'In Surgery' ? 'bg-red-500' : 'bg-yellow-500'}`}
                />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{doctor.name}</h4>
                <p className="text-xs text-gray-500">{doctor.specialty}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-lg
                ${doctor.status === 'Available' ? 'bg-green-50 text-green-600' :
                  doctor.status === 'In Surgery' ? 'bg-red-50 text-red-600' : 'bg-yellow-50 text-yellow-600'}`}>
                {doctor.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const DoctorDashboard = () => (
  <div className="p-8 text-center">
    <Stethoscope size={64} className="mx-auto text-blue-500 mb-4" />
    <h2 className="text-3xl font-bold text-gray-800">Doctor Dashboard</h2>
    <p className="text-gray-600 mt-2">Manage your patients and appointments here.</p>
  </div>
);

const NurseDashboard = () => (
  <div className="p-8 text-center">
    <Activity size={64} className="mx-auto text-green-500 mb-4" />
    <h2 className="text-3xl font-bold text-gray-800">Nurse Dashboard</h2>
    <p className="text-gray-600 mt-2">Monitor patient vitals and care tasks.</p>
  </div>
);

const PharmacistDashboard = () => (
  <div className="p-8 text-center">
    <Pill size={64} className="mx-auto text-purple-500 mb-4" />
    <h2 className="text-3xl font-bold text-gray-800">Pharmacist Dashboard</h2>
    <p className="text-gray-600 mt-2">Manage prescriptions and inventory.</p>
  </div>
);

const ReceptionistDashboard = () => (
  <div className="p-8 text-center">
    <ClipboardList size={64} className="mx-auto text-orange-500 mb-4" />
    <h2 className="text-3xl font-bold text-gray-800">Receptionist Dashboard</h2>
    <p className="text-gray-600 mt-2">Handle patient registration and scheduling.</p>
  </div>
);

const SuperAdminDashboard = () => (
  <div className="p-8 text-center">
    <Building2 size={64} className="mx-auto text-red-500 mb-4" />
    <h2 className="text-3xl font-bold text-gray-800">Super Admin Dashboard</h2>
    <p className="text-gray-600 mt-2">Manage hospitals and system configuration.</p>
  </div>
);


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  // Data States
  const [stats, setStats] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [departmentData, setDepartmentData] = useState([]);
  const [recentPatients, setRecentPatients] = useState([]);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleLogin = (userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
    fetchDashboardData();
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setStats([]);
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsData, chartDataRes, deptData, patients, doctors] = await Promise.all([
        fetchStats(),
        fetchChartData(),
        fetchDepartmentData(),
        fetchRecentPatients(),
        fetchDoctors()
      ]);

      setStats(statsData);
      setChartData(chartDataRes);
      setDepartmentData(deptData);
      setRecentPatients(patients);
      setAvailableDoctors(doctors);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderDashboard = () => {
    const role = user?.activeRole;

    switch (role) {
      case 'SUPER_ADMIN':
        return <SuperAdminDashboard />;
      case 'HOSPITAL_ADMIN':
        return <AdminDashboard
          stats={stats}
          chartData={chartData}
          departmentData={departmentData}
          recentPatients={recentPatients}
          availableDoctors={availableDoctors}
          loading={loading}
        />;
      case 'DOCTOR':
        return <DoctorDashboard />;
      case 'NURSE':
        return <NurseDashboard />;
      case 'PHARMACIST':
        return <PharmacistDashboard />;
      case 'RECEPTIONIST':
        return <ReceptionistDashboard />;
      default:
        return <div className="p-8 text-center text-red-500">Unknown Role</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-100 transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'w-72' : 'w-20'} lg:relative`}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center gap-4">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            {isSidebarOpen && (
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">MeriSewa</h1>
                <p className="text-xs text-gray-500 font-medium">Hospital Management</p>
              </div>
            )}
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {[
              { name: 'Dashboard', icon: LayoutDashboard },
              { name: 'Patients', icon: Users },
              { name: 'Appointments', icon: Calendar },
              { name: 'Settings', icon: Settings },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group
                  ${activeTab === item.name
                    ? 'bg-blue-50 text-blue-600 shadow-sm'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
              >
                <item.icon size={22} className={`transition-colors ${activeTab === item.name ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                {isSidebarOpen && <span className="font-semibold text-sm">{item.name}</span>}
                {activeTab === item.name && isSidebarOpen && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600" />
                )}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-100">
            <div className={`bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 ${!isSidebarOpen && 'hidden'}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <Activity size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-900">System Status</p>
                  <p className="text-[10px] text-blue-600 font-medium">All systems operational</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="mt-4 w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors group"
            >
              <LogOut size={20} className="group-hover:scale-110 transition-transform" />
              {isSidebarOpen && <span className="font-semibold text-sm">Sign Out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
          <div className="px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
              >
                {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{activeTab}</h2>
                <p className="text-sm text-gray-500">Welcome back, {user?.firstName} ({user?.activeRole?.replace('_', ' ')})</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-100 focus-within:ring-2 focus-within:ring-blue-100 transition-all w-64">
                <Search size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients, doctors..."
                  className="bg-transparent border-none outline-none text-sm ml-3 w-full placeholder-gray-400 text-gray-900"
                />
              </div>

              <button className="relative p-2.5 hover:bg-gray-50 rounded-xl transition-colors text-gray-500">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-bold text-gray-900">{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs text-gray-500 font-medium">{user?.activeRole?.replace('_', ' ')}</p>
                </div>
                <img
                  src={`https://ui-avatars.com/api/?name=${user?.firstName}+${user?.lastName}&background=0D8ABC&color=fff`}
                  alt="Profile"
                  className="w-10 h-10 rounded-xl border-2 border-white shadow-sm"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'Dashboard' && renderDashboard()}
            {activeTab === 'Patients' && <PatientList />}
            {activeTab !== 'Dashboard' && activeTab !== 'Patients' && (
              <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-300">Module Under Construction</h2>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* AI Assistant Button - Temporarily Disabled */}
      {/* <button
        onClick={() => setIsAIModalOpen(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-full shadow-2xl hover:shadow-blue-500/30 hover:scale-110 transition-all duration-300 z-50 group"
      >
        <div className="absolute inset-0 bg-white rounded-full opacity-20 group-hover:animate-ping"></div>
        <Activity size={28} />
      </button> */}

      {/* AI Assistant Modal */}
      {/* <AIAssistantModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        dashboardData={{ stats, recentPatients }}
      /> */}
    </div>
  );
}

export default App;
