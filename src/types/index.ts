export type Role = 'Super Admin' | 'Org Admin' | 'Principal' | 'Teacher' | 'Accountant' | 'Librarian' | 'Staff' | 'Student' | 'Parent';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
  schoolId?: string; // For multi-tenant isolation
}

export interface Student {
  id: string;
  userId: string;
  enrollmentNo: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  email: string;
  phone: string;
  address: string;
  classId: string;
  sectionId: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  hostelId?: string;
  transportRouteId?: string;
  schoolId: string;
}

export interface Parent {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  studentIds: string[];
  schoolId: string;
}

export interface Teacher {
  id: string;
  userId: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  joiningDate: string;
  qualification: string;
  schoolId: string;
}

export interface Staff {
  id: string;
  userId: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  role: string; // e.g., 'Accountant', 'Librarian', 'Driver', 'Security'
  email: string;
  phone: string;
  schoolId: string;
}

export interface Class {
  id: string;
  name: string; // e.g., 'Grade 1', 'LKG'
  schoolId: string;
}

export interface Section {
  id: string;
  name: string; // e.g., 'A', 'B'
  classId: string;
  classTeacherId: string;
  capacity: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  credits: number;
  classIds: string[]; // Classes where this subject is taught
}

export interface Book {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: string;
  quantity: number;
  available: number;
  schoolId: string;
}

export interface Vehicle {
  id: string;
  registrationNumber: string;
  capacity: number;
  driverId: string;
  schoolId: string;
}

export interface Route {
  id: string;
  name: string;
  vehicleId: string;
  stops: string[];
  schoolId: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  type: string; // e.g., 'Holiday', 'Exam', 'Competition'
  schoolId: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  datePosted: string;
  expiryDate: string;
  priority: 'Low' | 'Medium' | 'High';
  targetRoles: Role[];
  schoolId: string;
}

export interface FeeTransaction {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  category: string; // e.g., 'Tuition', 'Transport', 'Hostel'
  schoolId: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'Present' | 'Absent' | 'Half-day' | 'Late';
  schoolId: string;
}

export interface School {
  id: string;
  name: string;
  logo: string;
  address: string;
  phone: string;
  email: string;
  academicYear: string;
  theme: 'light' | 'dark' | 'system';
}
