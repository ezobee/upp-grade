/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useState } from 'react';
import { Search, Bell, Settings, BadgeCheck, CheckCircle2, User, Phone, BookCheck, Shield, Menu } from 'lucide-react';
import { UserProfile, AppNotification } from '../types';

interface HeaderProps {
  profile: UserProfile;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  onMarkAsRead: (id: string) => void;
  onUpdateProfile: (newProfile: UserProfile) => void;
  onToggleSidebar?: () => void;
}

export default function Header({ 
  profile, 
  notifications, 
  onMarkAllRead, 
  onMarkAsRead, 
  onUpdateProfile, 
  onToggleSidebar 
}: HeaderProps) {
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  
  // States for Profile Modification
  const [fullname, setFullname] = useState(profile.fullname);
  const [phone, setPhone] = useState(profile.phone);
  const [level, setLevel] = useState(profile.level);

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      fullname,
      phone,
      level
    });
    setShowProfileModal(false);
  };


  return (
    <header className="h-16 bg-surface-container-lowest border-b border-outline-variant fixed top-0 right-0 left-0 lg:left-64 z-20 flex items-center justify-between px-4 sm:px-8 text-on-surface font-sans select-none transition-all">
      
      {/* Left controls bar details */}
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button 
            id="mobile-sidebar-toggle"
            onClick={onToggleSidebar}
            className="lg:hidden p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-colors cursor-pointer"
            title="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        {/* Search Input block */}
        <div className="relative w-40 sm:w-60 md:w-80">
          <Search className="absolute left-3 top-2.5 text-outline w-4.5 h-4.5" />
          <input 
            type="text" 
            placeholder="Search..."
            className="w-full h-10 pl-10 pr-4 bg-surface border border-outline-variant rounded-full text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Control Tools block */}
      <div className="flex items-center gap-5">
        
        {/* Alerts Notification Toggler */}
        <div className="relative">
          <button 
            id="notifications-bell"
            onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
            className="w-10 h-10 bg-surface border border-outline-variant rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all cursor-pointer relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 px-1 min-w-[16px] h-4 rounded-full bg-error text-on-error text-[9px] font-black flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotificationDropdown && (
            <div className="absolute right-[-48px] sm:right-0 mt-3 w-[min(calc(100vw-2rem),360px)] bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl overflow-hidden z-50 animate-fade-in text-xs font-semibold">
              <div className="p-4 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
                <span className="font-extrabold text-on-surface text-xs sm:text-sm">Campus Activity Alerts</span>
                {unreadCount > 0 ? (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onMarkAllRead();
                    }}
                    className="text-[10px] text-primary cursor-pointer hover:underline font-bold bg-transparent border-none active:scale-95 transition-transform"
                  >
                    Mark all read
                  </button>
                ) : (
                  <span className="text-[10px] text-outline font-bold">All caught up</span>
                )}
              </div>
              <div className="divide-y divide-outline-variant/50 max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-outline flex flex-col items-center justify-center gap-2">
                    <Bell className="w-8 h-8 text-outline-variant stroke-[1.5]" />
                    <span className="font-medium">No alerts at the moment</span>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      onClick={() => onMarkAsRead(notif.id)}
                      className={`p-4 hover:bg-surface-container-low transition-colors duration-150 flex gap-2.5 w-full text-left cursor-pointer ${notif.unread ? 'bg-primary-container/[0.04]' : 'opacity-70'}`}
                    >
                      {notif.unread ? (
                        <span className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0 animate-pulse"></span>
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-transparent mt-1.5 shrink-0"></span>
                      )}
                      <div className="space-y-1 flex-grow">
                        <p className={`text-on-surface leading-relaxed text-[11px] sm:text-xs ${notif.unread ? 'font-bold' : 'font-medium text-on-surface-variant'}`}>
                          {notif.text}
                        </p>
                        <p className="text-[10px] text-outline font-medium">{notif.time}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Global Configuration trigger */}
        <button 
          id="global-settings"
          onClick={() => setShowProfileModal(true)}
          className="w-10 h-10 bg-surface border border-outline-variant rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all cursor-pointer"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Profile Info block */}
        <div 
          onClick={() => setShowProfileModal(true)}
          className="flex items-center gap-3 pl-3 border-l border-outline-variant cursor-pointer group select-none"
        >
          <div className="text-right flex flex-col hidden sm:flex">
            <span className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors leading-none">
              {profile.fullname}
            </span>
            <span className="text-[10px] text-outline font-semibold mt-1">
              {profile.matricNumber}
            </span>
          </div>
          
          <div className="relative">
            <img 
              src={profile.avatarUrl} 
              alt="Profile avatar" 
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full border border-outline-variant object-cover group-hover:border-primary transition-colors"
            />
            <div className="absolute -bottom-1 -right-1 bg-primary text-white p-0.5 rounded-full border border-white flex items-center justify-center">
              <BadgeCheck className="w-3.5 h-3.5 text-white fill-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* PROFILE CONFIGURATION AND SETTINGS MODAL */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 sm:p-6 overflow-y-auto">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-fade-in text-on-surface font-sans my-auto max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-outline-variant flex items-center justify-between bg-surface-container-low shrink-0">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-on-surface">Manage Academic Account</h3>
              </div>
              <button 
                onClick={() => setShowProfileModal(false)}
                className="text-outline hover:text-on-surface cursor-pointer text-base p-1.5"
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveProfile} className="p-6 space-y-5 overflow-y-auto max-h-[60vh] flex-grow">
              
              {/* Profile card view mock */}
              <div className="flex items-center gap-4 bg-surface-container-low p-4 rounded-xl border border-outline-variant">
                <img 
                  src={profile.avatarUrl} 
                  alt="Student Avatar" 
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full border border-outline-variant object-cover"
                />
                <div>
                  <h4 className="text-sm font-extrabold text-on-surface flex items-center gap-1">
                    {profile.fullname}
                    <CheckCircle2 className="w-4.5 h-4.5 text-secondary fill-secondary-container" />
                  </h4>
                  <p className="text-[11px] font-bold text-outline mt-0.5">
                    {profile.matricNumber} • {profile.department}
                  </p>
                  <p className="text-[10px] text-primary font-bold mt-1">
                    {profile.school}
                  </p>
                </div>
              </div>

              {/* Fullname input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-outline uppercase tracking-wider">Fullname</label>
                <div className="relative flex items-center">
                  <User className="absolute left-3 text-outline w-4.5 h-4.5" />
                  <input 
                    type="text" 
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    required
                    className="w-full h-11 pl-10 pr-4 bg-surface border border-outline-variant rounded-xl text-xs font-semibold font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Contact phone input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-outline uppercase tracking-wider">Contact Number</label>
                <div className="relative flex items-center">
                  <Phone className="absolute left-3 text-outline w-4.5 h-4.5" />
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full h-11 pl-10 pr-4 bg-surface border border-outline-variant rounded-xl text-xs font-semibold font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Academic level dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-outline uppercase tracking-wider">Current Academic Level</label>
                <div className="relative flex items-center">
                  <BookCheck className="absolute left-3 text-outline w-4.5 h-4.5" />
                  <select 
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full h-11 pl-10 pr-4 bg-surface border border-outline-variant rounded-xl text-xs font-bold outline-none focus:border-primary bg-transparent text-on-surface"
                  >
                    <option value="100 Level">100 Level</option>
                    <option value="200 Level">200 Level</option>
                    <option value="300 Level">300 Level</option>
                    <option value="400 Level">400 Level</option>
                    <option value="500 Level">500 Level</option>
                  </select>
                </div>
              </div>

              {/* Footer controls layout */}
              <div className="pt-4 border-t border-outline-variant flex items-center justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowProfileModal(false)}
                  className="px-4 py-2 border border-outline-variant rounded-xl text-xs font-semibold hover:bg-surface-container text-on-surface-variant transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-bold hover:bg-primary-hover active:scale-95 transition-colors shadow-sm cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
