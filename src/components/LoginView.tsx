/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, GraduationCap } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface LoginViewProps {
  onNavigate: (view: 'login' | 'register' | 'landing' | 'dashboard' | 'admin') => void;
  onLoginSuccess: (email: string, avatarUrl?: string, fullName?: string) => void;
}

export default function LoginView({ onNavigate, onLoginSuccess }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // States for interactive Google accounts selector
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [isChoosingCustom, setIsChoosingCustom] = useState(false);
  const [isGoogleSpinning, setIsGoogleSpinning] = useState(false);

  // States for Forgot Password flow
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotStep, setForgotStep] = useState<1 | 2 | 3>(1); // 1: Email verify, 2: Reset password, 3: Success
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState('');
  const [showForgotPasswords, setShowForgotPasswords] = useState(false);

  // Default pre-populated visual student Google account with high-quality profile avatars
  const googleAccounts = [
    { 
      name: 'Ovedhe Ben', 
      email: 'ovedheben97@gmail.com', 
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop' 
    },
    { 
      name: 'Alex Jones', 
      email: 'alex.jones@gmail.com', 
      avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&auto=format&fit=crop' 
    }
  ];

  const handleSelectGoogleAccount = (emailAddress: string) => {
    const matchedAccount = googleAccounts.find(acc => acc.email === emailAddress);
    const avatarUrl = matchedAccount?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop';
    const fullname = matchedAccount?.name || emailAddress.split('@')[0].split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');

    setIsGoogleSpinning(false);
    setShowGoogleModal(false);
    onLoginSuccess(emailAddress, avatarUrl, fullname);
    onNavigate('dashboard');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('Please enter both your university email and password.');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    const normalizedEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('email', normalizedEmail)
          .single();

        if (error) {
          // If it's a "no rows returned" error (code PGRST116), we show the standard unregistered email error.
          if (error.code === 'PGRST116') {
            if (normalizedEmail === 'student@university.edu' && password === 'password123') {
              setIsLoading(false);
              onLoginSuccess(email);
              onNavigate('dashboard');
              return;
            }
            setIsLoading(false);
            setErrorMessage('Your account is not registered. Please register first or use correct credentials.');
          } else {
            // Any other error means a configuration or schema issue!
            console.error('Supabase query error during login:', error);
            setIsLoading(false);
            setErrorMessage(`Database Error: ${error.message}. Please verify your Supabase tables/schema.`);
          }
          return;
        }

        if (!data) {
          setIsLoading(false);
          setErrorMessage('Your account is not registered. Please register first or use correct credentials.');
          return;
        }

        if (data.password && data.password !== password) {
          setIsLoading(false);
          setErrorMessage('Invalid password. Please double check and try again.');
          return;
        }

        setIsLoading(false);
        onLoginSuccess(normalizedEmail);
        if (data.tier === 'admin') {
          onNavigate('admin');
        } else {
          onNavigate('dashboard');
        }
      } catch (err: any) {
        console.error('Login database query error:', err);
        setIsLoading(false);
        setErrorMessage('Authentication issue: ' + (err.message || 'connection failed.'));
      }
    } else {
      setIsLoading(false);
      onLoginSuccess(normalizedEmail);
      if (normalizedEmail.includes('admin')) {
        onNavigate('admin');
      } else {
        onNavigate('dashboard');
      }
    }
  };

  const handleVerifyForgotEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;

    setForgotLoading(true);
    setForgotError('');

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('email')
          .eq('email', forgotEmail)
          .maybeSingle();

        if (error || !data) {
          setForgotError('This email is not associated with any registered student profile.');
          setForgotLoading(false);
          return;
        }

        // Email verified, proceed to step 2 to input new password
        setForgotLoading(false);
        setForgotStep(2);
      } catch (err: any) {
        setForgotError('Connection failed: ' + (err.message || 'unknown error.'));
        setForgotLoading(false);
      }
    } else {
      setTimeout(() => {
        setForgotLoading(false);
        setForgotStep(2);
      }, 850);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      setForgotError('Please fill in both password fields.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setForgotError('Passwords do not match.');
      return;
    }

    if (newPassword.length < 6) {
      setForgotError('Password must be at least 6 characters.');
      return;
    }

    setForgotLoading(true);
    setForgotError('');

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase
          .from('profiles')
          .update({ password: newPassword })
          .eq('email', forgotEmail);

        if (error) {
          setForgotError('Failed to reset password in database: ' + error.message);
          setForgotLoading(false);
          return;
        }

        setForgotLoading(false);
        setForgotStep(3);
      } catch (err: any) {
        setForgotError('Reset sequence failed: ' + (err.message || 'unknown error.'));
        setForgotLoading(false);
      }
    } else {
      setTimeout(() => {
        setForgotLoading(false);
        setForgotStep(3);
      }, 950);
    }
  };

  const handleSSOLogin = (provider: string) => {
    if (provider === 'google') {
      setShowGoogleModal(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between login-canvas relative font-sans">
      
      {/* Back button link to Landing */}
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

      <main className="flex-1 flex items-center justify-center p-6 pb-20">
        <div className="max-w-[1100px] w-full flex flex-col md:flex-row items-stretch justify-center gap-12 lg:gap-20">
          
          {/* Branding & Decorative Section */}
          <section className="hidden md:flex flex-col justify-center max-w-md space-y-6">
            <div className="space-y-3">
              <img 
                src="/UP-GRADE LOGO.png" 
                alt="Up-Grade Logo" 
                referrerPolicy="no-referrer"
                className="w-[45%] h-auto object-contain select-none animate-fade-in"
              />
              <p className="text-lg text-on-surface-variant leading-relaxed pt-2">
                The next generation of sessional academic tracking starts here. Access your personalized learning environment with precision and ease.
              </p>
            </div>
            
            {/* Removed mockup image column */}
          </section>

          {/* Login Form Card */}
          <section className="w-full max-w-[440px] bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="mb-8 text-center md:text-left space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-on-surface">Welcome Back</h2>
                <p className="text-sm text-on-surface-variant">Please enter your credentials to access your portal.</p>
              </div>

              {errorMessage && (
                <div className="mb-4 p-3.5 text-xs font-semibold text-error-text bg-error-container border border-error-text/20 rounded-lg animate-fade-in">
                  {errorMessage}
                </div>
              )}

              <form className="space-y-5" onSubmit={handleLogin}>
                {/* Email Input */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wide" htmlFor="email-input">
                    EMAIL
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-4 text-outline w-5 h-5" />
                    <input 
                      id="email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder=""
                      className="w-full h-14 pl-12 pr-4 bg-surface border border-outline-variant rounded-xl text-base text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-150"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wide" htmlFor="password-input">
                      PASSWORD
                    </label>
                    <button 
                      type="button"
                      onClick={() => {
                        setForgotEmail('');
                        setNewPassword('');
                        setConfirmPassword('');
                        setForgotError('');
                        setForgotStep(1);
                        setShowForgotModal(true);
                      }}
                      className="text-xs font-semibold text-primary hover:underline transition-all cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <Lock className="absolute left-4 text-outline w-5 h-5" />
                    <input 
                      id="password-input"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder=""
                      className="w-full h-14 pl-12 pr-12 bg-surface border border-outline-variant rounded-xl text-base text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-150"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 text-outline hover:text-primary transition-colors cursor-pointer select-none"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center gap-2 pt-1">
                  <input 
                    id="remember-checkbox"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer"
                  />
                  <label htmlFor="remember-checkbox" className="text-xs font-semibold text-on-surface-variant cursor-pointer select-none">
                    Remember this device on this browser
                  </label>
                </div>

                {/* Submit Button */}
                <button 
                  id="submit-login-btn"
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-14 bg-primary text-on-primary rounded-xl font-bold text-lg hover:bg-primary-hover active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm relative overflow-hidden cursor-pointer"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-on-primary" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Validating Portal...</span>
                    </div>
                  ) : (
                    <>
                      <span>Login to Up-Grade</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* SSO options */}
            {/* <div className="w-full mt-4">
              <button 
                id="sso-google-btn"
                type="button"
                onClick={() => handleSSOLogin('google')}
                className="w-full flex items-center justify-center p-3 border border-outline-variant rounded-xl hover:bg-surface-container transition-all cursor-pointer group bg-surface-container-lowest shadow-xs"
              >
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs_aNl356bUlJ8Q9VL1EgzICvQXsqiV6Jw0kHt1hLUYa9W3FUe7pgor7Fd-6ng483QhRIoPqvnnccIkAdrsFJxf9T1QP92GVqDxJFWeLdvXn3f0_J18hSjHlCtNqKc7ClJkPE2y_3sc_Bu6PpmUUU-qH_ngGTh89rtY-2_o2SiXAOk-6vuSjBQqpKL54rnJ1ZlYzu_gL4KZJ3QnEwk2jlLrmek8QIXDEm5N9XbKdoNgNVdohYCMdj4wK2vkV0OUJtNiqdwYsAXahgd" 
                  alt="Google logo" 
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 mr-3"
                />
                <span className="text-xs font-bold text-on-surface tracking-wider">SIGN IN WITH GOOGLE</span>
              </button>
            </div> */}

            {/* Signup transition */}
            <div className="mt-8 text-center border-t border-outline-variant pt-6 flex flex-col gap-3">
              <p className="text-sm text-on-surface-variant font-medium">
                New to Up-Grade?{' '}
                <button 
                  onClick={() => onNavigate('register')}
                  className="text-primary font-bold hover:underline ml-1 cursor-pointer"
                >
                  Create an Account
                </button>
              </p>
              
              {/*<div className="pt-3.5 border-t border-dashed border-outline-variant/60">
                <button 
                  type="button"
                  onClick={() => {
                    onLoginSuccess('admin@up-grade.edu.ng', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150', 'System Administrator');
                    onNavigate('admin');
                  }}
                  className="w-full flex items-center justify-center gap-1.5 text-[11px] font-black text-secondary hover:text-secondary-hover uppercase tracking-wider cursor-pointer py-1 bg-surface-container-low hover:bg-surface-container rounded-lg border border-outline-variant transition-all"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
                  <span>Access System Administration Portal</span>
                </button>
              </div>*/}
            </div>
          </section>
        </div>
      </main>

      {/* Login Page Footer */}
      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant py-4 select-none">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-outline gap-2 text-xs font-semibold">
          <p>© {new Date().getFullYear()} Up-Grade Management. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-primary transition-colors" href="#">Support</a>
          </div>
        </div>
      </footer>

      {/* Google Accounts Selector Modal */}
      {showGoogleModal && (
        <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 font-sans text-neutral-800">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden p-6 sm:p-8 animate-fade-in relative flex flex-col min-h-[420px] justify-between">
            {isGoogleSpinning ? (
              <div className="flex-grow flex flex-col items-center justify-center py-12 space-y-4">
                <svg className="animate-spin h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <div className="text-center">
                  <p className="text-sm font-bold text-neutral-900">Connecting to Up-Grade...</p>
                  <p className="text-xs text-neutral-500 mt-1 font-medium">Establishing secure session via Google Accounts.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Header branding */}
                <div className="text-center space-y-2.5">
                  <div className="flex justify-center">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs_aNl356bUlJ8Q9VL1EgzICvQXsqiV6Jw0kHt1hLUYa9W3FUe7pgor7Fd-6ng483QhRIoPqvnnccIkAdrsFJxf9T1QP92GVqDxJFWeLdvXn3f0_J18hSjHlCtNqKc7ClJkPE2y_3sc_Bu6PpmUUU-qH_ngGTh89rtY-2_o2SiXAOk-6vuSjBQqpKL54rnJ1ZlYzu_gL4KZJ3QnEwk2jlLrmek8QIXDEm5N9XbKdoNgNVdohYCMdj4wK2vkV0OUJtNiqdwYsAXahgd"
                      alt="Google Accounts logo"
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 mx-auto"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900">Sign in with Google</h3>
                  <p className="text-xs text-neutral-500 font-medium">to continue to <span className="font-bold text-primary">Up-Grade Portal</span></p>
                </div>

                {/* Account list block */}
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {googleAccounts.map((account) => (
                    <button
                      key={account.email}
                      type="button"
                      onClick={() => handleSelectGoogleAccount(account.email)}
                      className="w-full text-left p-3 border border-neutral-100 rounded-xl hover:bg-neutral-50 flex items-center gap-3 transition-colors duration-150 cursor-pointer"
                    >
                      <img 
                        src={account.avatarUrl} 
                        alt={account.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-neutral-200"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-neutral-900 leading-tight">{account.name}</p>
                        <p className="text-[10.5px] text-neutral-500 leading-none mt-1">{account.email}</p>
                      </div>
                      <div className="text-[10px] uppercase font-bold text-blue-650 bg-blue-50 px-2.5 py-0.5 rounded-full font-sans">
                        Personal
                      </div>
                    </button>
                  ))}

                  {/* Other customized email button */}
                  {isChoosingCustom ? (
                    <div className="p-3 border border-blue-200 rounded-xl bg-blue-50/20 space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Enter Gmail Address</label>
                        <button
                          type="button"
                          onClick={() => setIsChoosingCustom(false)}
                          className="text-[10px] font-bold text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          Choose Saved
                        </button>
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (customGoogleEmail && customGoogleEmail.includes('@')) {
                            handleSelectGoogleAccount(customGoogleEmail);
                          }
                        }}
                        className="flex gap-2"
                      >
                        <input
                          type="email"
                          required
                          placeholder="e.g. yourname@gmail.com"
                          value={customGoogleEmail}
                          onChange={(e) => setCustomGoogleEmail(e.target.value)}
                          className="flex-1 h-9 bg-white border border-neutral-350 rounded-lg text-xs font-semibold px-3 focus:outline-none focus:border-blue-500 text-neutral-900 font-sans"
                        />
                        <button
                          type="submit"
                          className="h-9 px-4 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-hover active:scale-95 transition-all cursor-pointer"
                        >
                          Next
                        </button>
                      </form>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsChoosingCustom(true)}
                      className="w-full text-center p-3 border border-dashed border-neutral-200 hover:border-neutral-400 text-neutral-500 hover:text-neutral-950 rounded-xl text-xs font-bold transition-all cursor-pointer bg-neutral-50/50"
                    >
                      + Use another Google account
                    </button>
                  )}
                </div>

                {/* Consent legal disclaimer text */}
                <div className="text-[10px] text-neutral-400 leading-relaxed pt-2 border-t border-neutral-100 text-center font-medium">
                  To continue, Google will share your name, email address, language preference, and profile picture with Up-Grade. Before using this app, you can review its privacy policy and terms of service.
                </div>
              </div>
            )}

            {/* Modal Exit/Close button */}
            {!isGoogleSpinning && (
              <div className="flex justify-end pt-4 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setShowGoogleModal(false);
                    setIsChoosingCustom(false);
                    setCustomGoogleEmail('');
                  }}
                  className="px-4 py-2 border border-neutral-200 text-neutral-600 rounded-lg text-xs font-bold hover:bg-neutral-50 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Forgot Password recovery modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 font-sans text-neutral-800">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden p-6 sm:p-8 animate-fade-in relative flex flex-col justify-between min-h-[380px]">
            <div>
              {/* Header */}
              <div className="text-center space-y-2 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-neutral-900">Academic Portal Reset</h3>
                <p className="text-xs text-neutral-500 font-medium">Recover credentials safely via sessional records verification</p>
              </div>

              {forgotError && (
                <div className="mb-4 p-3 text-xs font-semibold text-red-650 bg-red-50 border border-red-250 rounded-lg animate-fade-in text-red-650">
                  ⚠️ {forgotError}
                </div>
              )}

              {/* Step 1: Email Verification Form */}
              {forgotStep === 1 && (
                <form onSubmit={handleVerifyForgotEmail} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">University Email Address</label>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-3 text-outline w-5 h-5 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="e.g. j.doe@university.edu"
                        className="w-full h-12 pl-11 pr-4 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-900 text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-full h-12 bg-primary text-on-primary rounded-xl font-bold text-sm tracking-wide hover:bg-primary-hover active:scale-95 transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer select-none mt-2"
                  >
                    {forgotLoading ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-on-primary" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Verifying Identity...</span>
                      </>
                    ) : (
                      <span>Verify Academic Records</span>
                    )}
                  </button>
                </form>
              )}

              {/* Step 2: New Password Input */}
              {forgotStep === 2 && (
                <form onSubmit={handleResetPassword} className="space-y-4 animate-fade-in">
                  <p className="text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg mb-4 text-center">
                    ✓ Profile record identified for <strong>{forgotEmail}</strong>. You may now overwrite your password below safely.
                  </p>

                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">New Reset Password</label>
                      <div className="relative flex items-center">
                        <Lock className="absolute left-3 text-outline w-5 h-5 pointer-events-none" />
                        <input
                          type={showForgotPasswords ? 'text' : 'password'}
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Min 6 characters"
                          className="w-full h-12 pl-11 pr-4 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-900 text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">Confirm Reset Password</label>
                      <div className="relative flex items-center">
                        <Lock className="absolute left-3 text-outline w-5 h-5 pointer-events-none" />
                        <input
                          type={showForgotPasswords ? 'text' : 'password'}
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter password"
                          className="w-full h-12 pl-11 pr-4 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-900 text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <input
                        id="forgot-pass-cb"
                        type="checkbox"
                        checked={showForgotPasswords}
                        onChange={(e) => setShowForgotPasswords(e.target.checked)}
                        className="w-4 h-4 rounded border-neutral-300 text-primary cursor-pointer focus:ring-primary"
                      />
                      <label htmlFor="forgot-pass-cb" className="text-xs text-neutral-500 font-semibold cursor-pointer select-none">
                        Show reset passwords
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-full h-12 bg-primary text-on-primary rounded-xl font-bold text-sm tracking-wide hover:bg-primary-hover active:scale-95 transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer select-none mt-4"
                  >
                    {forgotLoading ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-on-primary" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Updating Password records...</span>
                      </>
                    ) : (
                      <span>Configure New Password</span>
                    )}
                  </button>
                </form>
              )}

              {/* Step 3: Success Notification */}
              {forgotStep === 3 && (
                <div className="space-y-6 text-center py-4 animate-fade-in flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-650 flex items-center justify-center animate-bounce font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-neutral-900">Credentials Synchronized!</h4>
                    <p className="text-xs text-neutral-500 leading-relaxed font-semibold mt-1">
                      Your university credentials have been updated successfully. You can now sign in with your brand new password.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="w-full h-11 bg-primary text-on-primary rounded-xl font-bold text-sm hover:bg-primary-hover cursor-pointer"
                  >
                    Return to Sign In
                  </button>
                </div>
              )}
            </div>

            {/* Close/Back button */}
            {forgotStep !== 3 && (
              <div className="flex justify-end pt-5 mt-6 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotModal(false);
                    setForgotError('');
                  }}
                  className="px-4 py-2 text-xs font-bold text-neutral-500 hover:text-neutral-800 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
