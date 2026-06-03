/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Receipt, Check, X, Mail, Phone, Landmark, Search, CreditCard, Trash2 } from 'lucide-react';
import { UserProfile, PaymentReceipt, ViewType } from '../types';

interface AdminViewProps {
  allUsers: UserProfile[];
  allPayments: PaymentReceipt[];
  onApprovePayment: (paymentId: string) => void;
  onDeclinePayment: (paymentId: string) => void;
  onUpdateUserTier: (email: string, tier: 'free' | 'basic' | 'premium') => void;
  onDeleteUser: (email: string) => void;
  onNavigate: (view: ViewType) => void;
  isSupabaseConnected: boolean;
}

export default function AdminView({ 
  allUsers, 
  allPayments, 
  onApprovePayment, 
  onDeclinePayment, 
  onUpdateUserTier,
  onDeleteUser,
  onNavigate,
  isSupabaseConnected
}: AdminViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Pending receipts for authorization
  const pendingReceipts = allPayments.filter(p => p.status === 'pending');

  // Filtered users for the pricing plans directory
  const filteredUsers = allUsers.filter(u => 
    u.fullname.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (u.matricNumber && u.matricNumber.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-fade-in font-sans text-on-surface">
      
      {/* Title block with simple navigate back */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 text-primary rounded-2xl">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-on-surface tracking-tight">System Administration Console</h2>
            <p className="text-xs font-semibold text-outline">Manage student pricing plans and authorize payment proof receipts.</p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('landing')}
          className="text-xs h-9 px-4 border border-outline-variant hover:bg-surface-container-low rounded-xl font-bold flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          &larr; Back to Homepage
        </button>
      </section>

      {/* 1. Section to Authorize Receipts */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-surface-container-low border-b border-outline-variant px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-black text-on-surface tracking-tight uppercase">Authorize Pending Proof Receipts ({pendingReceipts.length})</h3>
          </div>
          <span className="text-[10px] font-bold text-primary font-mono bg-primary/10 px-2.5 py-0.5 rounded-full">MANUAL APPROVAL</span>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {pendingReceipts.map((pay) => (
              <div key={pay.id} className="p-5 border border-outline-variant hover:border-primary/50 bg-surface rounded-xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center transition-all">
                
                {/* User plan info */}
                <div className="md:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-on-surface">{pay.userName}</span>
                    <span className="text-[10px] font-semibold text-outline">({pay.userEmail})</span>
                  </div>
                  
                  <div className="text-[11px] font-semibold text-on-surface-variant space-y-0.5 leading-snug">
                    <p>📋 Ref Invoice: <strong className="font-mono bg-surface-container-low px-1.5 py-0.5 rounded border text-on-surface">{pay.invoiceNumber}</strong></p>
                    <p>💎 Desired Plan: <strong className="text-primary uppercase font-bold">{pay.plan}</strong></p>
                    <p>💰 Deposit Expected: <strong className="text-secondary">₦{pay.amount.toLocaleString()} NGN</strong></p>
                  </div>
                </div>

                {/* Screenshot view */}
                <div className="md:col-span-5 flex items-center gap-3 bg-surface-container-low p-3 rounded-lg border">
                  <div className="shrink-0">
                    <Landmark className="w-8 h-8 text-outline" />
                  </div>
                  <div className="min-w-0 flex-grow">
                    <p className="text-[11px] font-black text-on-surface truncate">Bank Screenshot Receipt Proof</p>
                    <div className="mt-1 flex items-center gap-2">
                      {pay.receiptUrl.startsWith('data:image') ? (
                        <a 
                          href={pay.receiptUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[10px] font-extrabold text-primary hover:underline flex items-center gap-1"
                        >
                          📷 Click to inspect transfer screenshot
                        </a>
                      ) : (
                        <span className="text-[10px] font-extrabold text-[#ca8a04] bg-[#fef9c3] px-2 py-0.5 rounded border border-[#fef08a]">
                          📄 Standard Deposit Statement uploaded
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Authorization Buttons */}
                <div className="md:col-span-3 flex items-center gap-2 justify-end">
                  <button
                    onClick={() => onApprovePayment(pay.id)}
                    className="h-9 px-4 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 transition-all text-center"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => onDeclinePayment(pay.id)}
                    className="h-9 px-4 border border-outline-variant text-error-text hover:bg-error-container/20 hover:text-error rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
                  >
                    <X className="w-4 h-4" />
                    <span>Decline</span>
                  </button>
                </div>

              </div>
            ))}

            {pendingReceipts.length === 0 && (
              <div className="py-12 border border-dashed rounded-xl text-center text-outline text-xs">
                All receipt verification queues are clear. No pending receipts to authorize.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Section for Users Pricing Plans */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-surface-container-low border-b border-outline-variant px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-black text-on-surface tracking-tight uppercase">User Pricing Plans Directory</h3>
          </div>

          {/* Directory Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 text-outline w-3.5 h-3.5" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, matric..."
              className="w-full h-9 pl-8 pr-3 bg-surface border border-outline-variant rounded-lg text-[11px] font-semibold outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="p-6">
          <div className="overflow-x-auto relative">
            <table className="w-full text-left text-xs font-semibold text-on-surface border border-outline-variant/50 rounded-xl overflow-hidden leading-snug">
              <thead className="bg-surface-container text-outline text-[10px] font-bold uppercase tracking-wider border-b border-outline-variant">
                <tr>
                  <th className="p-3.5 pl-5">Student / Contact Details</th>
                  <th className="p-3.5">Institution Profile</th>
                  <th className="p-3.5">Storage Limit Tier</th>
                  <th className="p-3.5 text-right pr-5">Quick Pricing Plan Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/40">
                {filteredUsers.map((u) => {
                  const resolvedTier = u.tier || 'free';
                  return (
                    <tr key={u.email} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="p-3.5 pl-5 space-y-1">
                        <div className="flex items-center gap-2">
                          <img 
                            src={u.avatarUrl} 
                            alt={u.fullname} 
                            referrerPolicy="no-referrer"
                            className="w-7 h-7 rounded-full object-cover border" 
                          />
                          <p className="font-extrabold text-on-surface">{u.fullname}</p>
                        </div>
                        <div className="text-[10px] text-outline font-semibold space-y-0.5">
                          <p className="flex items-center gap-1"><Mail className="w-3 h-3 shrink-0" /> {u.email}</p>
                          <p className="flex items-center gap-1"><Phone className="w-3 h-3 shrink-0" /> {u.phone}</p>
                        </div>
                      </td>
                      <td className="p-3.5 space-y-1 text-on-surface-variant">
                        <p className="font-extrabold text-on-surface">{u.school}</p>
                        <p className="text-[10px] text-outline font-semibold">{u.matricNumber} • {u.level} • {u.department}</p>
                      </td>
                      <td className="p-3.5">
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                          resolvedTier === 'premium' ? 'bg-primary/10 text-primary border border-primary/20' :
                          resolvedTier === 'basic' ? 'bg-secondary/15 text-secondary border border-secondary/20' : 
                          'bg-neutral-100 text-neutral-500 border border-neutral-200'
                        }`}>
                          {resolvedTier === 'premium' ? '👑 Premium (5GB)' : (resolvedTier === 'basic' ? '📚 Basic (2GB)' : 'Free (500MB)')}
                        </span>
                      </td>
                      <td className="p-3.5 text-right pr-5">
                        <div className="flex items-center justify-end gap-3">
                          <div className="inline-flex rounded-lg border border-outline-variant overflow-hidden h-8 bg-surface shadow-xs animate-none">
                            <button
                              onClick={() => onUpdateUserTier(u.email, 'free')}
                              className={`px-2.5 hover:bg-neutral-50 text-[10px] text-on-surface transition-colors ${resolvedTier === 'free' ? 'bg-neutral-100 text-neutral-600 border-r border-outline-variant font-black' : 'text-outline cursor-pointer border-r border-outline-variant font-medium'}`}
                            >
                              Free
                            </button>
                            <button
                              onClick={() => onUpdateUserTier(u.email, 'basic')}
                              className={`px-2.5 hover:bg-neutral-50 text-[10px] text-on-surface transition-colors ${resolvedTier === 'basic' ? 'bg-secondary/15 text-secondary border-r border-outline-variant font-black' : 'text-outline cursor-pointer border-r border-outline-variant font-medium'}`}
                            >
                              Basic
                            </button>
                            <button
                              onClick={() => onUpdateUserTier(u.email, 'premium')}
                              className={`px-2.5 hover:bg-neutral-50 text-[10px] text-on-surface transition-colors ${resolvedTier === 'premium' ? 'bg-primary/15 text-primary font-black' : 'text-outline cursor-pointer font-medium'}`}
                            >
                              Premium
                            </button>
                          </div>
                          {u.email !== 'admin@up-grade.edu.ng' ? (
                            <button
                              onClick={() => {
                                if (window.confirm(`⚠️ WARNING: Are you sure you want to permanently delete ${u.fullname} (${u.email})?\n\nThis is a destructive action that will completely remove their profile, files, grades, tuition records, and expense trackers from the database. This action CANNOT be undone.`)) {
                                  onDeleteUser(u.email);
                                }
                              }}
                              className="h-8 w-8 flex items-center justify-center text-red-500 hover:text-white hover:bg-red-600 border border-outline-variant hover:border-red-600 rounded-lg transition-all duration-200 cursor-pointer active:scale-95"
                              title="Delete Student from System"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <div className="w-8 h-8" />
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-outline text-xs">
                      No matching student profiles found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
}
