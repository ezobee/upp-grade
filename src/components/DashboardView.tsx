/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookOpen, Calendar, CircleDollarSign, GraduationCap, Clock, Award, CheckCircle, Flame, PlusCircle, Trash2, ShieldCheck } from 'lucide-react';
import { UserProfile, GradeItem, Deadline, FinancialTransaction } from '../types';

interface DashboardViewProps {
  profile: UserProfile;
  grades: GradeItem[];
  deadlines: Deadline[];
  expenses: FinancialTransaction[];
  onNavigate: (view: 'login' | 'register' | 'landing' | 'dashboard' | 'progress' | 'expenses' | 'calendar' | 'documents' | 'admin') => void;
  onAddGradeClick: () => void;
  onDeleteGrade: (id: string) => void;
  cgpa: number;
  siteOpens: number;
  earnedCredits: number;
  classAttendance: number;
  libraryHours: number;
  onUpdateMetrics: (credits: number, attendance: number, hours: number) => void;
}

export default function DashboardView({ 
  profile, 
  grades, 
  deadlines, 
  expenses, 
  onNavigate,
  onAddGradeClick,
  onDeleteGrade,
  cgpa,
  siteOpens,
  earnedCredits,
  classAttendance,
  libraryHours,
  onUpdateMetrics
}: DashboardViewProps) {
  
  const [isEditingMetrics, setIsEditingMetrics] = useState(false);
  const [tempCredits, setTempCredits] = useState(earnedCredits);
  const [tempAttendance, setTempAttendance] = useState(classAttendance);
  const [tempHours, setTempHours] = useState(libraryHours);

  const handleStartEdit = () => {
    setTempCredits(earnedCredits);
    setTempAttendance(classAttendance);
    setTempHours(libraryHours);
    setIsEditingMetrics(true);
  };

  const handleSaveMetrics = () => {
    onUpdateMetrics(tempCredits, tempAttendance, tempHours);
    setIsEditingMetrics(false);
  };
  
  // Calculate financial overview
  const totalBudget = 200000;
  const totalSpent = expenses
    .filter(e => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0);
  
  const spentPercent = Math.min(100, Math.round((totalSpent / totalBudget) * 100));

  // Get Standing description
  const getStanding = (val: number) => {
    const is5Scale = val > 4.0;
    if (is5Scale) {
      if (val >= 4.5) return { text: 'First Class Honours', color: 'text-secondary bg-secondary-container/30 border-secondary-container' };
      if (val >= 3.5) return { text: 'Second Class Upper', color: 'text-primary bg-primary-container/10 border-primary-container/30' };
      if (val >= 2.4) return { text: 'Second Class Lower', color: 'text-tertiary bg-tertiary-fixed/35 border-tertiary-fixed/50' };
      if (val >= 1.5) return { text: 'Third Class Honours', color: 'text-yellow-600 bg-yellow-500/10 border-yellow-500/20' };
      return { text: 'Pass / Probation', color: 'text-error bg-error-container/30 border-error-container' };
    } else {
      if (val >= 3.5) return { text: 'First Class / Distinction', color: 'text-secondary bg-secondary-container/30 border-secondary-container' };
      if (val >= 3.0) return { text: 'Upper Credit / 2:1', color: 'text-primary bg-primary-container/10 border-primary-container/30' };
      if (val >= 2.5) return { text: 'Lower Credit / 2:2', color: 'text-tertiary bg-tertiary-fixed/35 border-tertiary-fixed/50' };
      if (val >= 2.0) return { text: 'Pass Division', color: 'text-yellow-600 bg-yellow-500/10 border-yellow-500/20' };
      return { text: 'Fail / Probation', color: 'text-error bg-error-container/30 border-error-container' };
    }
  };

  const standing = getStanding(cgpa);
  const is5Scale = cgpa > 4.0;
  const maxScaleValue = is5Scale ? 5.0 : 4.0;

  return (
    <div className="space-y-8 animate-fade-in font-sans text-on-surface">
      
      {/* Welcome Banner Card */}
      <section className="bg-primary text-on-primary rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-12 -mt-12 pointer-events-none"></div>
        
        <div className="space-y-2 z-10">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Good morning, {profile.fullname}.
          </h2>
          <p className="text-sm text-on-primary-container opacity-90 max-w-xl">
            You are enrolled in <span className="font-bold underline">{profile.department}</span> under the <span className="font-bold">{profile.school}</span>. Check your progress metrics below.
          </p>
        </div>

        <div className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl flex items-center gap-3 z-10">
          <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-on-primary-container/80 tracking-widest">STREAK LOG</p>
            <p className="text-sm font-bold">{siteOpens} Website Opens</p>
          </div>
        </div>
      </section>

      {/* Administrative Portal Link Card */}
      {profile.tier === 'admin' && (
        <section className="bg-surface-container-low border-2 border-dashed border-secondary/40 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 shadow-xs transition-colors">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h3 className="font-extrabold text-on-surface text-base">Administrative Control Console Authorized</h3>
              <p className="text-xs text-on-surface-variant font-medium mt-0.5 max-w-2xl leading-relaxed">
                As a system administrator, you have access to student databases, storage activation receipts, user privilege controls, and full student account termination tools.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('admin')}
            className="w-full sm:w-auto px-5 h-10 bg-secondary hover:bg-secondary-hover text-on-secondary rounded-xl text-xs font-black tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors active:scale-98 shadow-sm"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Manage Portal Profiles</span>
          </button>
        </section>
      )}

      {/* Grid Overview: GPA Circle & Financial Spent Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Cumulative GPA circular indicator card */}
        <section className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col justify-between shadow-sm min-h-[300px]">
          <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-extrabold text-on-surface">Cumulative GPA</h3>
            </div>
            <button 
              id="view-transcript-btn"
              onClick={() => onNavigate('progress')}
              className="text-xs font-bold text-primary hover:underline"
            >
              Academic Progress &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-grow">
            
            {/* Circular Graphic placeholder */}
            <div className="sm:col-span-5 flex justify-center relative py-4">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="54" strokeWidth="10" stroke="#f0f3ff" fill="transparent" />
                <circle cx="64" cy="64" r="54" strokeWidth="10" stroke="#003d9b" fill="transparent"
                  strokeDasharray={2 * Math.PI * 54}
                  strokeDashoffset={2 * Math.PI * 54 * (1 - cgpa / maxScaleValue)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center font-sans">
                <span className="text-3xl font-extrabold text-primary leading-none">{cgpa.toFixed(2)}</span>
                <span className="text-[10px] font-extrabold text-outline uppercase tracking-wider mt-1">out of {maxScaleValue.toFixed(2)}</span>
              </div>
            </div>

            {/* Explanatory Standing details */}
            <div className="sm:col-span-7 space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-outline">ACADEMIC STANDING STATUS</span>
                <div className={`p-2.5 rounded-lg text-xs font-bold border flex items-center justify-center ${standing.color}`}>
                  {standing.text}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-1">
                <div className="p-3 bg-surface border border-outline-variant rounded-xl text-center">
                  <p className="text-[10px] font-bold text-outline leading-none">TOTAL COURSES</p>
                  <p className="text-lg font-extrabold text-on-surface mt-2">{grades.length}</p>
                </div>
                <div className="p-3 bg-surface border border-outline-variant rounded-xl text-center">
                  <p className="text-[10px] font-bold text-outline leading-none">SEMESTER LEVEL</p>
                  <p className="text-lg font-extrabold text-on-surface mt-2">1st Sem</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Expense logger and visual progress */}
        <section className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col justify-between shadow-sm min-h-[300px]">
          <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <CircleDollarSign className="w-5 h-5 text-secondary" />
              <h3 className="text-sm font-extrabold text-on-surface">Monthly spent Overview</h3>
            </div>
            <button 
              id="view-budget-btn"
              onClick={() => onNavigate('expenses')}
              className="text-xs font-bold text-secondary hover:underline"
            >
              Expense Tracker &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-grow">
            
            {/* Spending stats text list */}
            <div className="sm:col-span-7 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-end text-xs font-bold text-outline">
                  <span>BUDGET PROGRESS</span>
                  <span className="text-on-surface">{spentPercent}% Spent</span>
                </div>
                
                {/* Horizontal progress indicators */}
                <div className="w-full bg-surface-container-low h-4 rounded-full border border-outline-variant overflow-hidden">
                  <div 
                    className="bg-secondary h-full rounded-full transition-all duration-500"
                    style={{ width: `${spentPercent}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-secondary-container/20 rounded-xl border border-secondary-container">
                <div>
                  <p className="text-[10px] uppercase font-bold text-on-secondary-container tracking-wider">Remaining Buffer</p>
                  <p className="text-base font-extrabold text-on-secondary-container mt-1">
                    ₦{(totalBudget - totalSpent).toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-outline tracking-wider">Total spent</p>
                  <p className="text-sm font-extrabold text-on-surface mt-1">
                    ₦{totalSpent.toLocaleString()} / ₦{totalBudget.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Circular Category indicator graph */}
            <div className="sm:col-span-5 flex justify-center py-2 relative">
              <svg className="w-28 h-28 transform -rotate-90">
                <circle cx="56" cy="56" r="44" strokeWidth="12" stroke="#dfe8ff" fill="transparent" />
                <circle cx="56" cy="56" r="44" strokeWidth="12" stroke="#006c47" fill="transparent"
                  strokeDasharray={2 * Math.PI * 44}
                  strokeDashoffset={2 * Math.PI * 44 * (1 - spentPercent / 100)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center font-sans">
                <span className="text-base font-extrabold text-secondary leading-none">₦{totalSpent.toLocaleString()}</span>
                <span className="text-[9px] font-bold text-outline uppercase mt-1">Spent</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Grid list: Recent Grades update ledger & Upcoming Deadlines layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Dynamic grades updates ledger */}
        <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant/60 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                <h3 className="text-sm font-extrabold text-on-surface">Recent Student Grades</h3>
              </div>
              <button 
                id="add-grade-overlay-btn"
                onClick={onAddGradeClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-hover active:scale-95 transition-all cursor-pointer shadow-sm select-none"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Log New Grade</span>
              </button>
            </div>

            <div>
              {/* Desktop view */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-semibold">
                  <thead>
                    <tr className="border-b border-outline-variant text-outline">
                      <th className="py-2.5 font-bold uppercase tracking-wider">Course</th>
                      <th className="py-2.5 font-bold uppercase tracking-wider">Component</th>
                      <th className="py-2.5 text-center font-bold uppercase tracking-wider">Grade</th>
                      <th className="py-2.5 text-center font-bold uppercase tracking-wider">Percentage</th>
                      <th className="py-2.5 text-right font-bold uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/50">
                    {grades.map((grade) => {
                      return (
                        <tr key={grade.id} className="hover:bg-surface-container-low transition-colors group">
                          <td className="py-3">
                            <p className="font-extrabold text-on-surface">{grade.courseCode}</p>
                            <p className="text-[10px] text-outline font-semibold mt-0.5 max-w-[150px] truncate">{grade.courseName}</p>
                          </td>
                          <td className="py-3 text-on-surface-variant">{grade.assignment}</td>
                          <td className="py-3 text-center">
                            <span className="px-2.5 py-1 bg-surface-container border border-outline-variant text-[11px] font-black text-primary rounded-md">
                              {grade.grade}
                            </span>
                          </td>
                          <td className="py-3 text-center font-mono text-on-surface">{grade.percentage}%</td>
                          <td className="py-3 text-right">
                            <button 
                              onClick={() => onDeleteGrade(grade.id)}
                              className="p-1.5 text-outline hover:text-error hover:bg-error-container/20 rounded-lg lg:opacity-0 lg:group-hover:opacity-100 transition-all cursor-pointer"
                              title="Delete this grade record"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card list view */}
              <div className="md:hidden space-y-3">
                {grades.map((grade) => (
                  <div key={grade.id} className="p-3.5 bg-surface border border-outline-variant rounded-xl space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="font-extrabold text-on-surface text-xs">{grade.courseCode}</span>
                        <p className="text-[10px] text-outline font-semibold leading-tight mt-0.5">{grade.courseName}</p>
                      </div>
                      <span className="px-2 py-0.5 bg-surface-container border border-outline-variant text-[10px] font-black text-primary rounded-md shrink-0">
                        {grade.grade}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2.5 border-t border-outline-variant/30">
                      <span className="text-[10.5px] text-on-surface-variant font-medium">
                        {grade.assignment} ({grade.percentage}%)
                      </span>
                      <button 
                        onClick={() => onDeleteGrade(grade.id)}
                        className="px-2 py-1 text-error bg-error-container/10 hover:bg-error-container/20 rounded-lg text-[10px] font-bold cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
                {grades.length === 0 && (
                  <div className="py-6 text-center text-outline text-xs">No grades added yet.</div>
                )}
              </div>
            </div>
          </div>
          
          <div className="pt-4 border-t border-outline-variant/60 mt-4 text-center">
            <p className="text-[10px] font-semibold text-outline">All grade calculations update the live Cumulative GPA above.</p>
          </div>
        </section>

        {/* Upcoming Academic Deadlines list */}
        <section className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant/60 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-secondary" />
                <h3 className="text-sm font-extrabold text-on-surface">Upcoming Deadlines</h3>
              </div>
              <button 
                onClick={() => onNavigate('calendar')}
                className="text-xs font-bold text-secondary hover:underline"
              >
                Calendar View &rarr;
              </button>
            </div>

            <div className="space-y-3.5">
              {deadlines.map((dl) => {
                const urgencyStyles = {
                  high: 'bg-error-container text-on-error-container border-error-container',
                  medium: 'bg-tertiary-fixed text-on-tertiary-fixed border-tertiary-fixed-dim',
                  low: 'bg-secondary-container text-on-secondary-container border-secondary-container',
                };
                return (
                  <div key={dl.id} className="flex gap-3.5 p-3.5 bg-surface border border-outline-variant hover:border-primary transition-all rounded-xl relative group">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-high text-on-surface flex flex-col items-center justify-center font-sans tracking-tight shrink-0">
                      <span className="text-[9px] font-black text-outline uppercase">{dl.date.split(' ')[0]}</span>
                      <span className="text-lg font-black leading-none mt-0.5">{dl.date.split(' ')[1]}</span>
                    </div>

                    <div className="space-y-1.5 flex-1 min-w-0">
                      <h4 className="text-xs font-extrabold text-on-surface truncate group-hover:text-primary transition-colors">
                        {dl.title}
                      </h4>
                      <p className="text-[10.5px] font-medium text-outline truncate">{dl.subject} • {dl.time}</p>
                      
                      <div className="flex items-center gap-2 pt-0.5">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${urgencyStyles[dl.urgency]}`}>
                          {dl.urgency}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant/60 mt-4 text-center">
            <p className="text-[10px] font-semibold text-outline">Synchronized with your official Google calendar integration.</p>
          </div>
        </section>
      </div>

      {/* Metrics Baseline Grid layout */}
      <section className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-xs font-extrabold text-outline uppercase tracking-widest">Academic Metrics Baseline</h3>
            <p className="text-[11px] text-outline font-medium mt-0.5">Customize your general target milestones and tracked performance statistics.</p>
          </div>
          <div className="shrink-0">
            {!isEditingMetrics ? (
              <button 
                onClick={handleStartEdit}
                className="px-4 py-2 bg-secondary text-on-secondary border border-outline-variant rounded-xl text-xs font-bold hover:bg-secondary-hover active:scale-95 transition-all shadow-sm cursor-pointer select-none"
              >
                ✏️ Edit Baseline Metrics
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsEditingMetrics(false)}
                  className="px-3.5 py-1.5 border border-outline-variant rounded-xl text-xs font-bold hover:bg-surface text-on-surface-variant cursor-pointer transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveMetrics}
                  className="px-4 py-1.5 bg-primary text-on-primary rounded-xl text-xs font-extrabold hover:bg-primary-hover active:scale-95 cursor-pointer transition-all shadow-sm"
                >
                  Save Metrics
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Total Earned Credits layout */}
          <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded-xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold text-outline uppercase tracking-wider">TOTAL EARNED CREDITS</p>
              {!isEditingMetrics ? (
                <>
                  <h4 className="text-xl font-extrabold text-on-surface mt-1">{earnedCredits} Credits</h4>
                  <p className="text-[10px] text-secondary font-semibold mt-1">45 Required for graduation</p>
                </>
              ) : (
                <div className="mt-1.5">
                  <input 
                    type="number"
                    min="0"
                    value={tempCredits}
                    onChange={(e) => setTempCredits(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full h-9 px-2 bg-surface border border-outline-variant rounded-lg text-xs font-extrabold text-on-surface focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                  <span className="text-[9px] text-outline font-medium mt-0.5 block">Manually logged units</span>
                </div>
              )}
            </div>
          </div>

          {/* Attendance progress check */}
          <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded-xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold text-outline uppercase tracking-wider">CLASS ATTENDANCE</p>
              {!isEditingMetrics ? (
                <>
                  <h4 className="text-xl font-extrabold text-on-surface mt-1">{classAttendance}% Average</h4>
                  <p className="text-[10px] text-secondary font-semibold mt-1">Above 75% visual cutoff</p>
                </>
              ) : (
                <div className="mt-1.5">
                  <input 
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={tempAttendance}
                    onChange={(e) => setTempAttendance(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                    className="w-full h-9 px-2 bg-surface border border-outline-variant rounded-lg text-xs font-extrabold text-on-surface focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                  <span className="text-[9px] text-outline font-medium mt-0.5 block">Class attendance percentage</span>
                </div>
              )}
            </div>
          </div>

          {/* Weekly library hours tracked */}
          <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded-xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-tertiary-container/10 text-tertiary flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold text-outline uppercase tracking-wider">LIBRARY WORK STUDY</p>
              {!isEditingMetrics ? (
                <>
                  <h4 className="text-xl font-extrabold text-on-surface mt-1">{libraryHours} Hours/Wk</h4>
                  <p className="text-[10px] text-primary font-semibold mt-1">Target is 12 Hours/Wk</p>
                </>
              ) : (
                <div className="mt-1.5">
                  <input 
                    type="number"
                    step="0.1"
                    min="0"
                    value={tempHours}
                    onChange={(e) => setTempHours(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full h-9 px-2 bg-surface border border-outline-variant rounded-lg text-xs font-extrabold text-on-surface focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                  <span className="text-[9px] text-outline font-medium mt-0.5 block">Hours tracked weekly</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
