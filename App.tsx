
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  UserCheck, 
  Users, 
  CalendarDays, 
  BarChart3, 
  LogOut,
  Bell,
  Search,
  PlusCircle,
  Menu,
  X
} from 'lucide-react';
import { ViewType, Student, Lecture } from './types';
import { MOCK_STUDENTS, MOCK_LECTURES } from './constants';
import DashboardView from './components/DashboardView';
import AttendanceView from './components/AttendanceView';
import StudentListView from './components/StudentListView';
import ScheduleView from './components/ScheduleView';
import ReportsView from './components/ReportsView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navigation = [
    { id: 'dashboard', name: 'الصفحة الرئيسية', icon: LayoutDashboard },
    { id: 'attendance', name: 'تسجيل الحضور', icon: UserCheck },
    { id: 'students', name: 'إجمالي الطلاب', icon: Users },
    { id: 'schedule', name: 'جدول المحاضرات', icon: CalendarDays },
    { id: 'reports', name: 'التقارير والإحصائيات', icon: BarChart3 },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardView students={students} />;
      case 'attendance': return <AttendanceView students={students} />;
      case 'students': return <StudentListView students={students} setStudents={setStudents} />;
      case 'schedule': return <ScheduleView />;
      case 'reports': return <ReportsView students={students} />;
      default: return <DashboardView students={students} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden" dir="rtl">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-white transition-all duration-300 flex flex-col z-50`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-xl">م</div>
          {isSidebarOpen && <span className="font-bold text-2xl tracking-tight">مناحي</span>}
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentView === item.id 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={20} />
                {isSidebarOpen && <span className="font-medium">{item.name}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all">
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium">تسجيل الخروج</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-sm z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-bold text-slate-800">
              {navigation.find(n => n.id === currentView)?.name}
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-full w-64">
              <Search size={18} className="text-slate-400" />
              <input 
                type="text" 
                placeholder="بحث عن طالب..." 
                className="bg-transparent border-none focus:outline-none px-2 w-full text-sm"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-all">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="flex items-center gap-3 border-r pr-6 mr-2">
                <div className="text-left hidden lg:block">
                  <p className="text-sm font-bold text-slate-800">د. عبدالله منصور</p>
                  <p className="text-xs text-slate-500">أستاذ جامعي</p>
                </div>
                <img 
                  src="https://picsum.photos/40/40?random=1" 
                  className="w-10 h-10 rounded-full border-2 border-emerald-500 object-cover" 
                  alt="Avatar"
                />
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
