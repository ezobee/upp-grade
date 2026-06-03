/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShieldCheck, UserPlus, Camera, Lock, Eye, EyeOff, GraduationCap } from 'lucide-react';
import { nigerianUniversities } from '../data/nigerianUniversities';

interface RegisterViewProps {
  onNavigate: (view: any) => void;
  onRegisterSuccess: (profile: any) => Promise<void> | void;
}

export default function RegisterView({ onNavigate, onRegisterSuccess }: RegisterViewProps) {
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [matricNumber, setMatricNumber] = useState('');
  const [school, setSchool] = useState('');
  const [faculty, setFaculty] = useState('');
  const [department, setDepartment] = useState('');
  const [level, setLevel] = useState('100');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Custom user input fallbacks for non-preset Nigerian settings
  const [customSchoolName, setCustomSchoolName] = useState('');
  const [customFacultyName, setCustomFacultyName] = useState('');
  const [customDeptName, setCustomDeptName] = useState('');

  const [avatar, setAvatar] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Selected university helper
  const selectedUni = nigerianUniversities.find(u => u.id === school);

  // Reset dependent fields on School change
  useEffect(() => {
    if (school !== 'custom') {
      setFaculty('');
      setDepartment('');
    } else {
      setFaculty('custom');
      setDepartment('custom');
    }
  }, [school]);

  // Reset department on Faculty change
  useEffect(() => {
    if (faculty !== 'custom') {
      setDepartment('');
    } else {
      setDepartment('custom');
    }
  }, [faculty]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setAvatar(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    const finalSchool = school === 'custom' ? customSchoolName : (selectedUni ? selectedUni.name : 'University of Lagos (UNILAG)');
    const finalFaculty = faculty === 'custom' ? customFacultyName : faculty;
    const finalDept = department === 'custom' ? customDeptName : department;

    const profileData = {
      fullname,
      email: email.trim().toLowerCase(),
      phone,
      matricNumber,
      school: finalSchool,
      faculty: finalFaculty,
      department: finalDept,
      level: `${level} Level`,
      avatarUrl: avatar,
      password,
    };

    try {
      if (typeof onRegisterSuccess === 'function') {
        await onRegisterSuccess(profileData);
      }
      setIsLoading(false);
      onNavigate('dashboard');
    } catch (err: any) {
      console.error(err);
      setIsLoading(false);
      setErrorMessage(err.message || 'An error occurred while saving your profile to the database. Please verify your connection or database setup.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-surface font-sans">
      
      {/* Top Banner back pointer */}
      <div className="p-6">
        <button 
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 hover:opacity-90 cursor-pointer group select-none"
        >
          <img 
            src="/UP-GRADE LOGO.png" 
            alt="Up-Grade Logo" 
            referrerPolicy="no-referrer"
            className="h-8 w-auto object-contain"
          />
        </button>
      </div>

      <main className="flex-grow flex items-center justify-center py-10 px-6">
        <div className="max-w-[1000px] w-full grid grid-cols-1 lg:grid-cols-12 bg-surface-container-lowest border border-outline-variant shadow-sm rounded-2xl overflow-hidden animate-fade-in">
          
          {/* Left Decorative Column */}
          <section className="lg:col-span-5 bg-primary p-8 flex flex-col justify-between relative overflow-hidden text-on-primary">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,#ffffff_1px,transparent_1px)] bg-[length:24px_24px]"></div>
            </div>
            
            <div className="relative z-10 space-y-1">
              <div className="w-[45%] bg-white/95 p-2 rounded-xl flex items-center justify-center shadow-sm select-none animate-fade-in">
                <img 
                  src="/UP-GRADE LOGO.png" 
                  alt="Up-Grade Logo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
              <p className="text-xs text-on-primary-container opacity-90 mt-2">Personalized Academic Hub</p>
            </div>
            
            <div className="relative z-10 my-12 space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-8 h-8 text-secondary-container" />
                  <p className="text-xl font-bold">Join Your Institution</p>
                </div>
                <p className="text-sm text-on-primary-container leading-relaxed opacity-90">
                  Complete your registration to access personalized course materials, track your grades, and manage your academic financials in one secure portal.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full border-2 border-on-primary-container flex items-center justify-center text-on-primary text-xs font-bold bg-primary-container">1</div>
                  <span className="text-xs font-bold tracking-wider uppercase text-on-primary">Personal Details</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full border-2 border-on-primary-container flex items-center justify-center text-on-primary text-xs font-bold">2</div>
                  <span className="text-xs font-bold tracking-wider uppercase opacity-90 text-on-primary">Academic Records</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full border-2 border-on-primary-container flex items-center justify-center text-on-primary text-xs font-bold">3</div>
                  <span className="text-xs font-bold tracking-wider uppercase opacity-90 text-on-primary">Security Setup</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 border-t border-on-primary-fixed-variant">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-on-primary opacity-80" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path>
                </svg>
                <p className="text-xs text-on-primary opacity-80 font-medium">Your data is securely stored and encrypted.</p>
              </div>
            </div>
          </section>

          {/* Right Input Column */}
          <section className="lg:col-span-7 p-8 lg:p-12 bg-surface-container-lowest">
            <form className="space-y-6" onSubmit={handleRegister}>
              {errorMessage && (
                <div className="p-3.5 text-xs font-semibold text-error bg-error/10 border border-error/20 rounded-lg animate-fade-in text-red-600">
                  {errorMessage}
                </div>
              )}
              
              {/* Profile Image Upload */}
              <div className="flex flex-col items-center">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full bg-surface-container flex items-center justify-center border-2 border-dashed border-outline-variant overflow-hidden" id="image-preview">
                    {avatar ? (
                      <img 
                        src={avatar} 
                        alt="Profile avatar preview" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <UserPlus className="text-outline w-10 h-10" />
                    )}
                  </div>
                  <input 
                    accept="image/*" 
                    className="hidden" 
                    id="profile-upload" 
                    type="file" 
                    onChange={handleAvatarChange}
                  />
                  <label 
                    className="absolute bottom-0 right-0 bg-primary text-on-primary w-8 h-8 rounded-full flex items-center justify-center cursor-pointer shadow-md hover:bg-primary-hover transition-colors select-none" 
                    htmlFor="profile-upload"
                  >
                    <Camera className="w-4 h-4" />
                  </label>
                </div>
                <p className="text-xs font-semibold text-outline mt-3">Upload Profile Image</p>
              </div>

              {/* Fullname and Email inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">Fullname</label>
                  <input 
                    className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium" 
                    placeholder="Johnathan Doe" 
                    required 
                    type="text"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">Email Address</label>
                  <input 
                    className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium" 
                    placeholder="j.doe@university.edu" 
                    required 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Phone and Matric inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">Phone Number (Nigeria)</label>
                  <input 
                    className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium" 
                    placeholder="+234 (803) 000-0000" 
                    required 
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">Matriculation Number</label>
                  <input 
                    className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium" 
                    placeholder="MAT/2024/089" 
                    required 
                    type="text"
                    value={matricNumber}
                    onChange={(e) => setMatricNumber(e.target.value)}
                  />
                </div>
              </div>

              {/* School select Dropdown */}
              <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">School / University (Nigeria)</label>
                  <select 
                    id="school-select" 
                    required
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium text-on-surface bg-transparent"
                  >
                    <option value="" disabled>Select your University</option>
                    {nigerianUniversities.map((uni) => (
                      <option key={uni.id} value={uni.id}>
                        {uni.name} — {uni.type} ({uni.location})
                      </option>
                    ))}
                    <option value="custom">✨ -- OTHER / INSTITUTION NOT LISTED --</option>
                  </select>
                </div>

                {/* Custom School Input */}
                {school === 'custom' && (
                  <div className="flex flex-col gap-1.5 p-4 bg-primary/5 rounded-2xl border border-primary/25 animate-fade-in">
                    <label className="text-xs font-bold text-primary uppercase tracking-wider">Type Your University / Institution Name</label>
                    <input 
                      type="text"
                      className="w-full h-12 px-4 bg-surface border border-primary/40 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-semibold text-on-surface"
                      placeholder="e.g. Obafemi Awolowo University (OAU) or Enugu State Uni..."
                      required
                      value={customSchoolName}
                      onChange={(e) => setCustomSchoolName(e.target.value)}
                    />
                  </div>
                )}

                {/* Dependent Dropdowns for Faculty and Department */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Faculty selection/input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-on-surface-variant">Faculty</label>
                    {school !== 'custom' ? (
                      <select 
                        id="faculty-select" 
                        required
                        disabled={!school}
                        value={faculty}
                        onChange={(e) => setFaculty(e.target.value)}
                        className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium text-on-surface disabled:opacity-50 disabled:bg-surface-container bg-transparent"
                      >
                        <option value="" disabled>Select faculty</option>
                        {school && selectedUni && Object.keys(selectedUni.faculties).map((fac) => (
                          <option key={fac} value={fac}>{fac}</option>
                        ))}
                        {school && <option value="custom">✨ -- OTHER / FACULTY NOT LISTED --</option>}
                      </select>
                    ) : (
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Faculty of Social Sciences" 
                        value={customFacultyName}
                        onChange={(e) => setCustomFacultyName(e.target.value)}
                        className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium text-on-surface"
                      />
                    )}
                    
                    {/* Inline custom faculty text input if selected from dropdown */}
                    {school !== 'custom' && faculty === 'custom' && (
                      <input 
                        type="text" 
                        required
                        placeholder="Type custom faculty name..." 
                        value={customFacultyName}
                        onChange={(e) => setCustomFacultyName(e.target.value)}
                        className="w-full h-10 mt-1.5 px-4 bg-surface border border-primary/20 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-xs font-medium text-on-surface"
                      />
                    )}
                  </div>

                  {/* Department selection/input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-on-surface-variant">Department</label>
                    {school !== 'custom' && faculty !== 'custom' ? (
                      <select 
                        id="dept-select" 
                        required
                        disabled={!faculty}
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium text-on-surface disabled:opacity-50 disabled:bg-surface-container bg-transparent"
                      >
                        <option value="" disabled>Select department</option>
                        {school && faculty && selectedUni?.faculties[faculty]?.map((dept) => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                        {faculty && <option value="custom">✨ -- OTHER / DEPARTMENT NOT LISTED --</option>}
                      </select>
                    ) : (
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Dept of Economics" 
                        value={customDeptName}
                        onChange={(e) => setCustomDeptName(e.target.value)}
                        className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium text-on-surface"
                      />
                    )}
                    
                    {/* Inline custom department text input if selected from dropdown */}
                    {school !== 'custom' && faculty !== 'custom' && department === 'custom' && (
                      <input 
                        type="text" 
                        required
                        placeholder="Type custom department name..." 
                        value={customDeptName}
                        onChange={(e) => setCustomDeptName(e.target.value)}
                        className="w-full h-10 mt-1.5 px-4 bg-surface border border-primary/20 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-xs font-medium text-on-surface"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Current Level and Password */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">Current Level</label>
                  <select 
                    required
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium text-on-surface"
                  >
                    <option value="100">100 Level</option>
                    <option value="200">200 Level</option>
                    <option value="300">300 Level</option>
                    <option value="400">400 Level</option>
                    <option value="500">500 Level</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">Password</label>
                  <div className="relative">
                    <input 
                      id="password" 
                      placeholder="••••••••" 
                      required 
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-12 px-4 pr-12 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium" 
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3.5 text-outline hover:text-primary cursor-pointer select-none"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  id="submit-register-btn"
                  type="submit" 
                  disabled={isLoading}
                  className="w-full h-14 bg-primary text-on-primary font-bold text-lg rounded-xl hover:shadow-md hover:bg-primary-hover active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-on-primary" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Creating Profile...</span>
                    </div>
                  ) : (
                    <>
                      <span>Create Account</span>
                      <svg className="w-5 h-5 font-bold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col gap-3.5 pt-2">
                <p className="text-center text-sm font-medium text-outline">
                  Already have an account?{' '}
                  <button 
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="text-primary font-bold hover:underline cursor-pointer"
                  >
                    Log in
                  </button>
                </p>
                            </div>
            </form>
          </section>
        </div>
      </main>

      {/* Register Page Footer */}
      <footer className="w-full py-4 border-t border-outline-variant bg-surface-container-lowest select-none">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-outline gap-2 text-xs font-semibold">
          <p>© {new Date().getFullYear()} Up-Grade Management. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-primary transition-colors" href="#">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
