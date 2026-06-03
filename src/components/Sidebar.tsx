/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  GraduationCap, 
  LayoutDashboard, 
  BookOpen, 
  Receipt, 
  Calendar, 
  FolderLock, 
  HelpCircle, 
  LogOut,
  Sparkles,
  X,
  ShieldCheck
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  onLogout: () => void;
  onQuickCGPA: () => void;
  isOpen?: boolean;
  onClose?: () => void;
  onOpenSupabaseModal?: () => void;
  isAdmin?: boolean;
}

export default function Sidebar({ currentView, onNavigate, onLogout, onQuickCGPA, isOpen, onClose, onOpenSupabaseModal, isAdmin }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', name: 'Overview', icon: LayoutDashboard },
    { id: 'progress', name: 'Academic Progress', icon: BookOpen },
    { id: 'expenses', name: 'Expense Tracker', icon: Receipt },
    { id: 'calendar', name: 'Academic Calendar', icon: Calendar },
    { id: 'documents', name: 'Documents Hub', icon: FolderLock },
  ] as const;

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="lg:hidden fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-30 transition-opacity animate-fade-in"
        />
      )}

      <aside className={`w-64 bg-surface-container-lowest border-r border-outline-variant h-screen fixed left-0 top-0 flex flex-col justify-between select-none z-40 lg:z-20 font-sans transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        {/* Brand Header */}
        <div>
          <div className="h-16 border-b border-outline-variant flex items-center justify-between px-6 gap-3">
            <div className="flex items-center gap-3">
              <img 
                src="/UP-GRADE LOGO.png" 
                alt="Up-Grade Logo" 
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain"
              />
            </div>
            {onClose && (
              <button 
                onClick={onClose}
                className="lg:hidden p-1.5 text-outline hover:text-on-surface hover:bg-surface-container-low rounded-lg cursor-pointer"
                title="Close Menu"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            )}
          </div>

        {/* Navigation Log list */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full h-11 px-4 rounded-xl flex items-center gap-3 text-sm font-semibold transition-all relative group cursor-pointer ${
                  isActive 
                    ? 'text-primary bg-surface-container font-bold' 
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                }`}
              >
                {/* Active Line indicator */}
                {isActive && (
                  <span className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-primary rounded-full"></span>
                )}
                
                <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-105 ${
                  isActive ? 'text-primary' : 'text-outline group-hover:text-primary'
                }`} />
                <span>{item.name}</span>
              </button>
            );
          })}
          {isAdmin && (
            <button
              onClick={() => onNavigate('admin')}
              className={`w-full h-11 px-4 rounded-xl flex items-center gap-3 text-sm font-semibold transition-all relative group cursor-pointer ${
                currentView === 'admin' 
                  ? 'text-secondary bg-secondary/10 font-bold' 
                  : 'text-on-surface-variant hover:text-secondary hover:bg-secondary-container/20'
              }`}
            >
              {currentView === 'admin' && (
                <span className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-secondary rounded-full"></span>
              )}
              
              <ShieldCheck className={`w-5 h-5 transition-transform duration-200 group-hover:scale-105 ${
                currentView === 'admin' ? 'text-secondary' : 'text-outline group-hover:text-secondary'
              }`} />
              <span>System Administration</span>
            </button>
          )}
        </nav>
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-outline-variant space-y-4">
        
        {/* Quick Action Widget */}
        <button 
          id="sidebar-quick-gpa"
          onClick={onQuickCGPA}
          className="w-full py-3 px-4 bg-primary text-on-primary rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm hover:bg-primary-hover active:scale-[0.98] transition-all group cursor-pointer"
        >
          <span>CALCULATE CGPA</span>
        </button>
 
        {/* Secondary controls List */}
        <div className="space-y-1">
          <button 
            id="sidebar-upgrade-payment"
            onClick={() => onNavigate('payment')}
            className={`w-full h-10 px-4 rounded-lg flex items-center gap-3 text-xs font-semibold ${
              currentView === 'payment' 
                ? 'text-primary bg-primary/5 font-black' 
                : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-all cursor-pointer'
            }`}
          >
            <span>₦ Upgrade Storage Cap</span>
          </button>
 
          <button 
            onClick={() => onNavigate('landing')}
            className="w-full h-10 px-4 rounded-lg flex items-center gap-3 text-xs font-semibold text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-all cursor-pointer"
          >
            <HelpCircle className="w-4.5 h-4.5 text-outline" />
            <span>Help &amp; Resources</span>
          </button>
          
          <button 
            id="sidebar-logout"
            onClick={onLogout}
            className="w-full h-10 px-4 rounded-lg flex items-center gap-3 text-xs font-semibold text-error-text hover:bg-error-container hover:text-on-error-container transition-all cursor-pointer"
          >
            <LogOut className="w-4.5 h-4.5" />
            <span>Log Out Account</span>
          </button>
        </div>
      </div>
    </aside>
   </>
  );
}
