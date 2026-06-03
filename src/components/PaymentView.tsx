/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CreditCard, Upload, CheckCircle2, Shield, Info, ArrowLeftRight, Landmark, FileCheck, RefreshCw, Copy, Check } from 'lucide-react';
import { UserProfile, PaymentReceipt } from '../types';

interface PaymentViewProps {
  profile: UserProfile;
  ongoingPayments: PaymentReceipt[];
  onUploadReceipt: (receipt: Omit<PaymentReceipt, 'id' | 'createdAt' | 'status'>) => void;
  onNavigate: (view: 'dashboard' | 'documents') => void;
}

export default function PaymentView({ profile, ongoingPayments, onUploadReceipt, onNavigate }: PaymentViewProps) {
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium'>('basic');
  const [invoiceRef, setInvoiceRef] = useState<string | null>(null);
  const [invoiceAmount, setInvoiceAmount] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // File state simulator
  const [receiptName, setReceiptName] = useState('');
  const [receiptBase64, setReceiptBase64] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  // Bank Info details
  const BANK_NAME = "Wema Bank";
  const ACCOUNT_NUMBER = "0459828231";
  const ACCOUNT_NAME = "Up-Grade Solutions Ltd";

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(ACCOUNT_NUMBER);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleGenerateInvoice = () => {
    setIsGenerating(true);
    setSuccessMsg('');
    setErrorMsg('');
    
    setTimeout(() => {
      const ref = 'UPG-INV-' + Math.floor(100000 + Math.random() * 900000);
      const amt = selectedPlan === 'premium' ? 15000 : 5000;
      setInvoiceRef(ref);
      setInvoiceAmount(amt);
      setIsGenerating(false);
    }, 1000);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setReceiptName(file.name);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setReceiptBase64(reader.result as string || 'receipt_sample_image.png');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitReceipt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceRef) {
      setErrorMsg('Please select a tier and generate an invoice reference number first!');
      return;
    }
    if (!receiptName) {
      setErrorMsg('Please select or upload your bank transfer deposit receipt screenshot.');
      return;
    }

    setIsUploading(true);
    setErrorMsg('');
    
    setTimeout(() => {
      onUploadReceipt({
        userEmail: profile.email,
        userName: profile.fullname,
        plan: selectedPlan,
        amount: invoiceAmount,
        receiptUrl: receiptBase64 || 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=2670&auto=format&fit=crop',
        invoiceNumber: invoiceRef
      });

      setSuccessMsg('Transfer receipt uploaded successfully! Admin is verifying your deposit. Upgrade will apply immediately upon confirmation.');
      setReceiptName('');
      setReceiptBase64('');
      setInvoiceRef(null);
      setIsUploading(false);
    }, 1500);
  };

  // User payments list
  const userHistory = ongoingPayments.filter(p => p.userEmail === profile.email);

  return (
    <div className="space-y-8 animate-fade-in font-sans text-on-surface">
      
      {/* Title block */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-on-surface tracking-tight">Cloud Tier Billing Portal</h2>
          <p className="text-xs font-semibold text-outline">Verify payments manually via direct bank transfer and unlock limits.</p>
        </div>
        <button
          onClick={() => onNavigate('documents')}
          className="text-xs h-9 px-4 border border-outline-variant hover:bg-surface-container-low rounded-xl font-bold flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          &larr; Return to Library Hub
        </button>
      </section>

      {/* Grid: plans + bank details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Tier Selector & Invoice Generator */}
        <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-extrabold text-on-surface">Step 1: Choose Academic Tier &amp; Generate Invoice</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Basic Plan option */}
            <div 
              onClick={() => {
                if (!invoiceRef) setSelectedPlan('basic');
              }}
              className={`p-5 rounded-2xl border transition-all relative cursor-pointer ${
                selectedPlan === 'basic' 
                  ? 'bg-surface-container border-2 border-primary shadow-sm' 
                  : 'bg-surface border-outline-variant hover:border-primary/50'
              } ${invoiceRef ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-on-surface">📚 Scholar Pro</span>
                <span className="text-[10px] font-black uppercase text-secondary px-2 py-0.5 rounded bg-secondary/10">₦5,000 / Sem</span>
              </div>
              <p className="text-[11px] text-outline font-semibold leading-relaxed">
                Unlock <strong>2.0 GB STORAGE</strong>. Perfect for computer sciences, engineering student archives, and homework notes logs.
              </p>
            </div>

            {/* Premium Plan option */}
            <div 
              onClick={() => {
                if (!invoiceRef) setSelectedPlan('premium');
              }}
              className={`p-5 rounded-2xl border transition-all relative cursor-pointer ${
                selectedPlan === 'premium' 
                  ? 'bg-surface-container border-2 border-primary shadow-sm' 
                  : 'bg-surface border-outline-variant hover:border-primary/50'
              } ${invoiceRef ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-on-surface">👑 Excellence Suite</span>
                <span className="text-[10px] font-black uppercase text-primary px-2 py-0.5 rounded bg-primary/10">₦15,000 / Sem</span>
              </div>
              <p className="text-[11px] text-outline font-semibold leading-relaxed">
                Unlock <strong>5.0 GB STORAGE</strong>. Includes custom course categories, prioritised downloads, and unlimited academic backup storage.
              </p>
            </div>
          </div>

          {!invoiceRef ? (
            <button
              onClick={handleGenerateInvoice}
              disabled={isGenerating}
              className="w-full py-2.5 bg-primary text-on-primary hover:bg-primary-hover font-black text-xs rounded-xl shadow-sm transition-all cursor-pointer select-none flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Generating Invoice Reference...</span>
                </>
              ) : (
                <span>Next: Generate Billing Reference</span>
              )}
            </button>
          ) : (
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-primary">BILLING REFERENCE FORM GENERATED</span>
                <button 
                  onClick={() => {
                    setInvoiceRef(null);
                    setReceiptName('');
                  }} 
                  className="text-[10px] font-bold text-outline hover:text-error cursor-pointer"
                >
                  Change Term
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[10px] font-bold text-outline uppercase tracking-wider">Reference No</p>
                  <p className="font-extrabold text-on-surface mt-0.5 bg-surface border px-2.5 py-1 rounded-md font-mono select-all">
                    {invoiceRef}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-outline uppercase tracking-wider">Required Deposit</p>
                  <p className="font-extrabold text-secondary mt-0.5 bg-surface border px-2.5 py-1 rounded-md">
                    ₦{invoiceAmount.toLocaleString()} NGN
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Bank instructions details */}
          <div className="border border-outline-variant bg-surface rounded-xl p-5 space-y-4">
            <h4 className="text-[11px] font-black text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-secondary" />
              Upgrade Bank Transfer Details
            </h4>

            <div className="space-y-2 text-xs font-semibold text-on-surface-variant bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/60">
              <div className="flex justify-between items-center">
                <span className="text-outline text-[11px]">BANK INST:</span>
                <span className="text-on-surface font-extrabold">{BANK_NAME}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-outline text-[11px]">ACCOUNT NO:</span>
                <div className="flex items-center gap-1.5 font-mono text-on-surface font-extrabold bg-surface px-1.5 py-0.5 rounded border">
                  <span>{ACCOUNT_NUMBER}</span>
                  <button 
                    onClick={handleCopyAccount} 
                    className="p-1 hover:bg-neutral-100 rounded text-outline hover:text-primary transition-all"
                    title="Copy Account number"
                  >
                    {isCopied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-outline text-[11px]">ACCOUNT NAME:</span>
                <span className="text-on-surface font-black">{ACCOUNT_NAME}</span>
              </div>
            </div>

            <p className="text-[10px] text-outline leading-normal font-semibold">
              ⚠️ <strong>MANUAL DEPOSIT CRITICAL INSTRUCTIONS:</strong> Transfer exact amount generated above to the bank account listed. Paste the generated <strong>Reference No</strong> into the payment description / remarks statement of your banking app before transmitting!
            </p>
          </div>
        </section>

        {/* Step 2: Screenshot Receipt upload */}
        <section className="lg:col-span-5 space-y-8">
          
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/60">
              <Upload className="w-5 h-5 text-secondary" />
              <h3 className="text-sm font-extrabold text-on-surface">Step 2: Upload Screenshot Receipt</h3>
            </div>

            {successMsg && (
              <div className="p-3.5 text-xs font-semibold text-emerald-700 bg-emerald-500/10 border border-emerald-500/20 rounded-lg animate-fade-in">
                🎉 {successMsg}
              </div>
            )}

            {errorMsg && (
              <div className="p-3.5 text-xs font-semibold text-error bg-error/10 border border-error/20 rounded-lg animate-fade-in text-red-600">
                ⚠️ {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmitReceipt} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-outline uppercase tracking-wider block">Receipt PDF / Image File</label>
                
                <div className="relative border-2 border-dashed border-outline-variant hover:border-primary rounded-xl p-5 text-center bg-surface transition-all cursor-pointer">
                  <input 
                    type="file" 
                    accept="image/*,application/pdf"
                    onChange={handleFileSelect}
                    className="absolute inset-0 opacity-0 cursor-pointer h-full w-full"
                  />
                  <div className="space-y-1">
                    <Landmark className="w-8 h-8 text-outline mx-auto stroke-1" />
                    <p className="text-xs font-bold text-on-surface leading-tight">
                      {receiptName ? receiptName : 'Select screenshot image'}
                    </p>
                    <p className="text-[9px] text-outline font-semibold">Maximum file size 12 MB (Screenshot upload)</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs font-semibold text-on-surface border p-3 bg-surface-container-low rounded-xl">
                <div className="flex justify-between items-center">
                  <span className="text-outline">Student Name:</span>
                  <span>{profile.fullname}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-outline">Plan Target:</span>
                  <span className="font-bold underline text-primary">{selectedPlan === 'premium' ? 'Excellence Suite (5GB)' : 'Scholar Pro (2GB)'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-outline">Billing Ref:</span>
                  <span className="font-mono bg-surface border px-1.5 py-0.5 rounded text-[10px]">{invoiceRef || 'Not generated yet'}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isUploading || !invoiceRef || !receiptName}
                className="w-full py-2.5 bg-secondary text-on-secondary hover:bg-secondary-hover font-black text-xs rounded-xl shadow-sm transition-all cursor-pointer disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isUploading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Uploading Transaction Proof...</span>
                  </>
                ) : (
                  <span>Verify and Save Receipt</span>
                )}
              </button>
            </form>
          </div>

          {/* Subscribed Tier status checks */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-extrabold text-outline uppercase tracking-wider">Payment / Reference Log History</h3>
            
            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {userHistory.map((receipt) => {
                const isPending = receipt.status === 'pending';
                const isApproved = receipt.status === 'approved';
                const isDeclined = receipt.status === 'declined';
                
                return (
                  <div key={receipt.id} className="p-3 bg-surface border border-outline-variant rounded-xl flex items-center justify-between text-xs font-semibold gap-4 leading-tight">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-black text-on-surface font-mono">{receipt.invoiceNumber}</span>
                        <span className={`text-[8.5px] uppercase font-extrabold px-1.5 py-0.5 rounded ${
                          isApproved ? 'bg-emerald-500/10 text-emerald-600' : 
                          isDeclined ? 'bg-error/15 text-error text-red-600' : 'bg-amber-500/10 text-amber-500'
                        }`}>
                          {receipt.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-[10px] text-outline font-semibold">
                        Plan: {receipt.plan.toUpperCase()} • ₦{receipt.amount.toLocaleString()} • Uploaded: {new Date(receipt.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="text-[11px] font-extrabold">
                      {isApproved ? '✅ Verified' : (isDeclined ? '✖ Declined' : '⏳ Reviewing')}
                    </div>
                  </div>
                );
              })}

              {userHistory.length === 0 && (
                <div className="py-6 text-center text-outline text-[11px] font-semibold">
                  No billing history logs recorded for this student.
                </div>
              )}
            </div>
          </div>

        </section>

      </div>

    </div>
  );
}
