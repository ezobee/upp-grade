/// <reference types="vite/client" />

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// The client is only initialized if URL and Key are available
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * SQL script for creating tables in Supabase SQL editor:
 * 
 * -- Create profile table
 * CREATE TABLE IF NOT EXISTS public.profiles (
 *   email TEXT PRIMARY KEY,
 *   fullname TEXT NOT NULL,
 *   matric_number TEXT,
 *   phone TEXT,
 *   school TEXT,
 *   faculty TEXT,
 *   department TEXT,
 *   level TEXT,
 *   avatar_url TEXT,
 *   updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 * 
 * -- Create grades table
 * CREATE TABLE IF NOT EXISTS public.grades (
 *   id TEXT PRIMARY KEY,
 *   user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
 *   course_code TEXT NOT NULL,
 *   course_name TEXT NOT NULL,
 *   assignment TEXT,
 *   grade TEXT,
 *   percentage INTEGER,
 *   status TEXT,
 *   feedback TEXT,
 *   credits INTEGER,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 * 
 * -- Create deadlines table
 * CREATE TABLE IF NOT EXISTS public.deadlines (
 *   id TEXT PRIMARY KEY,
 *   user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
 *   title TEXT NOT NULL,
 *   subject TEXT NOT NULL,
 *   date TEXT NOT NULL,
 *   time TEXT,
 *   urgency TEXT DEFAULT 'medium',
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 * 
 * -- Create expenses table
 * CREATE TABLE IF NOT EXISTS public.expenses (
 *   id TEXT PRIMARY KEY,
 *   user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
 *   description TEXT NOT NULL,
 *   category TEXT NOT NULL,
 *   amount NUMERIC NOT NULL,
 *   date TEXT NOT NULL,
 *   type TEXT NOT NULL,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 * 
 * -- Create tuition table
 * CREATE TABLE IF NOT EXISTS public.tuition (
 *   id TEXT PRIMARY KEY,
 *   user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
 *   title TEXT NOT NULL,
 *   due_date TEXT NOT NULL,
 *   amount NUMERIC NOT NULL,
 *   status TEXT NOT NULL,
 *   category TEXT NOT NULL,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 * 
 * -- Create folders table
 * CREATE TABLE IF NOT EXISTS public.folders (
 *   id TEXT PRIMARY KEY,
 *   user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
 *   name TEXT NOT NULL,
 *   file_count INTEGER DEFAULT 0,
 *   size TEXT DEFAULT '0.0 KB',
 *   color_class TEXT,
 *   bg_class TEXT,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 * 
 * -- Create materials table
 * CREATE TABLE IF NOT EXISTS public.materials (
 *   id TEXT PRIMARY KEY,
 *   user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
 *   folder_id TEXT REFERENCES public.folders(id) ON DELETE CASCADE,
 *   name TEXT NOT NULL,
 *   type TEXT,
 *   date_modified TEXT,
 *   size TEXT,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 */

// Safe wrappers to avoid crashes if Supabase is not configured
export async function getProfile(email: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('email', email)
    .single();
  
  if (error) {
    console.warn('Error fetching Supabase profile, or not existing:', error.message);
    return null;
  }
  return data;
}

export async function upsertProfile(profile: any) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      email: profile.email,
      fullname: profile.fullname,
      matric_number: profile.matricNumber,
      phone: profile.phone,
      school: profile.school,
      faculty: profile.faculty,
      department: profile.department,
      level: profile.level,
      avatar_url: profile.avatarUrl,
      tier: profile.tier || 'free',
      password: profile.password || null,
      updated_at: new Date().toISOString()
    })
    .select();

  if (error) {
    console.error('Error saving Supabase profile:', error.message);
    throw error;
  }
  return data;
}

export async function getAllProfilesDb() {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('updated_at', { ascending: false });

  if (error) {
    console.warn('Error loading all profiles from Supabase:', error.message);
    return [];
  }
  return data.map(p => ({
    fullname: p.fullname,
    matricNumber: p.matric_number || '',
    email: p.email,
    phone: p.phone || '',
    school: p.school || '',
    faculty: p.faculty || '',
    department: p.department || '',
    level: p.level || '100 Level',
    avatarUrl: p.avatar_url || '',
    tier: p.tier || 'free'
  }));
}

export async function deleteProfileDb(email: string) {
  if (!supabase) return;
  const { error } = await supabase
    .from('profiles')
    .delete()
    .eq('email', email);

  if (error) {
    console.error('Error deleting Supabase profile:', error.message);
    throw error;
  }
}

// Payment/Receipt DB routines
export async function getPaymentsDb(email: string) {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('user_email', email)
    .order('created_at', { ascending: false });

  if (error) {
    console.warn('Error loading payments for user:', error.message);
    return [];
  }
  return data.map(p => ({
    id: p.id,
    userEmail: p.user_email,
    userName: p.user_name || '',
    plan: p.plan,
    amount: Number(p.amount),
    receiptUrl: p.receipt_url,
    status: p.status,
    createdAt: p.created_at
  }));
}

export async function getAllPaymentsDb() {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.warn('Error loading all payments:', error.message);
    return [];
  }
  return data.map(p => ({
    id: p.id,
    userEmail: p.user_email,
    userName: p.user_name || '',
    plan: p.plan,
    amount: Number(p.amount),
    receiptUrl: p.receipt_url,
    status: p.status,
    createdAt: p.created_at
  }));
}

export async function upsertPaymentDb(pay: any) {
  if (!supabase) return null;
  const { error } = await supabase
    .from('payments')
    .upsert({
      id: pay.id,
      user_email: pay.userEmail,
      user_name: pay.userName,
      plan: pay.plan,
      amount: pay.amount,
      receipt_url: pay.receiptUrl,
      status: pay.status,
      created_at: pay.createdAt
    });

  if (error) {
    console.error('Error saving Supabase payment:', error.message);
    throw error;
  }
}

export async function getGrades(email: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('grades')
    .select('*')
    .eq('user_email', email)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error loading Supabase grades:', error.message);
    return null;
  }
  return data.map(g => ({
    id: g.id,
    courseCode: g.course_code,
    courseName: g.course_name,
    assignment: g.assignment,
    grade: g.grade,
    percentage: g.percentage,
    status: g.status,
    feedback: g.feedback,
    credits: g.credits
  }));
}

export async function insertGrade(email: string, grade: any) {
  if (!supabase) return null;
  const { error } = await supabase
    .from('grades')
    .insert({
      id: grade.id,
      user_email: email,
      course_code: grade.courseCode,
      course_name: grade.courseName,
      assignment: grade.assignment,
      grade: grade.grade,
      percentage: grade.percentage,
      status: grade.status,
      feedback: grade.feedback,
      credits: grade.credits
    });

  if (error) {
    console.error('Error adding Supabase grade:', error.message);
    throw error;
  }
}

export async function deleteGradeDb(id: string) {
  if (!supabase) return;
  const { error } = await supabase
    .from('grades')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting Supabase grade:', error.message);
    throw error;
  }
}

export async function getDeadlines(email: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('deadlines')
    .select('*')
    .eq('user_email', email)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error loading Supabase deadlines:', error.message);
    return null;
  }
  return data.map(d => ({
    id: d.id,
    title: d.title,
    subject: d.subject,
    date: d.date,
    time: d.time,
    urgency: d.urgency
  }));
}

export async function insertDeadline(email: string, dl: any) {
  if (!supabase) return null;
  const { error } = await supabase
    .from('deadlines')
    .insert({
      id: dl.id,
      user_email: email,
      title: dl.title,
      subject: dl.subject,
      date: dl.date,
      time: dl.time,
      urgency: dl.urgency
    });

  if (error) {
    console.error('Error adding Supabase deadline:', error.message);
    throw error;
  }
}

export async function deleteDeadlineDb(id: string) {
  if (!supabase) return;
  const { error } = await supabase
    .from('deadlines')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting Supabase deadline:', error.message);
    throw error;
  }
}

export async function getExpenses(email: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('expenses')
    .select('*')
    .eq('user_email', email)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error loading Supabase expenses:', error.message);
    return null;
  }
  return data.map(e => ({
    id: e.id,
    description: e.description,
    category: e.category,
    amount: Number(e.amount),
    date: e.date,
    type: e.type
  }));
}

export async function insertExpense(email: string, exp: any) {
  if (!supabase) return null;
  const { error } = await supabase
    .from('expenses')
    .insert({
      id: exp.id,
      user_email: email,
      description: exp.description,
      category: exp.category,
      amount: exp.amount,
      date: exp.date,
      type: exp.type
    });

  if (error) {
    console.error('Error adding Supabase expense:', error.message);
    throw error;
  }
}

export async function deleteExpenseDb(id: string) {
  if (!supabase) return;
  const { error } = await supabase
    .from('expenses')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting Supabase expense:', error.message);
    throw error;
  }
}

export async function getTuition(email: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('tuition')
    .select('*')
    .eq('user_email', email)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error loading Supabase tuition:', error.message);
    return null;
  }
  return data.map(t => ({
    id: t.id,
    title: t.title,
    dueDate: t.due_date,
    amount: Number(t.amount),
    status: t.status,
    category: t.category
  }));
}

export async function upsertTuitionItem(email: string, item: any) {
  if (!supabase) return null;
  const { error } = await supabase
    .from('tuition')
    .upsert({
      id: item.id,
      user_email: email,
      title: item.title,
      due_date: item.dueDate,
      amount: item.amount,
      status: item.status,
      category: item.category
    });

  if (error) {
    console.error('Error saving Supabase tuition fee:', error.message);
    throw error;
  }
}

export async function getFolders(email: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('folders')
    .select('*')
    .eq('user_email', email)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error loading Supabase folders:', error.message);
    return null;
  }
  return data.map(f => ({
    id: f.id,
    name: f.name,
    fileCount: f.file_count,
    size: f.size,
    colorClass: f.color_class,
    bgClass: f.bg_class
  }));
}

export async function upsertFolderDb(email: string, folder: any) {
  if (!supabase) return null;
  const { error } = await supabase
    .from('folders')
    .upsert({
      id: folder.id,
      user_email: email,
      name: folder.name,
      file_count: folder.fileCount,
      size: folder.size,
      color_class: folder.colorClass,
      bg_class: folder.bgClass
    });

  if (error) {
    console.error('Error saving Supabase folder:', error.message);
    throw error;
  }
}

export async function getMaterials(email: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('materials')
    .select('*')
    .eq('user_email', email)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error loading Supabase materials:', error.message);
    return null;
  }
  return data.map(m => ({
    id: m.id,
    name: m.name,
    type: m.type,
    dateModified: m.date_modified,
    size: m.size,
    folderId: m.folder_id
  }));
}

export async function insertMaterialDb(email: string, material: any) {
  if (!supabase) return null;
  const { error } = await supabase
    .from('materials')
    .insert({
      id: material.id,
      user_email: email,
      folder_id: material.folderId,
      name: material.name,
      type: material.type,
      date_modified: material.dateModified,
      size: material.size
    });

  if (error) {
    console.error('Error saving Supabase material:', error.message);
    throw error;
  }
}

export async function deleteMaterialDb(id: string) {
  if (!supabase) return;
  const { error } = await supabase
    .from('materials')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting Supabase material:', error.message);
    throw error;
  }
}
