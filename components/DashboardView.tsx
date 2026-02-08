
import React from 'react';
import { Users, UserMinus, GraduationCap, TrendingUp } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { Student } from '../types';

interface DashboardViewProps {
  students: Student[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ students }) => {
  const data = [
    { name: 'أسبوع 1', attendance: 85 },
    { name: 'أسبوع 2', attendance: 88 },
    { name: 'أسبوع 3', attendance: 92 },
    { name: 'أسبوع 4', attendance: 90 },
    { name: 'أسبوع 5', attendance: 94 },
    { name: 'أسبوع 6', attendance: 89 },
  ];

  const classData = [
    { name: 'شعبة أ', count: 45, color: '#10b981' },
    { name: 'شعبة ب', count: 38, color: '#3b82f6' },
    { name: 'شعبة ج', count: 52, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Banner */}
      <div className="relative h-64 rounded-3xl overflow-hidden shadow-2xl group">
        <img 
          src="https://picsum.photos/1200/400?university-students" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          alt="University"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-slate-900/90 to-transparent flex flex-col justify-center px-12 text-white">
          <h2 className="text-4xl font-extrabold mb-4">أهلاً بك في منصة مناحي</h2>
          <p className="text-lg text-slate-200 max-w-lg leading-relaxed">نظامك المتكامل لإدارة الحضور والمحاضرات بأحدث التقنيات الذكية والتحليلات البيانية.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'إجمالي الطلاب', value: '1,248', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'إجمالي الشعب', value: '24', icon: GraduationCap, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'متوسط الحضور السنوي', value: '88%', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'غيابات اليوم', value: '42', icon: UserMinus, color: 'text-rose-600', bg: 'bg-rose-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-md transition-all">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
            </div>
            <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-800">معدل الحضور الشهري</h3>
            <select className="bg-slate-50 border-none text-sm font-medium px-4 py-2 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none">
              <option>الفصل الدراسي الأول</option>
              <option>الفصل الدراسي الثاني</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAttend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorAttend)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-8">توزيع الطلاب حسب الشعب</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {classData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
