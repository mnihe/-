
import { Student, Lecture, AttendanceStatus } from './types';

export const STATUS_COLORS: Record<AttendanceStatus, string> = {
  'حاضر': 'bg-green-100 text-green-800',
  'غائب': 'bg-red-100 text-red-800',
  'مجاز': 'bg-blue-100 text-blue-800',
  'متاخر': 'bg-yellow-100 text-yellow-800',
  'طرد': 'bg-purple-100 text-purple-800'
};

export const MOCK_STUDENTS: Student[] = [
  { id: '1', universityId: '2021001', name: 'أحمد علي حسن', className: 'نظم المعلومات - المستوى الثالث', attendanceRate: 95, totalAbsences: 2 },
  { id: '2', universityId: '2021002', name: 'سارة محمد العتيبي', className: 'نظم المعلومات - المستوى الثالث', attendanceRate: 88, totalAbsences: 5 },
  { id: '3', universityId: '2021003', name: 'خالد وليد الشمري', className: 'هندسة البرمجيات - المستوى الثاني', attendanceRate: 72, totalAbsences: 12 },
  { id: '4', universityId: '2021004', name: 'ليلى إبراهيم فهد', className: 'نظم المعلومات - المستوى الثالث', attendanceRate: 99, totalAbsences: 0 },
  { id: '5', universityId: '2021005', name: 'يوسف جمال الصالح', className: 'هندسة البرمجيات - المستوى الثاني', attendanceRate: 85, totalAbsences: 6 },
];

export const MOCK_LECTURES: Lecture[] = [
  { id: 'l1', className: 'شعبة أ', subject: 'قواعد البيانات', day: 'الأحد', startTime: '08:00', endTime: '10:00', professorName: 'د. عبدالله' },
  { id: 'l2', className: 'شعبة ب', subject: 'هندسة البرمجيات', day: 'الأحد', startTime: '10:00', endTime: '12:00', professorName: 'د. عبدالله' },
  { id: 'l3', className: 'شعبة أ', subject: 'ذكاء اصطناعي', day: 'الاثنين', startTime: '09:00', endTime: '11:00', professorName: 'د. عبدالله' },
];

export const CLASSES = ['نظم المعلومات - المستوى الثالث', 'هندسة البرمجيات - المستوى الثاني', 'أمن سيبراني - المستوى الرابع'];
