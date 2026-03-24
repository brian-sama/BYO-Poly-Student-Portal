
export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  studentId?: string;
  department?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  category: 'Academic' | 'General' | 'Event';
}

export interface Complaint {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  date: string;
}

export interface TimetableEntry {
  id: string;
  subject: string;
  lecturer: string;
  room: string;
  day: string;
  time: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
}
