
import React, { useState } from 'react';
import { Calendar, Clock, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOCK_LECTURES } from '../constants';

const ScheduleView: React.FC = () => {
  const [view, setView] = useState<'يومي' | 'أسبوعي' | 'شهري'>('يومي');

  const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-slate-100 gap-4">
        <div className="flex bg-slate-100 p-1.5 rounded-2xl">
          {['يومي', 'أسبوعي', 'شهري', 'سنوي'].map((v) => (
            <button
              key={v}
              onClick={() => setView(v as any)}
              className={`px-8 py-2 rounded-xl text-sm font-bold transition-all ${
                view === v ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-100 rounded-full"><ChevronRight size={20}/></button>
          <span className="font-bold text-slate-800">الأحد، 24 مايو 2024</span>
          <button className="p-2 hover:bg-slate-100 rounded-full"><ChevronLeft size={20}/></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          {MOCK_LECTURES.map((lecture) => (
            <div key={lecture.id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8 group hover:border-emerald-200 transition-all">
              <div className="bg-emerald-50 text-emerald-600 p-6 rounded-3xl flex flex-col items-center justify-center min-w-[120px] group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <span className="text-sm font-bold opacity-80 uppercase tracking-tighter mb-1">{lecture.day}</span>
                <span className="text-2xl font-black">{lecture.startTime}</span>
              </div>
              <div className="flex-1 space-y-3 text-center md:text-right">
                <h3 className="text-2xl font-extrabold text-slate-800">{lecture.subject}</h3>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-500">
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-emerald-500" />
                    <span className="font-bold">{lecture.className}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={18} className="text-emerald-500" />
                    <span className="font-bold">{lecture.startTime} - {lecture.endTime}</span>
                  </div>
                </div>
              </div>
              <button className="bg-slate-50 text-slate-700 px-6 py-3 rounded-2xl font-bold hover:bg-slate-100 transition-all">
                فتح التحضير
              </button>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4 border-b pb-4">ملاحظات المحاضرات</h4>
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-2xl border-r-4 border-amber-400">
                <p className="text-sm text-amber-800 font-medium leading-relaxed">تذكير: عقد اختبار قصير لشعبة أ خلال محاضرة الاثنين.</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-2xl border-r-4 border-blue-400">
                <p className="text-sm text-blue-800 font-medium leading-relaxed">تجهيز المعامل العملية ليوم الثلاثاء.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleView;
