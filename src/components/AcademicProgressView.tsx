/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Award, BookOpen, CheckCircle, HelpCircle, FileSpreadsheet, PlusCircle, Trash, Sparkles } from 'lucide-react';
import { GradeItem } from '../types';

interface AcademicProgressViewProps {
  grades: GradeItem[];
  onAddGradeClick: () => void;
  onDeleteGrade: (id: string) => void;
  cgpa: number;
  onApplyCGPA: (newCgpa: number) => void;
}

export default function AcademicProgressView({ 
  grades, 
  onAddGradeClick, 
  onDeleteGrade, 
  cgpa,
  onApplyCGPA 
}: AcademicProgressViewProps) {
  
  // State for scale setting (4.0 point scale vs 5.0 point scale)
  const [gradeScale, setGradeScale] = useState<4 | 5>(() => {
    return cgpa > 4.0 ? 5 : 4;
  });

  const getAcademicStanding = (val: number, scale: number) => {
    if (val === 0) {
      return {
        standing: 'No GPA Recorded',
        description: 'Please add grades to compute'
      };
    }

    if (scale === 5) {
      if (val >= 4.50) {
        return {
          standing: 'First Class',
          description: 'Exceptional academic progress'
        };
      } else if (val >= 3.50) {
        return {
          standing: 'Second Class Upper',
          description: 'Very strong academic footing'
        };
      } else if (val >= 2.40) {
        return {
          standing: 'Second Class Lower',
          description: 'Good academic standing'
        };
      } else if (val >= 1.50) {
        return {
          standing: 'Third Class',
          description: 'Needs academic focus'
        };
      } else if (val >= 1.00) {
        return {
          standing: 'Pass',
          description: 'Academic probation warning'
        };
      } else {
        return {
          standing: 'Fail',
          description: 'Under sessional probation'
        };
      }
    } else {
      // 4.0 Scale
      if (val >= 3.50) {
        return {
          standing: 'Distinction',
          description: 'Excellent academic portfolio'
        };
      } else if (val >= 3.00) {
        return {
          standing: 'Upper Credit',
          description: 'Very strong sessional record'
        };
      } else if (val >= 2.50) {
        return {
          standing: 'Lower Credit',
          description: 'Satisfactory sessional progress'
        };
      } else if (val >= 2.00) {
        return {
          standing: 'Pass',
          description: 'Minimal completion level'
        };
      } else {
        return {
          standing: 'Fail / Probation',
          description: 'Academic warning status'
        };
      }
    }
  };

  const getGpaSubLabel = (val: number, scale: number) => {
    if (val === 0) return 'No sessional data';
    if (scale === 5) {
      if (val >= 4.50) return 'First Class threshold';
      if (val >= 3.50) return '2/1 honor bracket';
      if (val >= 2.40) return '2/2 honor bracket';
      if (val >= 1.50) return 'Third Class bracket';
      return 'Pass / probation warnings';
    } else {
      if (val >= 3.50) return 'Distinction division';
      if (val >= 3.00) return 'Upper Credit division';
      if (val >= 2.50) return 'Lower Credit division';
      if (val >= 2.00) return 'Pass level';
      return 'On probation warning';
    }
  };

  // States for dynamic calculation simulator
  const [simulatedCourses, setSimulatedCourses] = useState<{ id: number; name: string; credits: number; grade: string }[]>([]);

  const [newSimName, setNewSimName] = useState('');
  const [newSimCredits, setNewSimCredits] = useState(3);
  const [newSimGrade, setNewSimGrade] = useState('A');

  const gradePoints4: Record<string, number> = { 'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0 };
  const gradePoints5: Record<string, number> = { 'A': 5, 'B': 4, 'C': 3, 'D': 2, 'F': 0 };

  const activePoints = gradeScale === 4 ? gradePoints4 : gradePoints5;

  const handleAddSimCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSimName) return;
    setSimulatedCourses([
      ...simulatedCourses,
      {
        id: Date.now(),
        name: newSimName,
        credits: newSimCredits,
        grade: newSimGrade,
      }
    ]);
    setNewSimName('');
  };

  const handleRemoveSimCourse = (id: number) => {
    setSimulatedCourses(simulatedCourses.filter(c => c.id !== id));
  };

  // Calculate simulated GPA
  const totalSimCredits = simulatedCourses.reduce((sum, c) => sum + c.credits, 0);
  const totalSimPoints = simulatedCourses.reduce((sum, c) => sum + (c.credits * (activePoints[c.grade] || 0)), 0);
  const calculatedSimGPA = totalSimCredits > 0 ? (totalSimPoints / totalSimCredits) : 0.00;

  // Semester Trend Chart values
  const trendData = [
    { sem: 'Year 1 Sem 1', gpa: 3.42 },
    { sem: 'Year 1 Sem 2', gpa: 3.58 },
    { sem: 'Year 2 Sem 1', gpa: 3.74 },
    { sem: 'Year 2 Sem 2', gpa: cgpa },
  ];

  // CSV Grade Report Generator
  const downloadGradeCSV = () => {
    const headers = 'Course Code,Course Name,Credits,Letter Grade,Percentage,Status\r\n';
    const rows = grades.map(g => 
      `"${g.courseCode}","${g.courseName}",${g.credits},"${g.grade}",${g.percentage},"${g.status}"`
    ).join('\r\n');

    const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Up-Grade-Academic-Report-${profileMatricClean(grades[0]?.courseCode || 'Student')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const profileMatricClean = (raw: string) => {
    return raw ? raw.replace('/', '_') : 'STUDENT_REPORT';
  };

  return (
    <div className="space-y-8 animate-fade-in font-sans text-on-surface">
      
      {/* View Title */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-on-surface tracking-tight">Academic Progress Portfolio</h2>
          <p className="text-xs font-semibold text-outline">Manage grades, simulate CGPA, and track semester timelines.</p>
        </div>
        
        {/* CSV export action button */}
        <button 
          id="export-grading-report"
          onClick={downloadGradeCSV}
          className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-on-secondary rounded-xl text-xs font-bold hover:bg-secondary-hover shadow-sm transition-all cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export Excel Statement</span>
        </button>
      </section>

      {/* Metrics overview */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm">
          <p className="text-[10px] uppercase font-bold text-outline tracking-wider">CUMULATIVE GPA</p>
          <h3 className="text-2xl md:text-3xl font-black text-primary mt-1.5">{cgpa.toFixed(2)}</h3>
          <p className="text-[10px] text-secondary font-semibold mt-1">{getGpaSubLabel(cgpa, gradeScale)}</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm">
          <p className="text-[10px] uppercase font-bold text-outline tracking-wider">COMPLETED COURSES</p>
          <h3 className="text-2xl md:text-3xl font-black text-on-surface mt-1.5">{grades.length} Courses</h3>
          <p className="text-[10px] text-outline font-semibold mt-1">Across sessional entries</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm">
          <p className="text-[10px] uppercase font-bold text-outline tracking-wider">ACADEMIC STANDING</p>
          <h3 className="text-2xl md:text-3xl font-black text-secondary mt-1.5">{getAcademicStanding(cgpa, gradeScale).standing}</h3>
          <p className="text-[10px] text-secondary font-semibold mt-1">{getAcademicStanding(cgpa, gradeScale).description}</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm">
          <p className="text-[10px] uppercase font-bold text-outline tracking-wider">CUMULATIVE CREDITS</p>
          <h3 className="text-2xl md:text-3xl font-black text-tertiary mt-1.5">
            {grades.reduce((sum, g) => sum + g.credits, 0)} Units
          </h3>
          <p className="text-[10px] text-outline font-semibold mt-1">45 Units graduation benchmark</p>
        </div>
      </section>

      {/* Grid: SVG Trend Chart & Interactive CGPA Planner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Performance SVG chart container */}
        <section className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-outline-variant/50 mb-4">
              <Award className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-extrabold text-on-surface">GPA Performance Trend</h3>
            </div>
            
            {/* SVG line-art diagram */}
            <div className="relative w-full h-48 bg-surface-container-low rounded-xl border border-outline-variant/60 flex items-center justify-center p-4">
              <svg className="w-full h-full" viewBox="0 0 400 150">
                {/* Horizontal mesh grids */}
                <line x1="40" y1="30" x2="380" y2="30" stroke="#e7eeff" strokeWidth="1" strokeDasharray="3" />
                <line x1="40" y1="75" x2="380" y2="75" stroke="#e7eeff" strokeWidth="1" strokeDasharray="3" />
                <line x1="40" y1="120" x2="380" y2="120" stroke="#e7eeff" strokeWidth="1" strokeDasharray="3" />
                
                {/* Trend line path coordinates */}
                <path 
                  d="M 60,111 L 150,90 L 240,65 L 340,55" 
                  fill="none" 
                  stroke="#003d9b" 
                  strokeWidth="3.5" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Nodes markers */}
                <circle cx="60" cy="111" r="5" fill="#ffffff" stroke="#003d9b" strokeWidth="2.5" />
                <circle cx="150" cy="90" r="5" fill="#ffffff" stroke="#003d9b" strokeWidth="2.5" />
                <circle cx="240" cy="65" r="5" fill="#ffffff" stroke="#003d9b" strokeWidth="2.5" />
                <circle cx="340" cy="55" r="6" fill="#006c47" stroke="#82f9be" strokeWidth="3" />

                {/* Node tooltips text overlays */}
                <text x="60" y="130" fontSize="8" fontWeight="bold" fill="#737685" textAnchor="middle">SEM 1</text>
                <text x="150" y="130" fontSize="8" fontWeight="bold" fill="#737685" textAnchor="middle">SEM 2</text>
                <text x="240" y="130" fontSize="8" fontWeight="bold" fill="#737685" textAnchor="middle">SEM 3</text>
                <text x="340" y="130" fontSize="8" fontWeight="bold" fill="#737685" textAnchor="middle">SEM 4</text>

                <text x="60" y="98" fontSize="8.5" fontWeight="black" fill="#003d9b" textAnchor="middle">3.42</text>
                <text x="150" y="77" fontSize="8.5" fontWeight="black" fill="#003d9b" textAnchor="middle">3.58</text>
                <text x="240" y="52" fontSize="8.5" fontWeight="black" fill="#003d9b" textAnchor="middle">3.74</text>
                <text x="340" y="42" fontSize="9.5" fontWeight="black" fill="#006c47" textAnchor="middle">{cgpa.toFixed(2)}</text>
              </svg>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-outline-variant/60">
            <p className="text-[10px] text-outline leading-relaxed">
              * The green node represents your live active semester average, calculated sequentially from current logged courses.
            </p>
          </div>
        </section>

        {/* INTERACTIVE CGPA MULTIPLIER AND PLANNER */}
        <section className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant/50 mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="text-sm font-extrabold text-on-surface">Interactive CGPA Simulator</h3>
              </div>
              
              {/* Point scale toggle */}
              <div className="flex bg-surface-container rounded-sm p-0.5 border border-outline-variant text-[9px] font-bold">
                <button 
                  onClick={() => setGradeScale(4)}
                  className={`px-2.5 py-1 rounded-sm ${gradeScale === 4 ? 'bg-primary text-on-primary' : 'text-on-surface-variant'}`}
                >
                  4.0 Scale
                </button>
                <button 
                  onClick={() => setGradeScale(5)}
                  className={`px-2.5 py-1 rounded-sm ${gradeScale === 5 ? 'bg-primary text-on-primary' : 'text-on-surface-variant'}`}
                >
                  5.0 Scale
                </button>
              </div>
            </div>

            {/* List of active simulation records */}
            <div className="space-y-2 mb-4 max-h-[140px] overflow-y-auto pr-1">
              {simulatedCourses.map((c) => (
                <div key={c.id} className="flex justify-between items-center bg-surface border border-outline-variant/75 p-2 rounded-xl text-xs font-semibold">
                  <div className="truncate pr-4 w-1/2">
                    <p className="font-extrabold text-on-surface">{c.name}</p>
                    <p className="text-[9.5px] text-outline font-semibold mt-0.5">{c.credits} credit units</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-2 py-0.5 bg-primary-container/15 text-primary rounded-md font-extrabold">
                      {c.grade} ({activePoints[c.grade] || 0} pts)
                    </span>
                    <button 
                      onClick={() => handleRemoveSimCourse(c.id)}
                      className="text-outline hover:text-error hover:bg-error-container/20 p-1 rounded-lg cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Input additions form */}
            <form onSubmit={handleAddSimCourse} className="grid grid-cols-12 gap-2 mt-4">
              <input 
                value={newSimName}
                onChange={(e) => setNewSimName(e.target.value)}
                placeholder="Database Systems..."
                required
                className="col-span-6 h-9 px-3 bg-surface border border-outline-variant rounded-lg text-xs font-semibold outline-none focus:border-primary"
              />
              <select 
                value={newSimCredits}
                onChange={(e) => setNewSimCredits(Number(e.target.value))}
                className="col-span-3 h-9 bg-surface border border-outline-variant rounded-lg text-xs font-bold px-2 outline-none text-on-surface"
              >
                <option value={1}>1 Unit</option>
                <option value={2}>2 Units</option>
                <option value={3}>3 Units</option>
                <option value={4}>4 Units</option>
                <option value={5}>5 Units</option>
                <option value={6}>6 Units</option>
              </select>
              <select 
                value={newSimGrade}
                onChange={(e) => setNewSimGrade(e.target.value)}
                className="col-span-2 h-9 bg-surface border border-outline-variant rounded-lg text-xs font-bold px-2 outline-none text-on-surface"
              >
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
                <option value="E">E</option>
                <option value="F">F</option>
              </select>
              <button 
                type="submit"
                className="col-span-1 h-9 bg-primary text-on-primary rounded-lg flex items-center justify-center hover:bg-primary-hover shadow-sm active:scale-90 transition-transform cursor-pointer"
              >
                +
              </button>
            </form>
          </div>

          {/* Simulated GPA preview box with APPLY action trigger */}
          <div className="pt-4 border-t border-outline-variant mt-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-extrabold text-outline uppercase tracking-wider">Simulated CGPA Status</p>
              <p className="text-lg font-black text-primary mt-1">
                {calculatedSimGPA.toFixed(2)} <span className="text-xs font-semibold text-outline">/ {gradeScale.toFixed(1)}</span>
              </p>
            </div>
            
            <button 
              id="apply-sim-gpa"
              type="button"
              onClick={() => onApplyCGPA(calculatedSimGPA)}
              className="px-4 py-2 bg-primary text-on-primary text-xs font-black rounded-lg hover:bg-primary-hover active:scale-95 shadow-sm transition-all flex items-center gap-1 cursor-pointer"
            >
              <span>Apply to Dashboard</span>
            </button>
          </div>
        </section>

      </div>

      {/* Course breakdown Semester-wise dynamic logs table */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-outline-variant/60 mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-extrabold text-on-surface">Registered Semester Courses &amp; Grading</h3>
          </div>
          <button 
            id="semester-add-grade"
            onClick={onAddGradeClick}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-hover active:scale-95 transition-all shadow-sm select-none cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Course Record</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-semibold">
            <thead>
              <tr className="border-b border-outline-variant text-outline">
                <th className="py-3 font-bold uppercase tracking-wider">Course Code</th>
                <th className="py-3 font-bold uppercase tracking-wider">Course Title</th>
                <th className="py-3 text-center font-bold uppercase tracking-wider">Credits</th>
                <th className="py-3 text-center font-bold uppercase tracking-wider">Percentage</th>
                <th className="py-3 text-center font-bold uppercase tracking-wider">Letter Grade</th>
                <th className="py-3 text-center font-bold uppercase tracking-wider">Status Standing</th>
                <th className="py-3 text-right font-bold uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {grades.map((grade) => {
                const statusStyles: Record<string, string> = {
                  'Excellent': 'bg-secondary-container text-on-secondary-container border-secondary-container',
                  'Good': 'bg-primary-fixed text-on-primary-fixed border-primary-fixed-dim',
                  'Average': 'bg-tertiary-fixed text-on-tertiary-fixed border-tertiary-fixed-dim',
                  'Needs Improvement': 'bg-error-container text-on-error-container border-error-container',
                };
                return (
                  <tr key={grade.id} className="hover:bg-surface-container-low transition-colors group">
                    <td className="py-3 font-black text-primary">{grade.courseCode}</td>
                    <td className="py-3 text-on-surface truncate max-w-xs">{grade.courseName}</td>
                    <td className="py-3 text-center font-bold">{grade.credits}</td>
                    <td className="py-3 text-center font-mono">{grade.percentage}%</td>
                    <td className="py-3 text-center">
                      <span className="px-2.5 py-1 bg-surface border border-outline-variant rounded text-[11px] font-black text-primary">
                        {grade.grade}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${statusStyles[grade.status]}`}>
                        {grade.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button 
                        onClick={() => onDeleteGrade(grade.id)}
                        className="p-1 px-2.5 bg-error-container text-error border border-error/15 hover:bg-error-container/60 hover:border-error/30 rounded-lg text-[10px] font-bold select-none cursor-pointer transition-all uppercase"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
