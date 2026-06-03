/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { GraduationCap, Shield, Activity, RefreshCw, Users, BadgeAlert, Award, ArrowRight, Notebook, ChevronRight, CheckCircle2, BookOpen, Coins, Sparkles, Play, Pause, Download, Smartphone, Share, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import image assets for Vite Compilation bundling
import nigerianStudentHero from '../../IMAGE.png';
import nigerianStudentMale from '../assets/images/nigerian_student_male_1780269506237.png';
import nigerianStudentFemale from '../assets/images/nigerian_student_female_1780269524235.png';
import nigerianStudentsGroup from '../assets/images/nigerian_students_group_1780269546516.png';


interface LandingViewProps {
  onNavigate: (view: any) => void;
  isLoggedIn?: boolean;
}

const BrandLogosList = () => (
  <div className="flex items-center gap-16 md:gap-24 shrink-0 px-8">
    {/* Base 44 */}
    <div className="flex items-center gap-2.5 group">
      <svg className="w-8 h-8 text-on-surface shrink-0 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10" />
        <line x1="3" y1="14" x2="21" y2="14" stroke="white" strokeWidth="1.5" />
        <line x1="4" y1="17" x2="20" y2="17" stroke="white" strokeWidth="1.5" />
        <line x1="6" y1="20" x2="18" y2="20" stroke="white" strokeWidth="1.5" />
      </svg>
      <span className="text-[18px] font-extrabold tracking-tight text-on-surface group-hover:text-primary transition-colors">Base 44</span>
    </div>

    {/* Cognition */}
    <div className="flex items-center gap-2.5 group">
      <svg className="w-8 h-8 text-on-surface shrink-0 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="6" r="2.2" />
        <circle cx="7" cy="9" r="2.2" />
        <circle cx="17" cy="9" r="2.2" />
        <circle cx="7" cy="15" r="2.2" />
        <circle cx="17" cy="15" r="2.2" />
        <circle cx="12" cy="18" r="2.2" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
      <span className="text-[18px] font-black text-on-surface group-hover:text-primary transition-colors">Cognition</span>
    </div>

    {/* Blinkz Tech */}
    <div className="flex items-center group">
      <svg className="h-9 w-auto text-on-surface shrink-0 group-hover:text-primary transition-colors" viewBox="0 0 170 45" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(0, 5)">
          <text x="5" y="24" className="font-sans font-black text-2xl" fontStyle="italic">BLINKZTECH</text>
                  </g>
      </svg>
    </div>

    {/* Bridge */}
    <div className="flex items-center gap-2 group">
      <svg className="w-8 h-8 text-on-surface shrink-0 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="8" strokeDasharray="30 10" />
        <circle cx="12" cy="12" r="5" strokeDasharray="15 8" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="text-[18px] font-extrabold text-on-surface tracking-tight group-hover:text-primary transition-colors">Bridge</span>
        <span className="text-[7px] font-extrabold text-outline uppercase tracking-wider block transform scale-90 origin-left mt-0.5">a stripe company</span>
      </div>
    </div>
    <div className="flex items-center group">
      <svg className="h-9 w-auto text-on-surface shrink-0 group-hover:text-primary transition-colors" viewBox="0 0 170 45" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(0, 5)">
          <text x="5" y="24" className="font-sans font-black text-2xl" fontStyle="italic">TEGS</text>
                  </g>
      </svg>
    </div>

    {/* Basis */}
    <div className="flex items-center gap-2.5 group">
      <div className="w-8 h-8 rounded-full bg-on-surface flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
        <span className="text-white text-base font-black font-sans leading-none">B</span>
      </div>
      <span className="text-[18px] font-black text-on-surface group-hover:text-primary transition-colors">Basis</span>
    </div>

    {/* Brand CX */}
    <div className="flex items-center group">
      <svg className="h-9 w-auto text-on-surface shrink-0 group-hover:text-primary transition-colors" viewBox="0 0 150 40" fill="currentColor">
        <g transform="translate(5, 5)">
          <text x="0" y="26" className="font-sans font-black text-[22px]" letterSpacing="-0.5">Brandox</text>
          {/*<g transform="translate(68, 4)">
            <path d="M12,24 C5,24 1,20 1,12 C1,4 5,0 12,0 C17,0 20,2 21.5,5 L18,8 C17,6 15,4.5 12,4.5 C8,4.5 5.5,7.5 5.5,12 C5.5,16.5 8,19.5 12,19.5 C15.5,19.5 17.5,17.5 18.5,15.5" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M19,4 L31,20 M31,4 L19,20 C19,20 22,23 26,23 C31,23 35,20 35,20" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>*/}
        </g>
      </svg>
    </div>

    {/* Rime */}
    <div className="flex items-center gap-2 group">
      <svg className="w-8 h-8 text-on-surface shrink-0 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="6" width="2" height="12" rx="1" />
        <rect x="7" y="4" width="2" height="14" rx="1" />
        <rect x="11" y="8" width="2" height="10" rx="1" />
        <circle cx="16" cy="12" r="1.5" />
      </svg>
      <span className="text-[18px] font-black text-on-surface tracking-tight group-hover:text-primary transition-colors">rime</span>
    </div>

    {/* WRITER */}
    <div className="flex items-center group">
      <span className="text-xl font-black tracking-widest text-on-surface uppercase font-sans border-b-2 border-on-surface group-hover:text-primary group-hover:border-primary transition-all">WRITER</span>
    </div>

    {/* meter */}
    <div className="flex items-center group">
      <span className="text-2xl font-bold tracking-tight text-on-surface font-sans lowercase group-hover:text-primary transition-colors">meter</span>
    </div>

    {/* customer.io */}
    <div className="flex items-center gap-1.5 group">
      <svg className="w-6 h-6 text-on-surface shrink-0 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="13 17 18 12 13 7" />
        <polyline points="6 17 11 12 6 7" />
      </svg>
      <span className="text-[17px] font-black text-on-surface tracking-tight group-hover:text-primary transition-colors">customer.io</span>
    </div>

    {/* SHORTCUT */}
    <div className="flex items-center group">
      <span className="text-xl font-extrabold tracking-widest text-on-surface font-mono group-hover:text-primary transition-colors">SHORTCUT</span>
    </div>

    {/* persona */}
    <div className="flex items-center gap-2.5 group">
      <svg className="w-6 h-6 text-on-surface shrink-0 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1="12" y1="5" x2="12" y2="15" />
        <line x1="8" y1="8" x2="16" y2="12" />
        <line x1="8" y1="12" x2="16" y2="8" />
        <line x1="5" y1="19" x2="19" y2="19" strokeWidth="3" />
      </svg>
      <span className="text-[18px] font-extrabold text-on-surface tracking-tight group-hover:text-primary transition-colors">persona</span>
    </div>
  </div>
);

const LaptopVideoShowcase = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const steps = [
    {
      title: "Main Dashboard",
      description: "Smart academic hub with instant CGPA gauges & course load grids.",
      icon: GraduationCap,
      renderScreen: () => (
        <div className="p-3 md:p-4 flex flex-col h-full bg-slate-900 text-slate-100">
          {/* Header */}
          <div className="flex justify-between items-center mb-3 border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] md:text-xs font-bold text-slate-300">Alex's Up-Grade Portal</span>
            </div>
            <div className="bg-primary/20 text-primary border border-primary/30 text-[8px] md:text-[9px] px-2 py-0.5 rounded-full font-bold">
              4.82 CGPA Goal
            </div>
          </div>
          
          {/* Main content grid */}
          <div className="grid grid-cols-2 gap-3 flex-1 overflow-hidden">
            {/* GPA Progress Circle representation */}
            <div className="bg-slate-850 p-2 md:p-3 rounded-xl border border-slate-800 flex flex-col justify-center items-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent"></div>
              <span className="text-[8px] md:text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1">Current GPA</span>
              <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full border-4 border-slate-800 border-t-indigo-500 transform rotate-45">
                <div className="transform -rotate-45 text-center">
                  <span className="text-xs md:text-sm font-black text-white">4.50</span>
                  <span className="text-[6px] md:text-[7px] block text-slate-400">/ 5.0</span>
                </div>
              </div>
              <span className="text-[8px] md:text-[9px] text-green-400 mt-1 md:mt-2 font-semibold">First Class Standing</span>
            </div>

            {/* Daily Schedule Card */}
            <div className="bg-slate-850 p-2 md:p-3 rounded-xl border border-slate-800 flex flex-col justify-between overflow-hidden">
              <div>
                <span className="text-[8px] md:text-[9px] font-bold text-slate-400 block mb-1">Lectures Today</span>
                <div className="space-y-1">
                  <div className="p-1 px-1.5 bg-indigo-500/10 border-l-2 border-indigo-500 rounded text-[8px]">
                    <span className="font-extrabold block text-slate-200">EEE 511</span>
                    <span className="text-slate-400 block text-[6px] md:text-[7px]">09:00 AM • LTB 1</span>
                  </div>
                  <div className="p-1 px-1.5 bg-purple-500/10 border-l-2 border-purple-500 rounded text-[8px]">
                    <span className="font-extrabold block text-slate-200">CPE 513</span>
                    <span className="text-slate-400 block text-[6px] md:text-[7px]">11:30 AM • LTB 3</span>
                  </div>
                </div>
              </div>
              <span className="text-[7px] md:text-[8px] text-indigo-400 font-medium">
                Full schedule →
              </span>
            </div>
          </div>

          {/* Bottom status strip */}
          <div className="mt-2 bg-slate-855 border border-slate-800 p-1.5 rounded-lg flex items-center justify-between text-[8px] md:text-[9px]">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
              <span className="text-slate-300">Continuous Assessment: 32 / 40 Avg</span>
            </div>
            <span className="text-slate-500 font-mono text-[7px] md:text-[8px]">Synced</span>
          </div>
        </div>
      )
    },
    {
      title: "Lecture Summarizer",
      description: "Auto-transcribe noisy class voice records & generate clean study notes.",
      icon: BookOpen,
      renderScreen: () => (
        <div className="p-3 md:p-4 flex flex-col h-full bg-slate-900 text-slate-100">
          <div className="flex justify-between items-center mb-2 border-b border-slate-800 pb-1.5">
            <span className="text-[10px] md:text-xs font-bold text-slate-300">AI Lecture Intelligence</span>
            <span className="text-[7px] md:text-[8px] bg-teal-500/20 text-teal-400 px-2 py-0.5 rounded font-mono">PDF + Audio</span>
          </div>

          <div className="flex-1 flex flex-col gap-2 overflow-hidden justify-center text-left">
            {/* Simulated processing timeline */}
            <div className="bg-slate-850 p-2 rounded-lg border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-[8px] md:text-[9px]">
                <span className="text-slate-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping"></span>
                  Processing: EEE_Lecture_04.mp3
                </span>
                <span className="text-teal-400 font-bold">88%</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-teal-500 rounded-full" style={{width: '88%'}}></div>
              </div>
            </div>

            {/* Live generated notes box with typewriter aesthetic */}
            <div className="bg-slate-950 p-2 md:p-3 rounded-lg border border-slate-800 font-mono text-[7.5px] md:text-[8.5px] text-slate-300 space-y-1 overflow-hidden flex-1 selection:bg-teal-500/20">
              <p className="text-teal-400 font-bold text-[8px] md:text-[9px] mb-0.5">Live Generated Bullet Points:</p>
              <div className="space-y-1 leading-tight">
                <p className="flex items-start gap-1">
                  <span className="text-teal-500">•</span>
                  <span><strong>Kirchhoff's Voltage Law:</strong> Sum of all potential differences in a closed loop equals zero.</span>
                </p>
                <p className="flex items-start gap-1">
                  <span className="text-teal-500">•</span>
                  <span><strong>Formulas:</strong> Σ V_k = 0 (Conservative fields only).</span>
                </p>
                <p className="flex items-start gap-1 text-slate-400 hidden sm:flex">
                  <span className="text-teal-500">•</span>
                  <span><strong>Application:</strong> Mesh analysis in circuit networks.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Finance & Rent Tracker",
      description: "Manage off-campus accommodation rent dues & plan student budgets.",
      icon: Coins,
      renderScreen: () => (
        <div className="p-3 md:p-4 flex flex-col h-full bg-slate-900 text-slate-100">
          <div className="flex justify-between items-center mb-2 border-b border-slate-800 pb-1.5">
            <span className="text-[10px] md:text-xs font-bold text-slate-300">Wallet &amp; Rent Tracker</span>
            <span className="text-[7px] md:text-[8px] bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded font-mono">SECURE</span>
          </div>

          <div className="grid grid-cols-2 gap-3 flex-1 overflow-hidden text-left">
            {/* Left box: Accommodation Rent alert card */}
            <div className="bg-slate-850 p-2 md:p-2.5 rounded-xl border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-[8px] md:text-[8.5px] font-bold text-slate-400 block mb-0.5">Rent Countdown</span>
                <span className="text-xs md:text-sm font-black text-rose-450 block leading-tight">₦ 180,000</span>
                <span className="text-[7px] md:text-[8px] text-rose-400 block mt-0.5 font-mono">Due in 45 Days</span>
              </div>
              
              <div className="space-y-1">
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{width: '75%'}}></div>
                </div>
                <div className="flex justify-between text-[6px] md:text-[7px] text-slate-500">
                  <span>Saved: ₦135K</span>
                  <span>75%</span>
                </div>
              </div>
            </div>

            {/* Right box: Monthly spending items */}
            <div className="bg-slate-850 p-2 md:p-2.5 rounded-xl border border-slate-800 flex flex-col justify-between overflow-hidden">
              <div>
                <span className="text-[8px] md:text-[8.5px] font-bold text-slate-400 block mb-1">Weekly Expenses</span>
                <div className="space-y-0.5 md:space-y-1">
                  <div className="flex justify-between items-center text-[7.5px] md:text-[8px] p-0.5 rounded text-slate-300">
                    <span>🍽️ Food Log</span>
                    <span className="font-bold text-amber-400">₦ 12,500</span>
                  </div>
                  <div className="flex justify-between items-center text-[7.5px] md:text-[8px] p-0.5 rounded text-slate-300">
                    <span>🚌 Transport</span>
                    <span className="font-bold text-amber-400">₦ 3,200</span>
                  </div>
                  <div className="flex justify-between items-center text-[7.5px] md:text-[8px] p-0.5 rounded text-slate-200">
                    <span>⚡ Fuel</span>
                    <span className="font-bold text-amber-400">₦ 8,000</span>
                  </div>
                </div>
              </div>
              <span className="text-[7.5px] text-green-400 font-semibold block mt-0.5">Within Safe Limit ✓</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Smart Study AI",
      description: "Instant syllabus answers & customized academic grading insights.",
      icon: Sparkles,
      renderScreen: () => (
        <div className="p-3 md:p-4 flex flex-col h-full bg-slate-900 text-slate-100">
          <div className="flex justify-between items-center mb-2 border-b border-slate-800 pb-1.5">
            <span className="text-[10px] md:text-xs font-bold text-slate-300">Up-Grade AI Companion</span>
            <span className="text-[7px] md:text-[8px] bg-violet-500/20 text-violet-400 px-2 py-0.5 rounded font-mono">Gemini API</span>
          </div>

          <div className="flex-1 flex flex-col gap-2 overflow-hidden text-left justify-center">
            {/* User prompt box */}
            <div className="bg-slate-850 p-1.5 px-2 rounded-lg border border-slate-800 text-[8px] md:text-[8.5px] text-slate-300 italic self-end max-w-[85%]">
              "How can I secure an A grade in CVE 503?"
            </div>

            {/* AI Response chat box */}
            <div className="bg-primary/10 border border-primary/20 p-2 rounded-lg text-[8px] md:text-[9px] text-slate-200 self-start max-w-[95%] space-y-0.5">
              <span className="text-primary font-bold block text-[7px] uppercase tracking-wider">AI Study Partner:</span>
              <p className="leading-normal">
                Based on previous papers: focus studies on <strong>Concrete Mix Design</strong>. Complete 2 mock tests to guarantee a score boost!
              </p>
            </div>
          </div>
        </div>
      )
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveTab((current) => (current + 1) % steps.length);
          return 0;
        }
        return prev + 1;
      });
    }, 45); // Cycle steps every 4.5 seconds

    return () => clearInterval(interval);
  }, [isPlaying, steps.length, activeTab]);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Laptop Wrapper Layout */}
      <div className="relative w-full max-w-[480px] p-1 shadow-inner">
        {/* Screen Bezel & Container */}
        <div className="relative rounded-t-xl border-4 border-slate-800 bg-slate-950 p-1 md:p-1.5 pb-2.5 md:pb-3 shadow-2xl">
          {/* Top Camera Bead */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-4 h-[3px] bg-slate-900 rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-slate-950 rounded-full"></div>
          </div>

          {/* Browser / Application Screen Shell */}
          <div className="relative aspect-[16/10] rounded overflow-hidden bg-slate-900 border border-slate-800">
            {/* Mock Header URL bar */}
            <div className="bg-slate-950 h-5 px-3 flex items-center justify-between border-b border-slate-800 text-[7px] text-slate-500 font-sans select-none">
              <div className="flex gap-1">
                <span className="w-1 h-1 rounded-full bg-rose-500/80"></span>
                <span className="w-1 h-1 rounded-full bg-amber-500/80"></span>
                <span className="w-1 h-1 rounded-full bg-green-500/80"></span>
              </div>
              <div className="bg-slate-900 px-4 py-0.5 rounded text-slate-400 font-medium tracking-tight text-center w-32 truncate">
                https://upgrade.portal/dashboard
              </div>
              <div className="w-4"></div>
            </div>

            {/* Inner Dashboard View Screen */}
            <div className="relative h-[calc(100%-20px)] w-full">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    idx === activeTab 
                      ? 'opacity-100 translate-x-0 scale-100 pointer-events-auto' 
                      : 'opacity-0 translate-x-4 scale-95 pointer-events-none'
                  }`}
                >
                  {step.renderScreen()}
                </div>
              ))}
            </div>

            {/* Ambient Screen reflection lines */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/2 to-transparent pointer-events-none"></div>
          </div>
        </div>

        {/* Laptop Keyboard & Lower Deck Bezel Layout */}
        <div className="relative -mt-0.5 h-3 bg-gradient-to-b from-slate-200 to-slate-400 dark:from-slate-700 dark:to-slate-900 rounded-b-lg border-t border-slate-150 py-0.5 shadow-md flex justify-center items-start select-none">
          {/* Front Center Lid Opening Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[3px] bg-slate-350 dark:bg-slate-800 rounded-b"></div>
        </div>
      </div>

      {/* Embedded controls beneath the laptop */}
      <div className="mt-4 bg-slate-900/90 border border-slate-850 p-1.5 rounded-xl w-full max-w-[440px] flex items-center justify-between gap-2.5 scale-90 sm:scale-100">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-1 px-2.5 bg-slate-850 hover:bg-slate-800 text-slate-300 rounded font-mono text-[9px] font-bold transition-all cursor-pointer flex items-center gap-1 focus:outline-none shrink-0"
        >
          {isPlaying ? (
            <>
              <Pause className="w-2.5 h-2.5 text-amber-400" />
              <span>PAUSE DEMO</span>
            </>
          ) : (
            <>
              <Play className="w-2.5 h-2.5 text-emerald-400" />
              <span>PLAY WALKTHROUGH</span>
            </>
          )}
        </button>

        {/* Live Step Progress indicators */}
        <div className="flex items-center gap-1">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveTab(idx);
                  setProgress(0);
                }}
                className={`flex items-center gap-1 py-1 px-1.5 rounded text-[8px] font-bold cursor-pointer transition-all ${
                  idx === activeTab
                    ? 'bg-primary text-on-primary font-extrabold'
                    : 'bg-slate-850 text-slate-400 hover:text-slate-200'
                }`}
                title={step.title}
              >
                <Icon className="w-3 h-3" />
                <span className="hidden md:inline-block max-w-[60px] truncate">{step.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default function LandingView({ onNavigate, isLoggedIn }: LandingViewProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPwaModal, setShowPwaModal] = useState(false);
  const [pwaPlatform, setPwaPlatform] = useState<'ios' | 'android' | 'other'>('other');
  const [isInstalled, setIsInstalled] = useState(false);
  const [showFloatingBanner, setShowFloatingBanner] = useState(true);

  useEffect(() => {
    // Detect if app is already installed/running as standalone
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsInstalled(true);
    }

    // Detect platform
    const ua = window.navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) {
      setPwaPlatform('ios');
    } else if (/android/.test(ua)) {
      setPwaPlatform('android');
    } else {
      setPwaPlatform('other');
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      console.log('beforeinstallprompt event triggered & saved');
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      console.log('App was successfully installed');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to install prompt: ${outcome}`);
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      setShowPwaModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background relative overflow-x-hidden">
      {/* Top Nab Bar */}
      <nav className="bg-surface-container-lowest border-b border-outline-variant fixed top-0 w-full z-50">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4 md:gap-10">
            <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => onNavigate('landing')}>
              <img 
                src="/UP-GRADE LOGO.png" 
                alt="Up-Grade Logo" 
                referrerPolicy="no-referrer"
                className="h-7 sm:h-8 md:h-9 w-auto object-contain"
              />
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#modules" className="text-primary font-semibold border-b-2 border-primary pb-1 py-1 font-sans text-sm hover:opacity-95 transition-all">Modules</a>
              <a href="#benefits" className="text-on-surface-variant font-medium hover:text-primary font-sans text-sm transition-all">Benefits</a>
              <a href="#pricing" className="text-on-surface-variant font-medium hover:text-primary font-sans text-sm transition-all">Pricing</a>
              <a href="#sponsors" className="text-on-surface-variant font-medium hover:text-primary font-sans text-sm transition-all">Sponsors</a>
              <a href="#resources" className="text-on-surface-variant font-medium hover:text-primary font-sans text-sm transition-all">Resources</a>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            {!isInstalled && (
              <button
                id="landing-navbar-install-btn"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 bg-primary/10 text-primary hover:bg-primary/20 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap border border-primary/20"
                title="Download this website as an application on your device"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden xs:inline">Install App</span>
                <span className="xs:hidden">Install</span>
              </button>
            )}
            <button 
              id="landing-login-btn"
              onClick={() => onNavigate('login')}
              className="px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Login
            </button>
            <button 
              id="landing-signup-btn"
              onClick={() => onNavigate('register')}
              className="px-3 sm:px-5 py-2 sm:py-2.5 bg-primary text-on-primary text-xs sm:text-sm font-semibold rounded-lg hover:bg-primary-hover shadow-sm active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span className="hidden sm:inline">Create Account</span>
              <span className="sm:hidden">Sign Up</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-20 px-6">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 z-10">
              <a 
                href="https://www.nuc.edu.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary-fixed text-on-primary-fixed-variant rounded-full text-xs font-semibold select-none border border-outline-variant hover:opacity-90 transition-all"
              >
                <span className="flex h-2 w-2 rounded-full bg-primary-container animate-pulse"></span>
                Official NUC Standards &amp; Quality Guidelines &rarr;
              </a>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-tight">
                Turn Every Semester into a <span className="text-primary">Step Toward a Better CGPA.</span>
              </h1>
              
              <p className="text-base text-on-surface-variant leading-relaxed max-w-xl">
                Empower your educational milestones with Up-Grade. Track your GPA / CGPA to attain a minimu of 4.00 CGPA, manage your daily student finances in Naira (₦), and archive sessional lecture notes in one unified space.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button 
                  id="hero-cta-signup"
                  onClick={() => onNavigate('register')}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-primary text-on-primary rounded-xl font-bold shadow-md hover:shadow-lg hover:bg-primary-hover active:scale-95 transition-all duration-150 cursor-pointer text-center"
                >
                  Create Your Student Account
                </button>
                <button 
                  id="hero-cta-signin"
                  onClick={() => onNavigate('login')}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-primary text-primary rounded-xl font-bold hover:bg-surface-container active:scale-95 transition-all duration-150 cursor-pointer text-center"
                >
                  Sign In
                </button>
              </div>
              
              {!isInstalled && (
                <div className="pt-1.5 flex justify-start">
                  <button 
                    onClick={handleInstallClick}
                    className="inline-flex items-center gap-2 px-4.5 py-3 bg-primary/5 hover:bg-primary/10 text-primary hover:text-primary-hover rounded-xl text-xs sm:text-sm font-bold border border-primary/25 hover:border-primary/40 transition-all cursor-pointer active:scale-95"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Download App on Your Phone &rarr;</span>
                  </button>
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4 sm:pt-6">
                <div className="flex -space-x-3 shrink-0">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-primary-container flex items-center justify-center text-white font-bold text-sm">U</div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-secondary flex items-center justify-center text-white font-bold text-sm">O</div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-tertiary-fixed-dim flex items-center justify-center text-on-surface font-bold text-sm">E</div>
                </div>
                <p className="text-xs font-semibold text-on-surface-variant flex items-center gap-1.5 p-2 bg-surface-container-low px-3 rounded-full border border-outline-variant max-w-full overflow-hidden text-ellipsis">
                  <Award className="w-4 h-4 text-primary shrink-0" />
                  <span className="truncate">Used by 15,000+ students across Nigeria</span>
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-primary-container/15 blur-3xl rounded-full"></div>
              
                <div className="relative rounded-xl overflow-hidden">
                  <img 
                    src={nigerianStudentHero} 
                    alt="Nigerian Student Workspace" 
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain rounded-xl max-h-[600px] transition-transform duration-700 font-sans text-xs text-outline mx-auto block"
                  />
                 {/* {/* Glassy Live stream overlay badge representation 
                  <div className="absolute top-3 left-3 bg-primary text-on-primary text-[10px] font-black uppercase px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
                    <span>Live Showcase</span>
                  </div>
                  
                  {/* Simulated Profile Dashboard Overlay for Alex Jones from computer engineering 
                  <div className="absolute bottom-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-white/10 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full border border-primary/50 bg-primary/20 flex items-center justify-center text-primary font-black text-xs">AJ</div>
                      <div>
                        <span className="block text-[11px] font-black tracking-tight text-white leading-tight">Alex Jones</span>
                        <span className="block text-[9px] text-white/60">Computer Engineering (UNILAG)</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="block text-[8px] font-bold text-primary tracking-widest uppercase">Target Meets</span>
                      <span className="block text-[12px] font-black text-green-400 tracking-tight">4.82 CGPA</span>
                    </div>
                  </div>*/}
                </div>
            </div>
          </div>
        </section>

        {/* Sponsors Section */}
        <section id="sponsors" className="py-14 bg-surface-container-lowest">
          <style>{`
            @keyframes scroll-marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-scroll-marquee {
              animation: scroll-marquee 42s linear infinite;
            }
            .animate-scroll-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
          <div className="max-w-[1280px] mx-auto">
            <p className="text-[10px] uppercase font-bold text-outline tracking-[0.25em] font-mono text-center mb-8 select-none">
              TRUSTED BY SCHOLARS &amp; SPONSORS
            </p>
            
            <div className="relative w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)] select-none">
              <div className="flex animate-scroll-marquee whitespace-nowrap min-w-max py-2">
                <BrandLogosList />
                <BrandLogosList />
              </div>
            </div>
          </div>
        </section>

        {/* Platform Overview Modules Section */}
        <section id="modules" className="bg-surface-container-low py-20 px-6 border-y border-outline-variant">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16 space-y-3">
              <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface">Modules Built for Excellence</h2>
              <p className="text-base text-on-surface-variant max-w-2xl mx-auto">
                Carefully tuned tools designed to eliminate student admin workload, enabling you to focus on getting that First Class or Second Class Upper.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Academic Tracker Card */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant hover:border-primary hover:shadow-lg transition-all group flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-primary-fixed text-on-primary-fixed rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Activity className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-on-surface mb-3">GP &amp; CGPA Tracker</h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant mb-8">
                    Visualize CGPA trends, record sessional semester grades, and forecast GPA requirements benchmarked tightly against Senate-approved scales.
                  </p>
                </div>
                
                <div className="pt-4 border-t border-outline-variant">
                  <ul className="space-y-3 font-semibold text-xs text-on-surface-variant">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4.5 h-4.5 text-secondary" /> 
                      Scale-based target modeling
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4.5 h-4.5 text-secondary" /> 
                      NUC 5.0 CGPA standard alignments
                    </li>
                  </ul>
                </div>
              </div>

              {/* Expense Manager Card */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant hover:border-primary hover:shadow-lg transition-all group flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-secondary-fixed text-on-secondary-fixed rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Notebook className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-on-surface mb-3">Student Finance (₦)</h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant mb-8">
                    Keep tabs on tuition dues, off-campus or hostel rent, textbook prints, daily transportation, sessional feeding budgets, and pocket money.
                  </p>
                </div>
                
                <div className="pt-4 border-t border-outline-variant">
                  <ul className="space-y-3 font-semibold text-xs text-on-surface-variant">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4.5 h-4.5 text-secondary" /> 
                      Naira budget &amp; ledger records
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4.5 h-4.5 text-secondary" /> 
                      Tuition payment trackers
                    </li>
                  </ul>
                </div>
              </div>

              {/* Document Hub Card */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant hover:border-primary hover:shadow-lg transition-all group flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-tertiary-fixed text-on-tertiary-fixed rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-on-surface mb-3">Sessional Notes Hub</h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant mb-8">
                    Organize your sessional course lecture handbooks, past questions, GNS course materials, and PDFs by school course codes.
                  </p>
                </div>
                
                <div className="pt-4 border-t border-outline-variant">
                  <ul className="space-y-3 font-semibold text-xs text-on-surface-variant">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4.5 h-4.5 text-secondary" /> 
                      Faculties &amp; course codes folders
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4.5 h-4.5 text-secondary" /> 
                      Past questions repository
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-20 px-6 overflow-hidden">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 space-y-8">
                <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface">Precision-Tailored for Nigerian Higher Education</h2>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-1 bg-primary rounded-full"></div>
                  <div>
                    <h4 className="text-lg font-bold text-on-surface mb-1">Accurate Grading Scales</h4>
                    <p className="text-sm text-on-surface-variant">
                      Whether you are from a state, federal, or private university, calculate CGPAs based on correct course unit weights without rounding discrepancies.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-1 bg-secondary rounded-full"></div>
                  <div>
                    <h4 className="text-lg font-bold text-on-surface mb-1">Financial Budget Transparency</h4>
                    <p className="text-sm text-on-surface-variant">
                      Track sessional bills, compare living parameters, and allocate pocket funds efficiently to minimize academic budget surprises on and off campus.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-1 bg-tertiary-fixed-dim rounded-full"></div>
                  <div>
                    <h4 className="text-lg font-bold text-on-surface mb-1">Centralized Study Resources</h4>
                    <p className="text-sm text-on-surface-variant">
                      Keep critical course guides close by. Build course-based folder directories to retrieve revision files fast during busy exam weeks.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2 grid grid-cols-2 gap-6 relative">
                <div className="space-y-6 pt-12">
                  <div className="aspect-square bg-surface-container-high rounded-2xl flex flex-col items-center justify-center text-center p-6 border border-outline-variant shadow-sm transition-transform hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                      <Activity className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-extrabold text-primary">NUC 5.0</span>
                    <span className="text-xs font-semibold text-on-surface-variant mt-1">GPA Standard Alignment</span>
                  </div>
                  
                  <div className="aspect-square bg-surface-container-lowest rounded-2xl flex flex-col items-center justify-center text-center p-6 border border-outline-variant shadow-sm transition-transform hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                      <Shield className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-extrabold text-secondary">Secure</span>
                    <span className="text-xs font-semibold text-on-surface-variant mt-1">Supabase Client Auth</span>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="aspect-square bg-surface-container-lowest rounded-2xl flex flex-col items-center justify-center text-center p-6 border border-outline-variant shadow-sm transition-transform hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-full bg-tertiary-fixed/20 flex items-center justify-center text-tertiary mb-4">
                      <RefreshCw className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-extrabold text-tertiary">Real-time</span>
                    <span className="text-xs font-semibold text-on-surface-variant mt-1">Postgres Live Syncing</span>
                  </div>
                  
                  <div className="aspect-square bg-primary-container/20 rounded-2xl flex flex-col items-center justify-center text-center p-6 border border-primary-container/30 shadow-sm transition-transform hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-full bg-primary-container/30 flex items-center justify-center text-primary mb-4">
                      <Users className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-extrabold text-primary">Collaborative</span>
                    <span className="text-xs font-semibold text-on-surface-variant mt-1">Department Forums</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nigerian Students Success Stories Section */}
        <section className="py-20 px-6 bg-surface-container-lowest border-t border-outline-variant">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" /> Campus Chronicles
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface">Tested &amp; Trusted by Nigerian Scholars</h2>
              <p className="text-base text-on-surface-variant max-w-2xl mx-auto">
                Discover how students across federal, state, and private universities in Nigeria leverage Up-Grade to elevate their performance, manage finances, and ace sessional goals.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Testimonial Tunde */}
              <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant hover:border-primary/50 transition-all flex flex-col justify-between shadow-sm">
                <p className="text-sm italic text-on-surface-variant leading-relaxed mb-6">
                  "Engineering is extremely tasking. With Up-Grade, I track my continuous assessments and forecast what I need in final papers to maintain my First Class standing. The budget ledger in Naira is a lifesaver for tracking off-campus sessional rent and transport."
                </p>
                <div className="flex items-center gap-4 border-t border-outline-variant pt-4">
                  <img 
                    src={nigerianStudentMale} 
                    alt="Tunde Alabi - UNILAG Student" 
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Tunde Alabi</h4>
                    <p className="text-xs text-outline font-semibold">Electrical Engineering &middot; 400L</p>
                    <span className="inline-block bg-primary/10 text-primary text-[9px] font-black uppercase px-2 py-0.5 rounded mt-1">UNILAG (Lagos)</span>
                  </div>
                </div>
              </div>

              {/* Testimonial Chioma */}
              <div className="bg-surface-container p-6 rounded-2xl border-2 border-primary/40 hover:border-primary transition-all flex flex-col justify-between shadow-md relative lg:-translate-y-2">
                <div className="absolute -top-3 left-6 bg-secondary text-on-secondary text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
                  Top GPA Boost
                </div>
                <p className="text-sm italic text-on-surface leading-relaxed mb-6">
                  "Up-Grade simplified sessional planning for me. Sorting past questions and course PDFs by faculties saved me hours during exams. I pushed my CGPA from 3.65 to 4.25 in just two semesters. This app is compulsory for every serious Nigerian undergraduate!"
                </p>
                <div className="flex items-center gap-4 border-t border-outline-variant pt-4">
                  <img 
                    src={nigerianStudentFemale} 
                    alt="Chioma Adebayo - UI Student" 
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-secondary"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Chioma Adebayo</h4>
                    <p className="text-xs text-outline font-semibold">Microbiology &middot; 300L</p>
                    <span className="inline-block bg-secondary/10 text-secondary text-[9px] font-black uppercase px-2 py-0.5 rounded mt-1">University of Ibadan (UI)</span>
                  </div>
                </div>
              </div>

              {/* Testimonial Group */}
              <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant hover:border-primary/50 transition-all flex flex-col justify-between shadow-sm">
                <p className="text-sm italic text-on-surface-variant leading-relaxed mb-6">
                  "My group members and I share course notes easily inside organized folders. Instead of scattered WhatsApp links, everything is consolidated on Up-Grade. We can budget jointly for handouts, group project materials, and revision calendars. Absolute game changer."
                </p>
                <div className="flex items-center gap-4 border-t border-outline-variant pt-4">
                  <img 
                    src={nigerianStudentsGroup} 
                    alt="Study Group Collaboration" 
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-tertiary"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Computer Sci Study Group</h4>
                    <p className="text-xs text-outline font-semibold">Collaborative Learning &middot; 200L</p>
                    <span className="inline-block bg-tertiary-fixed text-on-tertiary-fixed text-[9px] font-black uppercase px-2 py-0.5 rounded mt-1">ABU Zaria &middot; UNN</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic GPA Scale and Grade Point Benchmark section */}
        <section className="py-20 px-6 bg-surface-container-low border-t border-outline-variant">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" /> NUC Grade Guidelines
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface leading-tight">Mastering Your Cumulative Grade Point Average</h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Understanding how course credit units translate into degrees is essential. Up-Grade aligns perfectly with the standard 5-point scale set by the National Universities Commission (NUC).
                </p>
                
                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs mt-1">A</span>
                    <div>
                      <h4 className="font-bold text-on-surface text-sm">70% and Above (5.0 Grade Points)</h4>
                      <p className="text-xs text-on-surface-variant">Standard first-class threshold. Every 5 credits course yields 25 total quality points.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs mt-1">B</span>
                    <div>
                      <h4 className="font-bold text-on-surface text-sm">60% to 69% (4.0 Grade Points)</h4>
                      <p className="text-xs text-on-surface-variant">Second-class upper division level. Crucial benchmark for competitive master's fellowships.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500/10 text-pink-600 flex items-center justify-center font-bold text-xs mt-1">C</span>
                    <div>
                      <h4 className="font-bold text-on-surface text-sm">50% to 59% (3.0 Grade Points)</h4>
                      <p className="text-xs text-on-surface-variant">Classed as second-class lower division, forming a robust foundation for general employment.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant shadow-lg space-y-6">
                <h3 className="text-xl font-extrabold text-on-surface border-b border-outline-variant pb-4">Up-Grade interactive CGPA standard bands</h3>
                
                <div className="space-y-4">
                  {/* Category 1 */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-bold mb-1">
                      <span className="text-on-surface">First Class Honors (CGPA: 4.50 - 5.00)</span>
                      <span className="text-primary font-mono font-black">Top 4%</span>
                    </div>
                    <div className="w-full bg-outline-variant/30 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>

                  {/* Category 2 */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-bold mb-1">
                      <span className="text-on-surface">Second Class Upper Division (CGPA: 3.50 - 4.49)</span>
                      <span className="text-secondary font-mono font-black">Top 25%</span>
                    </div>
                    <div className="w-full bg-outline-variant/30 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-secondary h-full rounded-full" style={{ width: '78%' }}></div>
                    </div>
                  </div>

                  {/* Category 3 */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-bold mb-1">
                      <span className="text-on-surface">Second Class Lower Division (CGPA: 2.40 - 3.49)</span>
                      <span className="text-pink-600 font-mono font-black">Top 60%</span>
                    </div>
                    <div className="w-full bg-outline-variant/30 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-pink-500 h-full rounded-full" style={{ width: '55%' }}></div>
                    </div>
                  </div>

                  {/* Category 4 */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-bold mb-1">
                      <span className="text-on-surface">Third Class Honors (CGPA: 1.50 - 2.39)</span>
                      <span className="text-yellow-600 font-mono font-black">Pass</span>
                    </div>
                    <div className="w-full bg-outline-variant/30 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-yellow-500 h-full rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-primary-fixed text-on-primary-fixed-variant rounded-xl border border-outline-variant flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center font-bold text-primary">NUC</div>
                  <p className="text-xs font-semibold leading-relaxed">
                    Up-Grade uses the standardized <strong>Double-Semester GPA Accumulation algorithm</strong> to prevent rounding errors during end-of-session calculations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Resources Section */}
        <section id="resources" className="bg-surface-container-low py-20 px-6 border-y border-outline-variant">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" /> Study Essentials
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface">Nigerian Student Hub &amp; Live Portals</h2>
              <p className="text-sm text-on-surface-variant max-w-2xl mx-auto">
                Quick, active shortcuts to authentic resources, grading platforms, national commissions, and scholarship portals built for your academic progression.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Grading scheme */}
              <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant hover:border-primary/50 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-md">National Standards</span>
                  <h4 className="text-base font-extrabold text-on-surface mt-3 mb-2">NFQ &amp; NUC Grading Regulations</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Access the official National Universities Commission framework detailing how CGPA scales are applied to sessional degrees across Nigeria.
                  </p>
                </div>
                <a 
                  href="https://www.nuc.edu.ng/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="pt-4 flex items-center justify-between text-xs font-bold text-primary hover:text-primary-hover group cursor-pointer mt-4"
                >
                  <span>Visit NUC Website</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Scholarship checklist */}
              <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant hover:border-primary/50 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-secondary bg-secondary/10 px-2 py-0.5 rounded-md">Funding &amp; Grants</span>
                  <h4 className="text-base font-extrabold text-on-surface mt-3 mb-2">MTN Scholar &amp; BEA Finder</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Save active dates and requirements for the prestigious MTN Foundation Undergraduate scholarships, BEA bilateral awards, and Shell grants.
                  </p>
                </div>
                <a 
                  href="https://www.mtn.ng/scholarships/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="pt-4 flex items-center justify-between text-xs font-bold text-secondary hover:text-secondary-hover group cursor-pointer mt-4"
                >
                  <span>MTN Scholarship Hub</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Campus Budget template */}
              <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant hover:border-primary/50 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-tertiary bg-tertiary/10 px-1.5 py-0.5 rounded-md">Finance Context</span>
                  <h4 className="text-base font-extrabold text-on-surface mt-3 mb-2">Nigerian Living Cost Indexes</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Compare student meal costs, local transportation feeds, sessional handouts, hostel utilities, and off-campus rents realistically in major areas.
                  </p>
                </div>
                <a 
                  href="https://www.numbeo.com/cost-of-living/country/Nigeria" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="pt-4 flex items-center justify-between text-xs font-bold text-tertiary hover:text-tertiary-hover group cursor-pointer mt-4"
                >
                  <span>Explore Living Costs</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Exam Prep */}
              <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant hover:border-primary/50 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-md">JAMB Admissions</span>
                  <h4 className="text-base font-extrabold text-on-surface mt-3 mb-2">JAMB Official CAPS Portal</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Ensure your admission matriculation documents, sessional credentials and database checks are certified on the supreme national board.
                  </p>
                </div>
                <a 
                  href="https://www.jamb.gov.ng/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="pt-4 flex items-center justify-between text-xs font-bold text-primary hover:text-primary-hover group cursor-pointer mt-4"
                >
                  <span>JAMB CAPS Link</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 px-6 bg-background">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold uppercase tracking-wider">
                <Coins className="w-3.5 h-3.5" /> Cost Efficiency
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface">Designed For Every Student's Budget</h2>
              <p className="text-base text-on-surface-variant max-w-2xl mx-auto">
                No subscription shocks. Choose a flexible, semester-based plan designed specifically for the unique environment of Nigerian tertiary education.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1024px] mx-auto mb-12">
              {/* Free Tier */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-outline">Basic Study Tier</h4>
                  <h3 className="text-2xl font-black text-on-surface mt-2">Free</h3>
                  <p className="text-xs text-on-surface-variant mt-1">₦0 / Semester</p>
                  
                  <p className="text-xs text-on-surface-variant mt-4 leading-relaxed">
                    Essential tools for individual grade monitoring and academic tracking on standard scales.
                  </p>

                  <ul className="mt-8 space-y-3 text-xs font-medium text-on-surface-variant">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Academic GPA &amp; CGPA calculator
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Up to 6 active courses
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Basic spend logging (up to 10 logs)
                    </li>
                    <li className="flex items-center gap-2.5 opacity-40">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> WhatsApp study reminders
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={() => onNavigate('register')}
                  className="w-full py-3 bg-surface border border-outline-variant text-primary rounded-xl text-xs font-extrabold mt-8 hover:bg-surface-container transition-colors cursor-pointer text-center"
                >
                  Get Started Free
                </button>
              </div>

              {/* Standard Tier */}
              <div className="bg-surface-container p-8 rounded-2xl border-2 border-primary shadow-lg hover:shadow-xl transition-all flex flex-col justify-between relative md:scale-105 z-10">
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-primary text-on-primary text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md z-20">
                  Most Popular
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Scholar Pro
                  </h4>
                  <h3 className="text-2xl font-black text-on-surface mt-2">₦5,000</h3>
                  <p className="text-xs text-primary font-bold mt-1">₦5,000 / Semester</p>
                  
                  <p className="text-xs text-on-surface-variant mt-4 leading-relaxed">
                    Full academic control, custom budgeting ledger, and robust course file storage backup.
                  </p>

                  <ul className="mt-8 space-y-3 text-xs font-medium text-on-surface">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Unlimited semesters &amp; CGPA forecast
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Full Nigerian University pre-sets
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Unlimited spending &amp; income ledger
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Course folders Up to 1GB storage
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Comprehensive study calendar planner
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={() => onNavigate('register')}
                  className="w-full py-3 bg-primary text-on-primary rounded-xl text-xs font-extrabold mt-8 hover:bg-primary-hover transition-all cursor-pointer text-center"
                >
                  Go Scholar Pro
                </button>
              </div>

              {/* Premium Tier */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-outline">Excellence Suite</h4>
                  <h3 className="text-2xl font-black text-on-surface mt-2">₦15,000</h3>
                  <p className="text-xs text-on-surface-variant mt-1">₦15,000 / Semester</p>
                  
                  <p className="text-xs text-on-surface-variant mt-4 leading-relaxed">
                    High volume cloud drives, premium templates, and real-time WhatsApp study group notifications.
                  </p>

                  <ul className="mt-8 space-y-3 text-xs font-medium text-on-surface-variant">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Everything in Scholar Pro plan
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Course folders Up to 10GB storage
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Multi-device real-time sync
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Automatic exam prep alerts (SMS/WhatsApp)
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Priority 24/7 technical help desks
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={() => onNavigate('register')}
                  className="w-full py-3 bg-surface border border-outline-variant text-primary rounded-xl text-xs font-extrabold mt-8 hover:bg-surface-container transition-colors cursor-pointer text-center"
                >
                  Claim Excellence Suite
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Final Call To Action */}
        <section className="py-20 px-6 bg-primary text-on-primary text-left relative overflow-hidden">
          {/* Subtle Ambient Decorative Glowing Accents */}
          <div className="absolute -left-16 -top-16 w-72 h-72 bg-white/5 rounded-full filter blur-3xl pointer-events-none"></div>
          <div className="absolute -right-16 -bottom-16 w-72 h-72 bg-white/5 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="max-w-[1280px] mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center font-sans">
              
              {/* Text / CTA Column */}
              <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-[10px] uppercase font-black tracking-widest leading-none select-none mx-auto lg:mx-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                  Live Platform Demo Loop
                </div>
                
                <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
                  Ready to Master Your Academic Life?
                </h2>
                
                <p className="text-base leading-relaxed text-on-primary opacity-90 max-w-xl mx-auto lg:mx-0">
                  Join thousands of Nigerian students who use Up-Grade to streamline their grades, calculate optimal targets, transcode voice notes, and manage off-campus flatmates or pocket allowances.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <button 
                    onClick={() => onNavigate('register')}
                    className="w-full sm:w-auto px-8 py-4 bg-white text-primary rounded-xl font-black shadow-lg hover:bg-surface-container transition-all active:scale-98 cursor-pointer"
                  >
                    Register for Free
                  </button>
                  <button 
                    onClick={() => onNavigate('login')}
                    className="w-full sm:w-auto px-8 py-4 border border-white text-white rounded-xl font-bold hover:bg-white/10 transition-all active:scale-98 cursor-pointer"
                  >
                    Login to Account
                  </button>
                </div>
              </div>

              {/* Laptop Demonstration Column */}
              <div className="lg:col-span-6 flex justify-center items-center w-full">
                <LaptopVideoShowcase />
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Footer Details */}
      <footer className="bg-surface-container py-10 px-6 border-t border-outline-variant">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <img 
              src="/UP-GRADE LOGO.png" 
              alt="Up-Grade Logo" 
              referrerPolicy="no-referrer"
              className="h-6 w-auto object-contain"
            />
            <p className="text-xs text-on-surface-variant mt-2">© {new Date().getFullYear()} Up-Grade Management. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="font-semibold text-xs text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="font-semibold text-xs text-on-surface-variant hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="font-semibold text-xs text-on-surface-variant hover:text-primary transition-colors">Security</a>
            <a href="#" className="font-semibold text-xs text-on-surface-variant hover:text-primary transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>

      {/* Floating Install App Prompt Banner */}
      <AnimatePresence>
        {!isInstalled && showFloatingBanner && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-96 bg-surface border border-outline-variant p-5 rounded-2xl shadow-2xl z-50 flex items-start gap-4 select-none"
          >
            <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
              <Smartphone className="w-6 h-6" />
            </div>
            
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-primary uppercase tracking-[0.1em] font-mono">Mobile App</span>
                <button 
                  onClick={() => setShowFloatingBanner(false)}
                  className="p-1 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h4 className="text-sm font-extrabold text-on-surface tracking-tight leading-none">
                Install Up-Grade App
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Save sessional materials and calculate your dynamic GPA/CGPA on the go. Faster access right from your phone's home screen.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <button 
                  onClick={handleInstallClick}
                  className="px-4 py-2 bg-primary text-on-primary text-xs font-bold rounded-lg hover:bg-primary-hover active:scale-95 transition-all cursor-pointer whitespace-nowrap shadow-sm"
                >
                  {deferredPrompt ? 'Install Application' : 'Install Guide'}
                </button>
                <button 
                  onClick={() => setShowFloatingBanner(false)}
                  className="px-3 py-2 text-on-surface-variant hover:text-on-surface text-xs font-semibold cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PWA Custom Visual Instructions Modal */}
      <AnimatePresence>
        {showPwaModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowPwaModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg bg-surface border border-outline-variant rounded-2xl shadow-2xl z-10 overflow-hidden"
            >
              <div className="p-6 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
                <div className="flex items-center gap-2 text-primary">
                  <Smartphone className="w-5 h-5" />
                  <span className="font-extrabold text-sm tracking-tight text-on-surface">Install Up-Grade Web App</span>
                </div>
                <button 
                  onClick={() => setShowPwaModal(false)}
                  className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Up-Grade functions as a high-performance progressive web application, saving bandwidth and launching instantly like a native app. Choose your device below for easy installation:
                </p>
                
                {/* Visual Devices Tab Selectors */}
                <div className="grid grid-cols-3 gap-2 bg-surface-container-low p-1 rounded-xl">
                  {(['ios', 'android', 'other'] as const).map((platform) => {
                    const label = platform === 'ios' ? 'Apple iOS' : platform === 'android' ? 'Android' : 'Desktop';
                    return (
                      <button
                        key={platform}
                        onClick={() => setPwaPlatform(platform)}
                        className={`py-2 px-1 text-center font-bold text-xs rounded-lg transition-all cursor-pointer ${
                          pwaPlatform === platform
                            ? 'bg-primary text-on-primary shadow-sm'
                            : 'text-on-surface-variant hover:text-on-surface hover:bg-surface'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab content inside custom guidelines */}
                <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant min-h-[160px] flex flex-col justify-between">
                  {pwaPlatform === 'ios' && (
                    <div className="space-y-3.5">
                      <h5 className="text-xs font-bold text-primary flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                        iOS Safari Installation Guide
                      </h5>
                      <ol className="text-xs text-on-surface-variant space-y-2.5 list-decimal pl-4 leading-relaxed">
                        <li>
                          Open our platform link in the native <strong className="text-on-surface">Safari browser</strong> on your Apple device.
                        </li>
                        <li>
                          Tap the <strong className="text-on-surface flex inline-flex items-center gap-1 bg-surface-container px-2 py-0.5 rounded border border-outline-variant mx-1 shrink-0"><Share className="w-3 h-3 inline" /> Share</strong> button at the bottom navigation bar of safari.
                        </li>
                        <li>
                          Scroll down the menu list and select the <strong className="text-on-surface">"Add to Home Screen"</strong> option.
                        </li>
                        <li>
                          Confirm the workspace title and click <strong className="text-primary font-bold">Add</strong> at the top right to pin to your home screen!
                        </li>
                      </ol>
                    </div>
                  )}

                  {pwaPlatform === 'android' && (
                    <div className="space-y-3.5">
                      <h5 className="text-xs font-bold text-primary flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                        Android &amp; Google Chrome Guide
                      </h5>
                      <ol className="text-xs text-on-surface-variant space-y-2.5 list-decimal pl-4 leading-relaxed">
                        <li>
                          Locate the <strong className="text-on-surface">three dots</strong> menu at the top-right corner of Google Chrome.
                        </li>
                        <li>
                          Tap <strong className="text-on-surface">"Install App"</strong> or <strong className="text-on-surface">"Add to Home screen"</strong> from the options.
                        </li>
                        <li>
                          Follow the system popups to consent and place the application icon on your system launcher.
                        </li>
                      </ol>
                      {deferredPrompt && (
                        <div className="pt-2">
                          <button
                            onClick={async () => {
                              setShowPwaModal(false);
                              await handleInstallClick();
                            }}
                            className="w-full py-2.5 bg-primary text-on-primary text-xs font-bold rounded-lg hover:bg-primary-hover transition-colors flex items-center justify-center gap-2"
                          >
                            <Download className="w-4 h-4" /> Trigger Immediate Installation
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {pwaPlatform === 'other' && (
                    <div className="space-y-3.5">
                      <h5 className="text-xs font-bold text-primary flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                        Desktop Browser (Chrome / Edge / Firefox)
                      </h5>
                      <ol className="text-xs text-on-surface-variant space-y-2.5 list-decimal pl-4 leading-relaxed">
                        <li>
                          Look at your URL bar on Chrome or Edge — click the <strong className="text-on-surface flex inline-flex items-center gap-1 bg-surface-container px-2 py-0.5 rounded border border-outline-variant mx-1 shrink-0"><Download className="w-3 h-3 inline" /> Install icon</strong> on the right hand side.
                        </li>
                        <li>
                          Or, tap the browser's settings menu (three dots icon) and click <strong className="text-on-surface">"Install Up-Grade..."</strong>.
                        </li>
                        <li>
                          Confirm the popup dialog to generate a standalone web execution window.
                        </li>
                      </ol>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="p-4 bg-surface-container-low border-t border-outline-variant flex justify-end gap-2.5">
                <button
                  onClick={() => setShowPwaModal(false)}
                  className="px-5 py-2 bg-primary text-on-primary text-xs font-bold rounded-lg hover:bg-primary-hover active:scale-95 transition-all cursor-pointer"
                >
                  Done, Thanks
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
