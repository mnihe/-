
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell
} from 'recharts';
import { BrainCircuit, Download, RefreshCw, FileText } from 'lucide-react';
import { Student } from '../types';
import { getAttendanceInsights } from '../services/geminiService';

interface ReportsViewProps {
  students: Student[];
}

const ReportsView: React.FC<ReportsViewProps> = ({ students }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  const statsData = [
    { name: 'الأحد', حضور: 120, غياب: 10 },
    { name: 'الاثنين', حضور: 115, غياب: 15 },
    { name: 'الثلاثاء', حضور: 108, غياب: 22 },
    { name: 'الأربعاء', حضور: 125, غياب: 5 },
    { name: 'الخميس', حضور: 95, غياب: 35 },
  ];

  const pieData = [
    { name: 'حاضر', value: 85, color: '#10b981' },
    { name: 'غائب', value: 8, color: '#ef4444' },
    { name: 'مجاز', value: 4, color: '#3b82f6' },
    { name: 'متاخر', value: 3, color: '#f59e0b' },
  ];

  const generateAIInsight = async () => {
    setLoadingInsight(true);
    const result = await getAttendanceInsights(statsData);
    setInsight(result);
    setLoadingInsight(false);
  };

  useEffect(() => {
    generateAIInsight();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">تحليلات متقدمة</h2>
          <p className="text-slate-500">إحصائيات تفصيلية ومقارنات حضور الطلاب مدعومة بالذكاء الاصطناعي.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-xl font-bold text-slate-700 hover:bg-slate-50">
            <Download size={18} />
            تصدير PDF
          </button>
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700">
            <FileText size={18} />
            تقرير مفصل
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-8">مقارنة الحضور والغياب الأسبوعي</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statsData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                  <Bar dataKey="حضور" fill="#10b981" radius={[6, 6, 0, 0]} barSize={24} />
                  <Bar dataKey="غياب" fill="#ef4444" radius={[6, 6, 0, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-emerald-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-800/50 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-500/20 p-3 rounded-2xl">
                    <BrainCircuit className="text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold">تحليلات مناحي الذكية (AI)</h3>
                </div>
                <button 
                  onClick={generateAIInsight}
                  disabled={loadingInsight}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={loadingInsight ? 'animate-spin' : ''} size={18} />
                </button>
              </div>
              
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm min-h-[120px]">
                {loadingInsight ? (
                  <div className="flex items-center gap-3 animate-pulse">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animation-delay-200"></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animation-delay-400"></div>
                    <span className="text-emerald-200 font-medium">جاري تحليل البيانات...</span>
                  </div>
                ) : (
                  <p className="text-emerald-50 leading-relaxed font-medium">
                    {insight || "اضغط على زر التحديث للحصول على تحليلات الحضور."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6">الحالة العامة للفصل</h3>
            <div className="h-64 flex flex-col items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-4 w-full mt-4">
                {pieData.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                    <span className="text-xs font-bold text-slate-600">{item.name}</span>
                    <span className="text-xs font-extrabold text-slate-800 ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6">الطلاب الأكثر غياباً</h3>
            <div className="space-y-4">
              {students.filter(s => s.totalAbsences > 5).map((s, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800">{s.name}</span>
                    <span className="text-[10px] text-slate-500">{s.className}</span>
                  </div>
                  <span className="bg-rose-100 text-rose-700 text-xs font-black px-3 py-1 rounded-full">
                    {s.totalAbsences} غياب
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsView;
