
export type AttendanceStatus = 'حاضر' | 'غائب' | 'مجاز' | 'متاخر' | 'طرد';

export interface Student {
  id: string;
  universityId: string;
  name: string;
  className: string;
  attendanceRate: number;
  totalAbsences: number;
}

export interface AttendanceRecord {
  studentId: string;
  date: string;
  status: AttendanceStatus;
  note?: string;
}

export interface Lecture {
  id: string;
  className: string;
  subject: string;
  day: string;
  startTime: string;
  endTime: string;
  professorName: string;
}

export type ViewType = 'dashboard' | 'attendance' | 'students' | 'schedule' | 'reports';
