/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useState, useEffect } from 'react';
import { ViewType, UserProfile, GradeItem, Deadline, FinancialTransaction, TuitionFee, CourseFolder, RecentMaterial, SharedItem, PaymentReceipt, AppNotification } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LandingView from './components/LandingView';
import LoginView from './components/LoginView';
import RegisterView from './components/RegisterView';
import DashboardView from './components/DashboardView';
import AcademicProgressView from './components/AcademicProgressView';
import ExpenseTrackerView from './components/ExpenseTrackerView';
import DocumentsView from './components/DocumentsView';
import CalendarView from './components/CalendarView';
import PaymentView from './components/PaymentView';
import AdminView from './components/AdminView';
import { GraduationCap, BookOpen, PlusCircle, Database, Copy, Check, Server, Info, RefreshCw, Clock } from 'lucide-react';

// Import Supabase Integration routines
import {
  isSupabaseConfigured,
  getProfile,
  upsertProfile,
  getGrades,
  insertGrade,
  deleteGradeDb,
  getDeadlines,
  insertDeadline,
  deleteDeadlineDb,
  getExpenses,
  insertExpense,
  deleteExpenseDb,
  getTuition,
  upsertTuitionItem,
  getFolders,
  upsertFolderDb,
  getMaterials,
  insertMaterialDb,
  deleteMaterialDb,
  getAllPaymentsDb,
  upsertPaymentDb,
  getAllProfilesDb,
  deleteProfileDb
} from './lib/supabase';

const getInitialSeedData = (email: string) => {
  const emailPrefix = email.split('@')[0];
  const defaultGrades: GradeItem[] = [
    {
      id: 'g_1_' + emailPrefix,
      courseCode: 'CSC 202',
      courseName: 'Computer Architecture',
      assignment: 'Semester Assessment',
      grade: 'A',
      percentage: 85,
      status: 'Excellent',
      feedback: 'Logged dynamically via dashboard workspace.',
      credits: 3
    },
    {
      id: 'g_2_' + emailPrefix,
      courseCode: 'EEE 204',
      courseName: 'Circuit Theory I',
      assignment: 'Semester Assessment',
      grade: 'B',
      percentage: 72,
      status: 'Good',
      feedback: 'Very strong performance in practical labs.',
      credits: 4
    },
    {
      id: 'g_3_' + emailPrefix,
      courseCode: 'GENS 201',
      courseName: 'Entrepreneurship Skills',
      assignment: 'Continuous Assessment',
      grade: 'A',
      percentage: 81,
      status: 'Excellent',
      feedback: 'Excellent pitch deck and presentation.',
      credits: 2
    },
    {
      id: 'g_4_' + emailPrefix,
      courseCode: 'MAT 201',
      courseName: 'Mathematical Methods I',
      assignment: 'Semester Assessment',
      grade: 'C',
      percentage: 58,
      status: 'Average',
      feedback: 'Needs more sessional revision in calculus.',
      credits: 3
    }
  ];

  const now = new Date();
  const targetAlertTime = new Date(now.getTime() + 2 * 3600000 + 30 * 60000); // 2 hours 30 mins from now
  const monthsAbbr = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const alertMonth = monthsAbbr[targetAlertTime.getMonth()];
  const alertDay = targetAlertTime.getDate();
  const alertTimeStr = `${targetAlertTime.getHours().toString().padStart(2, '0')}:${targetAlertTime.getMinutes().toString().padStart(2, '0')}`;

  const defaultDeadlines: Deadline[] = [
    {
      id: 'd_demo_' + emailPrefix,
      title: 'Chemistry Lab Report Submission',
      subject: 'CHM 102',
      date: `${alertMonth} ${alertDay}`,
      time: alertTimeStr,
      urgency: 'high'
    },
    {
      id: 'd_1_' + emailPrefix,
      title: 'Lab Report Submission (Circuit Elec)',
      subject: 'EEE 204',
      date: 'JUN 10',
      time: '12:00',
      urgency: 'high'
    },
    {
      id: 'd_2_' + emailPrefix,
      title: 'Continuous Assessment Quiz',
      subject: 'CSC 202',
      date: 'JUN 15',
      time: '09:00',
      urgency: 'medium'
    },
    {
      id: 'd_3_' + emailPrefix,
      title: 'Sessional Project Presentation',
      subject: 'GENS 201',
      date: 'JUN 20',
      time: '14:00',
      urgency: 'low'
    }
  ];

  const defaultExpenses: FinancialTransaction[] = [
    {
      id: 'e_1_' + emailPrefix,
      description: 'Monthly Allowance from Guardian',
      category: 'income',
      amount: 45000,
      date: 'JUN 1',
      type: 'income'
    },
    {
      id: 'e_2_' + emailPrefix,
      description: 'Engineering Textbooks Purchase',
      category: 'supplies',
      amount: 12500,
      date: 'JUN 2',
      type: 'expense'
    },
    {
      id: 'e_3_' + emailPrefix,
      description: 'Off-campus Campus Shuttle',
      category: 'academic',
      amount: 1500,
      date: 'JUN 2',
      type: 'expense'
    },
    {
      id: 'e_4_' + emailPrefix,
      description: 'Hostel Groceries & Utilities',
      category: 'supplies',
      amount: 8000,
      date: 'JUN 3',
      type: 'expense'
    }
  ];

  const defaultTuition: TuitionFee[] = [
    {
      id: 't_1_' + emailPrefix,
      title: 'Main Academic Tuition - 1st Installment',
      dueDate: '2026-06-15',
      amount: 45000,
      status: 'pending',
      category: 'tuition'
    },
    {
      id: 't_2_' + emailPrefix,
      title: 'Faculty of Engineering Dues',
      dueDate: '2026-06-30',
      amount: 5000,
      status: 'pending',
      category: 'library'
    },
    {
      id: 't_3_' + emailPrefix,
      title: 'Departmental Student Levy',
      dueDate: '2026-07-10',
      amount: 2500,
      status: 'paid',
      category: 'lab'
    }
  ];

  const defaultFolders: CourseFolder[] = [
    {
      id: 'f_first_sem_' + emailPrefix,
      name: 'First Semester Lectures',
      fileCount: 2,
      size: '10.4 MB',
      colorClass: 'text-blue-500',
      bgClass: 'bg-blue-500/10'
    },
    {
      id: 'f_past_q_' + emailPrefix,
      name: 'Past Questions & Outlines',
      fileCount: 0,
      size: '0.0 KB',
      colorClass: 'text-emerald-500',
      bgClass: 'bg-emerald-500/10'
    },
    {
      id: 'f_ca_drafts_' + emailPrefix,
      name: 'C.A. Submissions Drafts',
      fileCount: 1,
      size: '3.5 MB',
      colorClass: 'text-amber-500',
      bgClass: 'bg-amber-500/10'
    }
  ];

  const defaultMaterials: RecentMaterial[] = [
    {
      id: 'm_1_' + emailPrefix,
      name: 'CSC202_Lecture_Slide_1.pdf',
      type: 'pdf',
      size: '6.2 MB',
      folderId: 'f_first_sem_' + emailPrefix,
      dateModified: '2 days ago'
    },
    {
      id: 'm_2_' + emailPrefix,
      name: 'EEE204_Lab_Manual.docx',
      type: 'word',
      size: '4.2 MB',
      folderId: 'f_first_sem_' + emailPrefix,
      dateModified: 'Yesterday'
    },
    {
      id: 'm_3_' + emailPrefix,
      name: 'Technical_Writing_Draft.docx',
      type: 'word',
      size: '3.5 MB',
      folderId: 'f_ca_drafts_' + emailPrefix,
      dateModified: 'Just now'
    }
  ];

  return {
    grades: defaultGrades,
    deadlines: defaultDeadlines,
    expenses: defaultExpenses,
    tuition: defaultTuition,
    folders: defaultFolders,
    materials: defaultMaterials
  };
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>(() => {
    try {
      const savedEmail = localStorage.getItem('upgrade_active_user_email');
      const savedView = localStorage.getItem('upgrade_current_view');
      if (savedEmail && savedEmail !== '' && savedView) {
        return (savedView as ViewType);
      }
    } catch (e) {
      console.warn("Could not load current view from storage:", e);
    }
    return 'landing';
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Database Connection states
  const [supabaseLoading, setSupabaseLoading] = useState(false);
  const [supabaseError, setSupabaseError] = useState<string | null>(null);
  const [showSupabaseModal, setShowSupabaseModal] = useState(false);
  const [copiedStatus, setCopiedStatus] = useState(false);

  const handleNavigate = (view: ViewType) => {
    if (view === 'admin' && profile.tier !== 'admin') {
      setProfile({
        fullname: 'System Administrator',
        matricNumber: 'ADMIN-001',
        email: 'admin@up-grade.edu.ng',
        phone: '+234 SYSTEM-ADMIN',
        department: 'Administration',
        faculty: 'Executive Office',
        school: 'University of Lagos (UNILAG)',
        level: '200 Level',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150',
        tier: 'admin'
      });
    }
    setCurrentView(view);
    setIsSidebarOpen(false);
  };

  // Interactive Grade addition modal state
  const [showLogGradeModal, setShowLogGradeModal] = useState(false);
  const [newGradeCourseName, setNewGradeCourseName] = useState('');
  const [newGradeCourseCode, setNewGradeCourseCode] = useState('');
  const [newGradeCredits, setNewGradeCredits] = useState(3);
  const [newGradeLetter, setNewGradeLetter] = useState('A');
  const [newGradePercent, setNewGradePercent] = useState('85');

  // Profile status state
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('upgrade_active_profile');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Could not load active profile from storage:", e);
    }
    return {
      fullname: 'Alex Jones',
      matricNumber: 'ULG/2024/095',
      email: 'alex.jones@testing.edu.ng',
      phone: '+234 (803) 192-8345',
      department: 'Computer Engineering',
      faculty: 'Engineering',
      school: 'University of Lagos (UNILAG)',
      level: '200 Level',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiTl-SebmO3rDjMD_s9CK9gnno7rNLgBDO6WaCV-DquT9n94NiuSVN1H6iR67RCGq8YuAQVJLgOZrYebVBPnXKG8cIqXSMwR8LSfb3mmXRrFAB3As77EwEIYHXDT8dlSvfDTpIVVbJfDkBcfsVhocJTo99ZpJh7xof2LAQlFyOBzTgKgnsOh0sjUTMBM8edQ_GnaztHvX-hXC9uLDI4jH8a59xkW24eQtzbVvHe588hYJK1qRZYFKh2MHRq70mdpLExGM8ApFk08L2',
      tier: 'free'
    };
  });

  const [ongoingPayments, setOngoingPayments] = useState<PaymentReceipt[]>(() => {
    try {
      const stored = localStorage.getItem('upgrade_all_payments');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Could not load local payments database:", e);
    }
    return [];
  });

  const [allUsers, setAllUsers] = useState<UserProfile[]>(() => {
    try {
      const stored = localStorage.getItem('upgrade_all_users');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Could not load local profile database:", e);
    }
    return [];
  });

  const [lastLoadedEmail, setLastLoadedEmail] = useState<string>('');

  // Grades status states
  const [grades, setGrades] = useState<GradeItem[]>([]);

  // Dynamic CGPA tracking based on calculated points
  const calculateCGPAFromGrades = (lst: GradeItem[]) => {
    const scalePoints: Record<string, number> = { 'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0 };
    let pointsTotal = 0;
    let creditsTotal = 0;
    lst.forEach((g) => {
      const p = scalePoints[g.grade] !== undefined ? scalePoints[g.grade] : 4;
      pointsTotal += (p * g.credits);
      creditsTotal += g.credits;
    });
    return creditsTotal > 0 ? (pointsTotal / creditsTotal) : 0.00;
  };

  const [appliedCGPA, setAppliedCGPA] = useState<number | null>(null);

  const activeCGPA = appliedCGPA !== null ? appliedCGPA : calculateCGPAFromGrades(grades);

  // Deadlines status states
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);

  // Expenses status states
  const [expenses, setExpenses] = useState<FinancialTransaction[]>([]);

  // Tuition payment logs state
  const [tuition, setTuition] = useState<TuitionFee[]>([]);

  // Course Folders Directory States
  const [folders, setFolders] = useState<CourseFolder[]>([]);

  // Document Material items matching folders
  const [materials, setMaterials] = useState<RecentMaterial[]>([]);

  // Shared documents tracker
  const [shared, setShared] = useState<SharedItem[]>([]);

  // Dynamic App Notifications central state
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  // Approaches dismissed reminders list
  const [dismissedReminders, setDismissedReminders] = useState<string[]>([]);
  // Floating schedule reminders actively shown
  const [activeReminders, setActiveReminders] = useState<{
    id: string;
    title: string;
    subject: string;
    timeLeft: string;
    percentLeft: number;
    urgency: string;
  }[]>([]);

  // Helper to parse deadline date and time into a proper Date object
  const parseDeadlineDateTime = (dateStr: string, timeStr: string, referenceDate: Date = new Date()): Date | null => {
    try {
      if (!dateStr) return null;
      const cleaned = dateStr.trim().replace(/\s+/g, ' ');
      const parts = cleaned.split(' ');
      if (parts.length < 2) return null;
      
      const monthStr = parts[0].toUpperCase().substring(0, 3);
      const day = parseInt(parts[1], 10);
      if (isNaN(day)) return null;
      
      const months: Record<string, number> = {
        JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
        JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11
      };
      
      if (!(monthStr in months)) return null;
      const monthIdx = months[monthStr];
      
      let hours = 12;
      let minutes = 0;
      if (timeStr && timeStr.includes(':')) {
        const tParts = timeStr.split(':');
        const h = parseInt(tParts[0], 10);
        const m = parseInt(tParts[1], 10);
        if (!isNaN(h)) hours = h;
        if (!isNaN(m)) minutes = m;
      }
      
      return new Date(referenceDate.getFullYear(), monthIdx, day, hours, minutes);
    } catch (e) {
      return null;
    }
  };

  // Real-time schedule monitoring effect - triggers warnings when deadline is within 24 hours
  useEffect(() => {
    const checkScheduleReminders = () => {
      const now = new Date();
      const tempReminders: typeof activeReminders = [];

      deadlines.forEach(d => {
        const targetDate = parseDeadlineDateTime(d.date, d.time, now);
        if (!targetDate) return;

        const diffMs = targetDate.getTime() - now.getTime();
        const twentyFourHours = 24 * 60 * 60 * 1000;

        // Active reminder window: up to 24 hours before the event, and until the event ends/occurs
        if (diffMs > 0 && diffMs <= twentyFourHours) {
          const isDismissed = dismissedReminders.includes(d.id);
          
          const hoursLeft = Math.floor(diffMs / 3600000);
          const minsLeft = Math.floor((diffMs % 3600000) / 60000);
          const percentLeft = Math.round((diffMs / twentyFourHours) * 100);

          let timeLeftStr = "";
          if (hoursLeft > 0) {
            timeLeftStr = `${hoursLeft}h ${minsLeft}m remaining`;
          } else {
            timeLeftStr = `${minsLeft}m remaining`;
          }

          if (!isDismissed) {
            tempReminders.push({
              id: d.id,
              title: d.title,
              subject: d.subject,
              timeLeft: timeLeftStr,
              percentLeft,
              urgency: d.urgency
            });
          }

          // Auto-dispatch dynamic alert into notifications lists if not already present
          const notificationId = `rem_${d.id}`;
          setNotifications(prev => {
            const alreadyExists = prev.some(n => n.id === notificationId);
            if (!alreadyExists) {
              const shortLeft = hoursLeft > 0 ? `${hoursLeft}h & ${minsLeft}m` : `${minsLeft}m`;
              const newAlert: AppNotification = {
                id: notificationId,
                text: `⏰ REMINDER: "${d.title}" [${d.subject}] is coming up in ${shortLeft}!`,
                time: "Just now",
                unread: true,
                type: 'warning'
              };
              return [newAlert, ...prev];
            }
            return prev;
          });
        }
      });

      setActiveReminders(prev => {
        // Only update if changes occurred to avoid endless renders
        if (JSON.stringify(prev) !== JSON.stringify(tempReminders)) {
          return tempReminders;
        }
        return prev;
      });
    };

    checkScheduleReminders();
    const schedulerTimer = setInterval(checkScheduleReminders, 5000);

    return () => clearInterval(schedulerTimer);
  }, [deadlines, dismissedReminders]);

  // Dynamic Metrics Baseline & Opens States
  const [siteOpens, setSiteOpens] = useState<number>(1);
  const [earnedCredits, setEarnedCredits] = useState<number>(48);
  const [classAttendance, setClassAttendance] = useState<number>(94.2);
  const [libraryHours, setLibraryHours] = useState<number>(14.2);

  // Load site opens and baseline metrics whenever user changes or page is loaded
  useEffect(() => {
    const email = profile.email;
    if (!email) return;

    // 1. Visit Counter (Website opens)
    const opensKey = `upgrade_site_opens_${email}`;
    const sessionKey = `upgrade_session_incremented_${email}`;
    
    const storedOpens = localStorage.getItem(opensKey);
    let numOpens = storedOpens ? parseInt(storedOpens, 10) : 0;
    
    const hasIncrementedInSession = sessionStorage.getItem(sessionKey);
    if (!hasIncrementedInSession) {
      numOpens += 1;
      localStorage.setItem(opensKey, numOpens.toString());
      sessionStorage.setItem(sessionKey, 'true');
    }
    setSiteOpens(numOpens);

    // 2. Academic Metrics Baseline
    const metricsKey = `upgrade_metrics_${email}`;
    const storedMetrics = localStorage.getItem(metricsKey);
    if (storedMetrics) {
      try {
        const parsed = JSON.parse(storedMetrics);
        setEarnedCredits(parsed.earnedCredits ?? 48);
        setClassAttendance(parsed.classAttendance ?? 94.2);
        setLibraryHours(parsed.libraryHours ?? 14.2);
      } catch (err) {
        setEarnedCredits(48);
        setClassAttendance(94.2);
        setLibraryHours(14.2);
      }
    } else {
      setEarnedCredits(48);
      setClassAttendance(94.2);
      setLibraryHours(14.2);
    }
  }, [profile.email]);

  // Persist modified metrics back to localStorage
  useEffect(() => {
    const email = profile.email;
    if (!email || email !== lastLoadedEmail) return;
    localStorage.setItem(`upgrade_metrics_${email}`, JSON.stringify({
      earnedCredits,
      classAttendance,
      libraryHours
    }));
  }, [earnedCredits, classAttendance, libraryHours, profile.email, lastLoadedEmail]);

  // Local Storage active persistence for offline sandbox mode
  useEffect(() => {
    if (isSupabaseConfigured) return;
    const email = profile.email;
    if (!email) return;

    // Load data representing this email
    const storedGrades = localStorage.getItem(`upgrade_grades_${email}`);
    const storedDeadlines = localStorage.getItem(`upgrade_deadlines_${email}`);
    const storedExpenses = localStorage.getItem(`upgrade_expenses_${email}`);
    const storedTuition = localStorage.getItem(`upgrade_tuition_${email}`);
    const storedFolders = localStorage.getItem(`upgrade_folders_${email}`);
    const storedMaterials = localStorage.getItem(`upgrade_materials_${email}`);
    const storedNotifications = localStorage.getItem(`upgrade_notifications_${email}`);

    if (
      storedGrades !== null || 
      storedDeadlines !== null || 
      storedExpenses !== null || 
      storedTuition !== null || 
      storedFolders !== null || 
      storedMaterials !== null ||
      storedNotifications !== null
    ) {
      // Use existing user items
      setGrades(storedGrades ? JSON.parse(storedGrades) : []);
      setDeadlines(storedDeadlines ? JSON.parse(storedDeadlines) : []);
      setExpenses(storedExpenses ? JSON.parse(storedExpenses) : []);
      setTuition(storedTuition ? JSON.parse(storedTuition) : []);
      setFolders(storedFolders ? JSON.parse(storedFolders) : []);
      setMaterials(storedMaterials ? JSON.parse(storedMaterials) : []);
      setNotifications(storedNotifications ? JSON.parse(storedNotifications) : []);
    } else {
      // Return empty lists for a new user
      setGrades([]);
      setDeadlines([]);
      setExpenses([]);
      setTuition([]);
      setFolders([]);
      setMaterials([]);
      
      const emailPrefix = email.split('@')[0];
      const defaultNotifs: AppNotification[] = [
        { id: 'notif_1_' + emailPrefix, text: "Welcome to UP-GRADE! Your personal academic dashboard is ready.", time: "Just now", unread: true },
        { id: 'notif_2_' + emailPrefix, text: "Tuition installment mapping and expense modules initialized.", time: "5 mins ago", unread: true },
        { id: 'notif_3_' + emailPrefix, text: "Tip: Navigate to 'Academic Progress' to input scores and track CGPA progress.", time: "1 hour ago", unread: false }
      ];
      setNotifications(defaultNotifs);

      localStorage.setItem(`upgrade_grades_${email}`, JSON.stringify([]));
      localStorage.setItem(`upgrade_deadlines_${email}`, JSON.stringify([]));
      localStorage.setItem(`upgrade_expenses_${email}`, JSON.stringify([]));
      localStorage.setItem(`upgrade_tuition_${email}`, JSON.stringify([]));
      localStorage.setItem(`upgrade_folders_${email}`, JSON.stringify([]));
      localStorage.setItem(`upgrade_materials_${email}`, JSON.stringify([]));
      localStorage.setItem(`upgrade_notifications_${email}`, JSON.stringify(defaultNotifs));
    }

    setLastLoadedEmail(email);
  }, [profile.email]);

  // Synchronously save back to LocalStorage whenever changes happen, ONLY IF lastLoadedEmail matches current profile.email
  useEffect(() => {
    if (isSupabaseConfigured) return;
    const email = profile.email;
    if (!email || email !== lastLoadedEmail) return;

    localStorage.setItem(`upgrade_grades_${email}`, JSON.stringify(grades));
  }, [grades, profile.email, lastLoadedEmail]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    const email = profile.email;
    if (!email || email !== lastLoadedEmail) return;

    localStorage.setItem(`upgrade_deadlines_${email}`, JSON.stringify(deadlines));
  }, [deadlines, profile.email, lastLoadedEmail]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    const email = profile.email;
    if (!email || email !== lastLoadedEmail) return;

    localStorage.setItem(`upgrade_expenses_${email}`, JSON.stringify(expenses));
  }, [expenses, profile.email, lastLoadedEmail]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    const email = profile.email;
    if (!email || email !== lastLoadedEmail) return;

    localStorage.setItem(`upgrade_tuition_${email}`, JSON.stringify(tuition));
  }, [tuition, profile.email, lastLoadedEmail]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    const email = profile.email;
    if (!email || email !== lastLoadedEmail) return;

    localStorage.setItem(`upgrade_folders_${email}`, JSON.stringify(folders));
  }, [folders, profile.email, lastLoadedEmail]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    const email = profile.email;
    if (!email || email !== lastLoadedEmail) return;

    localStorage.setItem(`upgrade_materials_${email}`, JSON.stringify(materials));
  }, [materials, profile.email, lastLoadedEmail]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    const email = profile.email;
    if (!email || email !== lastLoadedEmail) return;

    localStorage.setItem(`upgrade_notifications_${email}`, JSON.stringify(notifications));
  }, [notifications, profile.email, lastLoadedEmail]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem('upgrade_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem('upgrade_all_payments', JSON.stringify(ongoingPayments));
  }, [ongoingPayments]);

  // Persist active student session
  useEffect(() => {
    if (profile && profile.email && profile.email !== '') {
      localStorage.setItem('upgrade_active_profile', JSON.stringify(profile));
      localStorage.setItem('upgrade_active_user_email', profile.email);
    } else {
      localStorage.removeItem('upgrade_active_profile');
      localStorage.removeItem('upgrade_active_user_email');
    }
  }, [profile]);

  // Persist active view position
  useEffect(() => {
    if (currentView) {
      localStorage.setItem('upgrade_current_view', currentView);
    }
  }, [currentView]);

  // Active Sync Block for Supabase Database
  useEffect(() => {
    async function initAndSyncSupabase() {
      if (!isSupabaseConfigured) return;
      
      setSupabaseLoading(true);
      setSupabaseError(null);
      
      try {
        const email = profile.email;
        if (!email) return;

        // 1. Fetch Profile
        const dbProfile = await getProfile(email);
        if (dbProfile) {
          const loadedProfile = {
            fullname: dbProfile.fullname,
            matricNumber: dbProfile.matric_number || '',
            email: dbProfile.email,
            phone: dbProfile.phone || '',
            school: dbProfile.school || '',
            faculty: dbProfile.faculty || '',
            department: dbProfile.department || '',
            level: dbProfile.level || '100 Level',
            avatarUrl: dbProfile.avatar_url || profile.avatarUrl,
            tier: dbProfile.tier || 'free'
          };
          setProfile(loadedProfile);
          setAllUsers(prev => {
            const exists = prev.some(u => u.email === loadedProfile.email);
            if (exists) {
              return prev.map(u => u.email === loadedProfile.email ? loadedProfile : u);
            }
            return [...prev, loadedProfile];
          });
        } else {
          // Sync default profile to database
          await upsertProfile(profile);
        }

        // 1b. Fetch Processed Transactions
        try {
          const dbPayments = await getAllPaymentsDb();
          if (dbPayments && dbPayments.length > 0) {
            setOngoingPayments(dbPayments);
          }
        } catch (payErr) {
          console.warn("Could not query billing table updates:", payErr);
        }

        // Fetch All registered profiles
        try {
          const dbAllProfiles = await getAllProfilesDb();
          if (dbAllProfiles && dbAllProfiles.length > 0) {
            setAllUsers(dbAllProfiles);
          }
        } catch (err) {
          console.warn("Could not query helper profiles:", err);
        }

        // 2. Fetch Grades
        const dbGrades = await getGrades(email);
        setGrades(dbGrades || []);

        // 3. Fetch Deadlines
        const dbDeadlines = await getDeadlines(email);
        setDeadlines(dbDeadlines || []);

        // 4. Fetch Expenses
        const dbExpenses = await getExpenses(email);
        setExpenses(dbExpenses || []);

        // 5. Fetch Tuition Fees
        const dbTuition = await getTuition(email);
        setTuition(dbTuition || []);

        // 6. Fetch Folders
        const dbFolders = await getFolders(email);
        setFolders(dbFolders || []);

        // 7. Fetch Learning Materials
        const dbMaterials = await getMaterials(email);
        setMaterials(dbMaterials || []);

      } catch (err: any) {
        console.warn("Supabase data mapping warning:", err);
        setSupabaseError(err.message || "Failed to fully synchronize tables.");
      } finally {
        setSupabaseLoading(false);
      }
    }

    initAndSyncSupabase();
  }, [profile.email]);

  // Actions implementations with dual persistence layers
  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGradeCourseCode || !newGradeCourseName) return;

    let standing: GradeItem['status'] = 'Average';
    const score = Number(newGradePercent);
    if (score >= 80) standing = 'Excellent';
    else if (score >= 70) standing = 'Good';
    else if (score >= 50) standing = 'Average';
    else standing = 'Needs Improvement';

    const item: GradeItem = {
      id: Date.now().toString(),
      courseCode: newGradeCourseCode.toUpperCase(),
      courseName: newGradeCourseName,
      assignment: 'Semester Assessment',
      grade: newGradeLetter,
      percentage: score,
      status: standing,
      feedback: 'Logged dynamically via dashboard workspace.',
      credits: Number(newGradeCredits)
    };

    setGrades([item, ...grades]);
    setAppliedCGPA(null); // Force recalculation
    setShowLogGradeModal(false);
    setNewGradeCourseName('');
    setNewGradeCourseCode('');

    if (isSupabaseConfigured) {
      insertGrade(profile.email, item).catch(console.error);
    }
  };

  const handleDeleteGrade = (id: string) => {
    setGrades(grades.filter(g => g.id !== id));
    setAppliedCGPA(null); // Reset simulation overwrites

    if (isSupabaseConfigured) {
      deleteGradeDb(id).catch(console.error);
    }
  };

  const handleApplyCGPA = (newGpa: number) => {
    setAppliedCGPA(newGpa);
  };

  const handleUpdateProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    setAllUsers(prev => {
      const exists = prev.some(u => u.email === newProfile.email);
      if (exists) {
        return prev.map(u => u.email === newProfile.email ? newProfile : u);
      }
      return [...prev, newProfile];
    });

    if (isSupabaseConfigured) {
      upsertProfile(newProfile).catch(console.error);
    }
  };

  const handleUploadReceipt = (receipt: Omit<PaymentReceipt, 'id' | 'createdAt' | 'status'>) => {
    const newReceipt: PaymentReceipt = {
      id: Date.now().toString(),
      ...receipt,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    setOngoingPayments(prev => [newReceipt, ...prev]);

    if (isSupabaseConfigured) {
      upsertPaymentDb(newReceipt).catch(console.error);
    }
  };

  const handleUpdateUserTier = (email: string, tier: 'free' | 'basic' | 'premium') => {
    if (profile.email === email) {
      const updatedProfile = { ...profile, tier };
      setProfile(updatedProfile);
      if (isSupabaseConfigured) {
        upsertProfile(updatedProfile).catch(console.error);
      }
    }

    setAllUsers(prev => prev.map(u => u.email === email ? { ...u, tier } : u));

    if (isSupabaseConfigured) {
      const existingUser = allUsers.find(u => u.email === email);
      if (existingUser) {
        upsertProfile({ ...existingUser, tier }).catch(console.error);
      }
    }
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const handleDeleteUser = async (email: string) => {
    // 1. Filter out the deleted user from allUsers array
    setAllUsers(prev => prev.filter(u => u.email !== email));

    // 2. Filter out payments belonging to this user
    setOngoingPayments(prev => prev.filter(p => p.userEmail !== email));

    // 3. Clear data depending on workspace backend type
    if (isSupabaseConfigured) {
      try {
        await deleteProfileDb(email);
      } catch (err) {
        console.error("Error invoking Supabase user deletion:", err);
      }
    } else {
      // Clean local storage spaces
      localStorage.removeItem(`upgrade_metrics_${email}`);
      localStorage.removeItem(`upgrade_grades_${email}`);
      localStorage.removeItem(`upgrade_deadlines_${email}`);
      localStorage.removeItem(`upgrade_expenses_${email}`);
      localStorage.removeItem(`upgrade_tuition_${email}`);
      localStorage.removeItem(`upgrade_folders_${email}`);
      localStorage.removeItem(`upgrade_materials_${email}`);
    }
  };

  const handleApprovePayment = (paymentId: string) => {
    setOngoingPayments(prev => prev.map(p => {
      if (p.id === paymentId) {
        const updated = { ...p, status: 'approved' as const };
        if (isSupabaseConfigured) {
          upsertPaymentDb(updated).catch(console.error);
        }
        handleUpdateUserTier(p.userEmail, p.plan as 'basic' | 'premium');
        return updated;
      }
      return p;
    }));
  };

  const handleDeclinePayment = (paymentId: string) => {
    setOngoingPayments(prev => prev.map(p => {
      if (p.id === paymentId) {
        const updated = { ...p, status: 'declined' as const };
        if (isSupabaseConfigured) {
          upsertPaymentDb(updated).catch(console.error);
        }
        return updated;
      }
      return p;
    }));
  };

  const handleAddExpense = (exp: Omit<FinancialTransaction, 'id' | 'date'>) => {
    const formatMonthDay = () => {
      const d = new Date();
      const mNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      return `${mNames[d.getMonth()]} ${d.getDate()}`;
    };

    const newExp: FinancialTransaction = {
      id: Date.now().toString(),
      ...exp,
      date: formatMonthDay()
    };
    setExpenses([newExp, ...expenses]);

    if (isSupabaseConfigured) {
      insertExpense(profile.email, newExp).catch(console.error);
    }
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));

    if (isSupabaseConfigured) {
      deleteExpenseDb(id).catch(console.error);
    }
  };

  const handleToggleTuitionPayment = (id: string) => {
    setTuition(tuition.map(t => {
      if (t.id === id) {
        const isNowPaid = t.status === 'pending';
        const updatedT: TuitionFee = {
          ...t,
          status: isNowPaid ? 'paid' : 'pending'
        };

        // Add to expenses ledger dynamically if marking paid
        if (isNowPaid) {
          handleAddExpense({
            description: `Payment: ${t.title}`,
            category: 'academic',
            amount: t.amount,
            type: 'expense'
          });
        }

        if (isSupabaseConfigured) {
          upsertTuitionItem(profile.email, updatedT).catch(console.error);
        }

        return updatedT;
      }
      return t;
    }));
  };

  const handleUploadMaterial = (folderId: string, name: string, size: string, type: string) => {
    const newMaterial: RecentMaterial = {
      id: Date.now().toString(),
      name,
      size,
      type,
      dateModified: 'Just now',
      folderId
    };
    setMaterials([newMaterial, ...materials]);

    if (isSupabaseConfigured) {
      insertMaterialDb(profile.email, newMaterial).catch(console.error);
    }

    // Fast copy matching count increment on associated CourseFolder element
    setFolders(folders.map(f => {
      if (f.id === folderId) {
        const updatedFolder = {
          ...f,
          fileCount: f.fileCount + 1,
          size: (parseFloat(f.size) + parseFloat(size) || parseFloat(f.size)) + ' MB'
        };

        if (isSupabaseConfigured) {
          upsertFolderDb(profile.email, updatedFolder).catch(console.error);
        }

        return updatedFolder;
      }
      return f;
    }));
  };

  const handleDeleteMaterial = (id: string) => {
    const matchedMat = materials.find(m => m.id === id);
    const fId = matchedMat?.folderId;
    setMaterials(materials.filter(m => m.id !== id));

    if (isSupabaseConfigured) {
      deleteMaterialDb(id).catch(console.error);
    }

    if (fId) {
      setFolders(folders.map(f => {
        if (f.id === fId) {
          const updatedFolder = {
            ...f,
            fileCount: Math.max(0, f.fileCount - 1)
          };

          if (isSupabaseConfigured) {
            upsertFolderDb(profile.email, updatedFolder).catch(console.error);
          }

          return updatedFolder;
        }
        return f;
      }));
    }
  };

  const handleAddDeadline = (dl: Omit<Deadline, 'id'>) => {
    const newDl: Deadline = {
      id: Date.now().toString(),
      ...dl
    };
    setDeadlines([newDl, ...deadlines]);

    if (isSupabaseConfigured) {
      insertDeadline(profile.email, newDl).catch(console.error);
    }
  };

  const handleDeleteDeadline = (id: string) => {
    setDeadlines(deadlines.filter(d => d.id !== id));

    if (isSupabaseConfigured) {
      deleteDeadlineDb(id).catch(console.error);
    }
  };

  const handleAddFolder = (name: string, colorClass: string, bgClass: string) => {
    const newFolder: CourseFolder = {
      id: 'f_' + Date.now().toString(),
      name,
      fileCount: 0,
      size: '0.0 KB',
      colorClass,
      bgClass
    };
    setFolders([...folders, newFolder]);

    if (isSupabaseConfigured) {
      upsertFolderDb(profile.email, newFolder).catch(console.error);
    }
  };

  const handleLoginSuccess = (email: string, customAvatarUrl?: string, customFullName?: string) => {
    // Prevent state leakage: wipe all state variables on user change
    setLastLoadedEmail('');
    setGrades([]);
    setDeadlines([]);
    setExpenses([]);
    setTuition([]);
    setFolders([]);
    setMaterials([]);
    setAppliedCGPA(null);

    const isAdmin = email.toLowerCase().includes('admin');
    
    // Choose dynamic or custom name and avatar
    const nameToUse = isAdmin 
      ? 'System Administrator' 
      : (customFullName || (email === 'student@university.edu' ? 'Alex Jones' : email.split('@')[0].split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')));
      
    // Set realistic and attractive avatar URLs for student sessions
    const defaultGoogleAvatar = email === 'ovedheben97@gmail.com' 
      ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop'
      : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop';

    const loadedProfile = {
      fullname: nameToUse,
      matricNumber: isAdmin 
        ? 'ADMIN-001' 
        : (email === 'student@university.edu' ? 'ULG/2024/095' : 'ULG/2024/' + Math.floor(100 + Math.random()*899)),
      email,
      phone: isAdmin ? '+234 SYSTEM-ADMIN' : '+234 (803) 192-8345',
      department: isAdmin ? 'Administration' : 'Computer Engineering',
      faculty: isAdmin ? 'Executive Office' : 'Engineering',
      school: 'University of Lagos (UNILAG)',
      level: '200 Level',
      avatarUrl: customAvatarUrl || defaultGoogleAvatar,
      tier: (isAdmin ? 'admin' : 'free') as any
    };
    setProfile(loadedProfile);
    setAllUsers(prev => {
      const exists = prev.some(u => u.email === loadedProfile.email);
      if (exists) {
        return prev.map(u => u.email === loadedProfile.email ? { ...u, ...loadedProfile } : u);
      }
      return [...prev, loadedProfile];
    });
  };

  const handleRegisterSuccess = async (profileData: any) => {
    // Prevent state leakage: wipe all state variables on user change
    setLastLoadedEmail('');
    setGrades([]);
    setDeadlines([]);
    setExpenses([]);
    setTuition([]);
    setFolders([]);
    setMaterials([]);
    setAppliedCGPA(null);

    const freshProfile = { ...profileData, tier: 'free' as const };
    setProfile(freshProfile);
    setAllUsers(prev => {
      const exists = prev.some(u => u.email === freshProfile.email);
      if (exists) {
        return prev.map(u => u.email === freshProfile.email ? freshProfile : u);
      }
      return [...prev, freshProfile];
    });
    if (isSupabaseConfigured) {
      await upsertProfile(freshProfile);
    }
  };

  const handleQuickCGPA = () => {
    setCurrentView('progress');
  };

  // Render sub sections inside core viewport
  const renderPlatformContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView 
            profile={profile}
            grades={grades}
            deadlines={deadlines}
            expenses={expenses}
            onNavigate={setCurrentView}
            onAddGradeClick={() => setShowLogGradeModal(true)}
            onDeleteGrade={handleDeleteGrade}
            cgpa={activeCGPA}
            siteOpens={siteOpens}
            earnedCredits={earnedCredits}
            classAttendance={classAttendance}
            libraryHours={libraryHours}
            onUpdateMetrics={(credits, attendance, hours) => {
              setEarnedCredits(credits);
              setClassAttendance(attendance);
              setLibraryHours(hours);
            }}
          />

        );
      case 'progress':
        return (
          <AcademicProgressView 
            grades={grades}
            onAddGradeClick={() => setShowLogGradeModal(true)}
            onDeleteGrade={handleDeleteGrade}
            cgpa={activeCGPA}
            onApplyCGPA={handleApplyCGPA}
          />
        );
      case 'expenses':
        return (
          <ExpenseTrackerView 
            expenses={expenses}
            tuition={tuition}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
            onToggleTuitionPayment={handleToggleTuitionPayment}
          />
        );
      case 'calendar':
        return (
          <CalendarView 
            deadlines={deadlines}
            onAddDeadline={handleAddDeadline}
            onDeleteDeadline={handleDeleteDeadline}
          />
        );
      case 'documents':
        return (
          <DocumentsView 
            folders={folders}
            materials={materials}
            shared={shared}
            onUploadMaterial={handleUploadMaterial}
            onDeleteMaterial={handleDeleteMaterial}
            onAddFolder={handleAddFolder}
            tier={profile.tier}
            onNavigate={handleNavigate}
          />
        );
      case 'payment':
        return (
          <PaymentView 
            profile={profile}
            ongoingPayments={ongoingPayments}
            onUploadReceipt={handleUploadReceipt}
            onNavigate={handleNavigate}
          />
        );
      case 'admin':
        return (
          <AdminView 
            allUsers={allUsers}
            allPayments={ongoingPayments}
            onApprovePayment={handleApprovePayment}
            onDeclinePayment={handleDeclinePayment}
            onUpdateUserTier={handleUpdateUserTier}
            onDeleteUser={handleDeleteUser}
            onNavigate={handleNavigate}
            isSupabaseConnected={isSupabaseConfigured}
          />
        );
      default:
        return null;
    }
  };

  // If viewing onboarding or credentials validations, skip headers
  const isOuterBoundary = currentView === 'landing' || currentView === 'login' || currentView === 'register' || currentView === 'admin';

  if (isOuterBoundary) {
    if (currentView === 'landing') {
      return <LandingView onNavigate={setCurrentView} isLoggedIn={Boolean(profile && profile.email && profile.email !== '')} />;
    }
    if (currentView === 'login') {
      return <LoginView onNavigate={setCurrentView} onLoginSuccess={handleLoginSuccess} />;
    }
    if (currentView === 'register') {
      return <RegisterView onNavigate={setCurrentView} onRegisterSuccess={handleRegisterSuccess} />;
    }
    if (currentView === 'admin') {
      return (
        <div className="min-h-screen bg-background text-on-background relative p-6 sm:p-10 font-sans antialiased selection:bg-primary/10">
          <div className="max-w-7xl mx-auto">
            <AdminView 
              allUsers={allUsers}
              allPayments={ongoingPayments}
              onApprovePayment={handleApprovePayment}
              onDeclinePayment={handleDeclinePayment}
              onUpdateUserTier={handleUpdateUserTier}
              onDeleteUser={handleDeleteUser}
              onNavigate={handleNavigate}
              isSupabaseConnected={isSupabaseConfigured}
            />
          </div>
        </div>
      );
    }
  }

  return (
    <div className="min-h-screen bg-background text-on-background relative font-sans antialiased overflow-x-hidden">
      
      {/* Platform Navigation shell Drawer sidebar */}
      <Sidebar 
        currentView={currentView}
        onNavigate={handleNavigate}
        isAdmin={profile.tier === 'admin'}
        onLogout={() => {
          setIsSidebarOpen(false);
          // Clear active session storage keys
          localStorage.removeItem('upgrade_active_profile');
          localStorage.removeItem('upgrade_active_user_email');
          localStorage.removeItem('upgrade_current_view');
          
          // Zero profile configuration to prevent leaks
          setProfile({
            fullname: '',
            matricNumber: '',
            email: '',
            phone: '',
            department: '',
            faculty: '',
            school: '',
            level: '100 Level',
            avatarUrl: '',
            tier: 'free'
          });
          setLastLoadedEmail('');
          setGrades([]);
          setDeadlines([]);
          setExpenses([]);
          setTuition([]);
          setFolders([]);
          setMaterials([]);
          setAppliedCGPA(null);
          setCurrentView('landing');
        }}
        onQuickCGPA={() => {
          setIsSidebarOpen(false);
          handleQuickCGPA();
        }}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpenSupabaseModal={() => setShowSupabaseModal(true)}
      />

      {/* Primary Context area */}
      <div className="lg:pl-64 flex flex-col min-h-screen transition-all select-none lg:select-auto">
        
        {/* Global top utilities bar */}
        <Header 
          profile={profile}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onMarkAsRead={handleMarkAsRead}
          onUpdateProfile={handleUpdateProfile}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* Viewport Core bounds */}
        <main className="flex-grow pt-24 pb-12 px-4 sm:px-8 max-w-[1240px] w-full mx-auto">
          {renderPlatformContent()}
        </main>
      </div>

      {/* STATIC LOG GRADE MODAL COMPONENT (ACCESSIBLE GLOBALLY IN APP SCRIPT) */}
      {showLogGradeModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 sm:p-6 overflow-y-auto">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in text-on-surface font-sans my-auto max-h-[90vh] flex flex-col">
            
            {/* Modal header details */}
            <div className="p-5 border-b border-outline-variant flex items-center justify-between bg-surface-container-low shrink-0">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h3 className="text-base font-bold text-on-surface">Log Student Grade</h3>
              </div>
              <button 
                onClick={() => setShowLogGradeModal(false)}
                className="text-outline hover:text-on-surface cursor-pointer text-base p-1.5"
              >
                ✕
              </button>
            </div>

            {/* Modal Input Form */}
            <form onSubmit={handleAddGrade} className="p-6 space-y-4 overflow-y-auto max-h-[60vh] flex-grow">
              
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-1 space-y-1.5">
                  <label className="text-xs font-bold text-outline uppercase tracking-wider">Course Code</label>
                  <input 
                    type="text" 
                    placeholder="e.g. CSC 302"
                    required
                    value={newGradeCourseCode}
                    onChange={(e) => setNewGradeCourseCode(e.target.value)}
                    className="w-full h-11 px-3 bg-surface border border-outline-variant rounded-xl text-xs font-black uppercase outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                
                <div className="col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-outline uppercase tracking-wider">Course Title</label>
                  <input 
                    type="text" 
                    placeholder="Database Management Sy..."
                    required
                    value={newGradeCourseName}
                    onChange={(e) => setNewGradeCourseName(e.target.value)}
                    className="w-full h-11 px-4 bg-surface border border-outline-variant rounded-xl text-xs font-semibold outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-outline uppercase tracking-wider">Credits Unit</label>
                  <select 
                    value={newGradeCredits}
                    onChange={(e) => setNewGradeCredits(Number(e.target.value))}
                    className="w-full h-11 px-2.2 bg-surface border border-outline-variant rounded-xl text-xs font-bold outline-none text-on-surface"
                  >
                    <option value={1}>1 Credit</option>
                    <option value={2}>2 Credits</option>
                    <option value={3}>3 Credits</option>
                    <option value={4}>4 Credits</option>
                    <option value={5}>5 Credits</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-outline uppercase tracking-wider">Expected Grade</label>
                  <select 
                    value={newGradeLetter}
                    onChange={(e) => setNewGradeLetter(e.target.value)}
                    className="w-full h-11 px-3 bg-surface border border-outline-variant rounded-xl text-xs font-bold outline-none text-on-surface"
                  >
                    <option value="A">Grade A</option>
                    <option value="B">Grade B</option>
                    <option value="C">Grade C</option>
                    <option value="D">Grade D</option>
                    <option value="F">Grade F</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-outline uppercase tracking-wider">Marks %</label>
                  <input 
                    type="number" 
                    min="0"
                    max="100"
                    required
                    value={newGradePercent}
                    onChange={(e) => setNewGradePercent(e.target.value)}
                    placeholder="85"
                    className="w-full h-11 px-4 bg-surface border border-outline-variant rounded-xl text-xs font-black font-mono outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant flex items-center justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowLogGradeModal(false)}
                  className="px-4 py-2 border border-outline-variant rounded-xl text-xs font-semibold hover:bg-surface-container text-on-surface-variant transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-bold hover:bg-primary-hover active:scale-95 transition-all shadow-sm cursor-pointer"
                >
                  Add Course Grade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dynamic Schedule Reminders Toast Container */}
      {activeReminders.length > 0 && (
        <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-3 max-w-sm w-[calc(100vw-2rem)] select-none">
          {activeReminders.map(r => (
            <div 
              key={r.id} 
              className={`bg-surface-container-lowest border-2 rounded-2xl p-4 shadow-xl flex flex-col gap-2 relative animate-fade-in transition-all ${
                r.urgency === 'high' 
                  ? 'border-error/70 bg-error-container/[0.03]' 
                  : r.urgency === 'medium' 
                    ? 'border-warning/70 bg-warning-container/[0.03]' 
                    : 'border-primary/50'
              }`}
            >
              {/* Close Button */}
              <button 
                onClick={() => {
                  setDismissedReminders(prev => [...prev, r.id]);
                }}
                className="absolute top-3 right-3 text-outline hover:text-on-surface cursor-pointer p-1 text-xs rounded-full hover:bg-surface-container transition-colors"
                title="Dismiss"
              >
                ✕
              </button>

              <div className="flex items-start gap-2.5 pr-6">
                <span className={`p-1.5 rounded-lg mt-0.5 ${
                  r.urgency === 'high' 
                    ? 'bg-error text-on-error' 
                    : r.urgency === 'medium' 
                      ? 'bg-warning text-on-warning' 
                      : 'bg-primary text-on-primary'
                }`}>
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="text-[10px] font-black text-on-surface uppercase tracking-wide leading-tight">
                    Approaching Deadline
                  </h4>
                  <p className="text-[10px] font-bold text-outline mt-0.5 uppercase tracking-wide">
                    {r.subject}
                  </p>
                  <p className="text-xs font-black text-on-surface leading-snug mt-1">
                    {r.title}
                  </p>
                </div>
              </div>

              {/* Progress and countdown display */}
              <div className="mt-1 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-outline">
                  <span>Time Allocated</span>
                  <span className={`${r.urgency === 'high' ? 'text-error animate-pulse' : r.urgency === 'medium' ? 'text-warning' : 'text-primary'}`}>
                    {r.timeLeft}
                  </span>
                </div>
                <div className="w-full bg-outline-variant/30 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${
                      r.urgency === 'high' 
                        ? 'bg-error' 
                        : r.urgency === 'medium' 
                          ? 'bg-warning' 
                          : 'bg-primary'
                    } transition-all duration-1000`}
                    style={{ width: `${r.percentLeft}%` }}
                  ></div>
                </div>
              </div>

              {/* Action triggers */}
              <div className="flex items-center justify-end gap-2 mt-1 pt-2 border-t border-outline-variant/30">
                <button 
                  onClick={() => {
                    setDismissedReminders(prev => [...prev, r.id]);
                  }}
                  className="px-2.5 py-1.5 text-[9px] font-black uppercase tracking-wider text-outline hover:text-on-surface hover:bg-surface-container rounded-lg transition-all cursor-pointer"
                >
                  Snooze
                </button>
                <button 
                  onClick={() => {
                    handleNavigate('calendar');
                  }}
                  className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-white rounded-lg transition-all cursor-pointer hover:opacity-90 active:scale-95 flex items-center gap-1 ${
                    r.urgency === 'high' 
                      ? 'bg-error' 
                      : r.urgency === 'medium' 
                        ? 'bg-warning' 
                        : 'bg-primary'
                  }`}
                >
                  Open Calendar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
