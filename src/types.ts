/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ViewType = 'landing' | 'login' | 'register' | 'dashboard' | 'progress' | 'expenses' | 'calendar' | 'documents' | 'payment' | 'admin';

export interface UserProfile {
  fullname: string;
  email: string;
  phone: string;
  matricNumber: string;
  school: string;
  faculty: string;
  department: string;
  level: string;
  avatarUrl: string;
  tier?: 'free' | 'basic' | 'premium' | 'admin';
}

export interface PaymentReceipt {
  id: string;
  userEmail: string;
  userName: string;
  plan: 'basic' | 'premium';
  amount: number;
  receiptUrl: string; // simulated or base64
  status: 'pending' | 'approved' | 'declined';
  createdAt: string;
  invoiceNumber: string;
}

export interface CourseFolder {
  id: string;
  name: string;
  fileCount: number;
  size: string;
  colorClass: string;
  bgClass: string;
}

export interface RecentMaterial {
  id: string;
  name: string;
  type: string;
  dateModified: string;
  size: string;
  folderId: string;
}

export interface SharedItem {
  id: string;
  ownerName: string;
  ownerAvatar: string;
  itemName: string;
}

export interface Deadline {
  id: string;
  title: string;
  subject: string;
  date: string; // Formatting like "OCT 24"
  time: string;
  urgency: 'high' | 'medium' | 'low';
}

export interface GradeItem {
  id: string;
  courseName: string;
  courseCode: string;
  assignment: string;
  grade: string;
  percentage: number;
  status: 'Excellent' | 'Good' | 'Average' | 'Needs Improvement';
  feedback: string;
  credits: number;
}

export interface FinancialTransaction {
  id: string;
  description: string;
  category: 'food' | 'academic' | 'social' | 'supplies' | 'income' | 'rent';
  amount: number;
  date: string;
  type: 'expense' | 'income';
}

export interface TuitionFee {
  id: string;
  title: string;
  dueDate: string;
  amount: number;
  status: 'pending' | 'paid';
  category: 'tuition' | 'library' | 'lab';
}

export interface AppNotification {
  id: string;
  text: string;
  time: string;
  unread: boolean;
  type?: 'info' | 'warning' | 'error' | 'success';
}

