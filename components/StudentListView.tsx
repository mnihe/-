
import React, { useState } from 'react';
/* Added missing 'Users' icon import */
import { UserPlus, Filter, MoreHorizontal, ArrowRightLeft, Users } from 'lucide-react';
import { Student } from '../types';
import { CLASSES } from '../constants';

interface StudentListViewProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
}

const StudentListView: React.FC<StudentListViewProps> = ({ students, setStudents }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', id: '', className: CLASSES[0] });

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const student: Student = {
      id: Math.random().toString(36).substr(2, 9),
      name: newStudent.name,
      universityId: newStudent.id,
      className: newStudent.className,
      attendanceRate: 100,
      totalAbsences: 0
    };
    setStudents([...students, student]);
    setShowAddModal(false);
    setNewStudent({ name: '', id: '', className: CLASSES[0] });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">إجمالي طلاب الجامعة</h2>
          <p className="text-slate-500">إدارة بيانات الطلاب، النقل بين الشعب، وإضافة طلاب جدد.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
        >
          <UserPlus size={20} />
          إضافة طالب جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CLASSES.map((cls, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">{cls}</p>
              <h4 className="text-xl font-bold text-slate-800">
                {students.filter(s => s.className === cls).length} طالب
              </h4>
            </div>
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
              <Users size={20} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <div className="flex gap-2">
            <button className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl bg-slate-100 text-slate-700">
              <Filter size={16} />
              تصفية
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-extrabold border-b border-slate-100 uppercase tracking-widest">
                <th className="px-8 py-5">اسم الطالب</th>
                <th className="px-8 py-5">الرقم الجامعي</th>
                <th className="px-8 py-5">الشعبة الحالية</th>
                <th className="px-8 py-5">معدل الغياب</th>
                <th className="px-8 py-5 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-6 font-bold text-slate-800">{student.name}</td>
                  <td className="px-8 py-6 font-mono text-slate-600 text-sm">{student.universityId}</td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">
                      {student.className}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden w-24">
                        <div 
                          className={`h-full rounded-full ${student.attendanceRate < 75 ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                          style={{ width: `${student.attendanceRate}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-bold text-slate-700">{student.attendanceRate}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors" title="نقل الطالب">
                        <ArrowRightLeft size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-lg p-8 relative shadow-2xl animate-in zoom-in duration-300">
            <h3 className="text-2xl font-bold mb-6">إضافة طالب جديد</h3>
            <form onSubmit={handleAddStudent} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-2">اسم الطالب الثلاثي</label>
                <input 
                  required
                  type="text" 
                  value={newStudent.name}
                  onChange={e => setNewStudent({...newStudent, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500" 
                  placeholder="مثال: أحمد محمد علي"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-2">الرقم الجامعي</label>
                <input 
                  required
                  type="text" 
                  value={newStudent.id}
                  onChange={e => setNewStudent({...newStudent, id: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 font-mono" 
                  placeholder="2024XXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-2">الشعبة الدراسية</label>
                <select 
                  value={newStudent.className}
                  onChange={e => setNewStudent({...newStudent, className: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="pt-4 flex gap-4">
                <button type="submit" className="flex-1 bg-emerald-600 text-white font-bold py-3 rounded-2xl shadow-lg shadow-emerald-200">إضافة الطالب</button>
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 bg-slate-100 text-slate-600 font-bold py-3 rounded-2xl">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentListView;
