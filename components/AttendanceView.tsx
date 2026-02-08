
import React, { useState } from 'react';
import { Mic, MicOff, Search, Save, CheckCircle2 } from 'lucide-react';
import { Student, AttendanceStatus } from '../types';
import { STATUS_COLORS, CLASSES } from '../constants';
import { parseVoiceAttendance } from '../services/geminiService';

interface AttendanceViewProps {
  students: Student[];
}

const AttendanceView: React.FC<AttendanceViewProps> = ({ students }) => {
  const [selectedClass, setSelectedClass] = useState(CLASSES[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({});
  const [notification, setNotification] = useState<string | null>(null);

  const filteredStudents = students.filter(s => s.className === selectedClass);

  const toggleStatus = (studentId: string, status: AttendanceStatus) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const startVoiceRecording = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('متصفحك لا يدعم التعرف على الكلام.');
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.continuous = false;

    recognition.onstart = () => setIsRecording(true);
    recognition.onend = () => setIsRecording(false);

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      console.log('Voice result:', transcript);
      
      const parsed = await parseVoiceAttendance(transcript);
      if (parsed) {
        const newAttendance = { ...attendance };
        parsed.forEach((item: any) => {
          const student = students.find(s => s.name.includes(item.name));
          if (student) {
            newAttendance[student.id] = item.status as AttendanceStatus;
          }
        });
        setAttendance(newAttendance);
        setNotification('تم تحديث الحضور صوتياً بنجاح');
        setTimeout(() => setNotification(null), 3000);
      }
    };

    recognition.start();
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom duration-500">
      <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row gap-4 w-full lg:w-auto">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wider">اختر الشعبة</label>
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-sm font-bold px-4 py-2.5 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 min-w-[200px]"
            >
              {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wider">بحث</label>
            <div className="relative">
              <Search className="absolute right-3 top-2.5 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="ابحث بالاسم أو الرقم..." 
                className="bg-slate-50 border border-slate-200 text-sm px-10 py-2.5 rounded-xl w-full outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 w-full lg:w-auto">
          <button 
            onClick={startVoiceRecording}
            className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
              isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
            {isRecording ? 'جارِ الاستماع...' : 'تسجيل صوتي'}
          </button>
          <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all">
            <Save size={20} />
            حفظ الحضور
          </button>
        </div>
      </div>

      {notification && (
        <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 px-6 py-4 rounded-2xl flex items-center gap-3 animate-in fade-in zoom-in duration-300">
          <CheckCircle2 className="text-emerald-600" size={20} />
          <p className="font-bold">{notification}</p>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm font-bold border-b border-slate-100">
              <th className="px-8 py-5">الطالب</th>
              <th className="px-8 py-5">الرقم الجامعي</th>
              <th className="px-8 py-5">الحالة</th>
              <th className="px-8 py-5">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{student.name}</p>
                      <p className="text-xs text-slate-500">{student.className}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 text-slate-600 font-mono text-sm">{student.universityId}</td>
                <td className="px-8 py-6">
                  {attendance[student.id] ? (
                    <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold ${STATUS_COLORS[attendance[student.id]]}`}>
                      {attendance[student.id]}
                    </span>
                  ) : (
                    <span className="text-slate-300 text-xs italic font-medium">لم يتم الرصد</span>
                  )}
                </td>
                <td className="px-8 py-6">
                  <div className="flex gap-2">
                    {(['حاضر', 'غائب', 'مجاز', 'متاخر', 'طرد'] as AttendanceStatus[]).map((status) => (
                      <button
                        key={status}
                        onClick={() => toggleStatus(student.id, status)}
                        className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border transition-all ${
                          attendance[student.id] === status
                            ? 'bg-slate-800 border-slate-800 text-white'
                            : 'border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceView;
