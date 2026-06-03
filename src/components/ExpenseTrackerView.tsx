/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CircleDollarSign, PlusCircle, Search, Trash2, CheckCircle2, AlertCircle, ShoppingCart } from 'lucide-react';
import { FinancialTransaction, TuitionFee } from '../types';

interface ExpenseTrackerViewProps {
  expenses: FinancialTransaction[];
  tuition: TuitionFee[];
  onAddExpense: (exp: Omit<FinancialTransaction, 'id' | 'date'>) => void;
  onDeleteExpense: (id: string) => void;
  onToggleTuitionPayment: (id: string) => void;
}

export default function ExpenseTrackerView({ 
  expenses, 
  tuition, 
  onAddExpense, 
  onDeleteExpense,
  onToggleTuitionPayment
}: ExpenseTrackerViewProps) {
  
  // Local overlay modal state
  const [showLogModal, setShowLogModal] = useState(false);
  const [expenseDescription, setExpenseDescription] = useState('');
  const [expenseCategory, setExpenseCategory] = useState<'food' | 'academic' | 'social' | 'supplies' | 'rent'>('food');
  const [expenseAmount, setExpenseAmount] = useState('1500');

  // Search keyword filters
  const [searchTerm, setSearchTerm] = useState('');

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseDescription || isNaN(Number(expenseAmount))) return;
    
    onAddExpense({
      description: expenseDescription,
      category: expenseCategory,
      amount: Math.abs(Number(expenseAmount)),
      type: 'expense'
    });

    setExpenseDescription('');
    setExpenseAmount('1000');
    setShowLogModal(false);
  };

  // Financial status computations
  const currentBudget = 200000;
  const totalExpensesSum = expenses
    .filter(e => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0);

  const totalIncomeSum = expenses
    .filter(e => e.type === 'income')
    .reduce((sum, e) => sum + e.amount, 0);

  const remainingBalance = currentBudget + totalIncomeSum - totalExpensesSum;

  const filteredExpenses = expenses.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group by category to draw the visual summary bar chart
  const categoriesSum = expenses
    .filter(e => e.type === 'expense')
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

  return (
    <div className="space-y-8 animate-fade-in font-sans text-on-surface">
      
      {/* View Header with adding triggers */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-on-surface tracking-tight font-sans">Student Expense Ledger</h2>
          <p className="text-xs font-semibold text-outline">Manage textbook logs, food budgets, tuition installments, and fees.</p>
        </div>

        <button 
          id="log-expense-btn"
          onClick={() => setShowLogModal(true)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-bold hover:bg-primary-hover shadow-sm transition-all cursor-pointer"
        >
          <PlusCircle className="w-4.5 h-4.5" />
          <span>Log New Expense</span>
        </button>
      </section>

      {/* Metrics breakdown cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm">
          <p className="text-[10px] uppercase font-bold text-outline tracking-wider">ALLOCATED BUFFER</p>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-on-surface mt-1.5">₦{(currentBudget + totalIncomeSum).toLocaleString()}</h3>
          <p className="text-[10px] text-outline font-semibold mt-1">Starting allowance</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm">
          <p className="text-[10px] uppercase font-bold text-outline tracking-wider">TOTAL SPENT HISTORIC</p>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-error-text mt-1.5">₦{totalExpensesSum.toLocaleString()}</h3>
          <p className="text-[10px] text-error-text font-semibold mt-1">
            {Math.round((totalExpensesSum / (currentBudget + totalIncomeSum)) * 100)}% Used cumulative
          </p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm">
          <p className="text-[10px] uppercase font-bold text-outline tracking-wider">AVAILABLE BUFFER</p>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-secondary mt-1.5">₦{remainingBalance.toLocaleString()}</h3>
          <p className="text-[10px] text-secondary font-semibold mt-1">Ready for student disbursements</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm">
          <p className="text-[10px] uppercase font-bold text-outline tracking-wider">DUE TUITION SCHEDULES</p>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-tertiary mt-1.5">
            {tuition.filter(t => t.status === 'pending').length} Payments
          </h3>
          <p className="text-[10px] text-outline font-semibold mt-1">Committed academic costs</p>
        </div>
      </section>

      {/* Grid: Budget Category Breakdown Bar & Tuition Schedules installment logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Spending Category chart visual breakdown */}
        <section className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-outline-variant/50 mb-4 font-sans">
              <CircleDollarSign className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-extrabold text-on-surface">Categorized Study Expenses</h3>
            </div>

            <p className="text-xs text-on-surface-variant font-medium mb-6 leading-relaxed">
              Analyzing daily expenditure categories dynamically mapped to active academic allowance bounds:
            </p>

            <div className="space-y-4">
              {['food', 'academic', 'social', 'supplies', 'rent'].map((cat) => {
                const amount = categoriesSum[cat] || 0;
                const totalSpent = Object.values(categoriesSum).reduce((s, x) => s + x, 0) || 1;
                const ratio = Math.round((amount / totalSpent) * 100);
                
                const catInfo: Record<string, { label: string; color: string; border: string }> = {
                  food: { label: 'Dining & Food Services', color: 'bg-primary', border: 'border-primary' },
                  academic: { label: 'Tuition Accessories & Textbooks', color: 'bg-secondary', border: 'border-secondary' },
                  social: { label: 'Recreational & Social Extra', color: 'bg-tertiary-fixed-dim text-on-surface', border: 'border-tertiary-fixed-dim' },
                  supplies: { label: 'Technical Board supplies', color: 'bg-primary-fixed-dim text-on-surface-variant', border: 'border-primary-fixed-dim' },
                  rent: { label: 'Off-campus Lodging Boarding', color: 'bg-error-text', border: 'border-error-text' },
                };

                const details = catInfo[cat] || { label: cat, color: 'bg-neutral-500', border: 'border-neutral-500' };

                return (
                  <div key={cat} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-on-surface-variant">{details.label}</span>
                      <span className="font-extrabold text-on-surface">₦{amount.toLocaleString()} ({ratio}%)</span>
                    </div>
                    
                    <div className="w-full bg-surface-container h-3.5 rounded-full border border-outline-variant/60 overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${details.color} transition-all duration-300`}
                        style={{ width: `${ratio}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant/60 mt-6 text-center">
            <p className="text-[10px] font-semibold text-outline">Allowance limit indicators trigger real-time color warnings.</p>
          </div>
        </section>

        {/* Tuition & Academic Fees Installment payment schedule logs */}
        <section className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-outline-variant/50 mb-4">
              <ShoppingCart className="w-5 h-5 text-secondary" />
              <h3 className="text-sm font-extrabold text-on-surface">Compulsory Fee Schedule</h3>
            </div>

            <p className="text-xs text-on-surface-variant font-medium mb-6 leading-relaxed">
              Keep track of official installment deadlines. Toggle states to approve payment, reducing buffer instantly.
            </p>

            <div className="space-y-3.5">
              {tuition.map((fee) => (
                <div key={fee.id} className="p-3.5 bg-surface border border-outline-variant hover:border-primary transition-all rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                  <div className="space-y-1 flex-1">
                    <h4 className="text-xs font-extrabold text-on-surface leading-snug">{fee.title}</h4>
                    <p className="text-[10px] text-outline font-semibold">Due by: {fee.dueDate}</p>
                  </div>
                  
                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-2 sm:pt-0 border-t border-outline-variant/30 sm:border-t-0">
                    <span className="text-xs font-extrabold text-on-surface font-mono">₦{fee.amount.toLocaleString()}</span>
                    <button  
                      onClick={() => onToggleTuitionPayment(fee.id)}
                      className={`px-3 py-1.5 rounded-xl text-[10px] font-extrabold cursor-pointer border select-none transition-all ${
                        fee.status === 'paid'
                          ? 'bg-secondary-container text-on-secondary-container border-secondary-container'
                          : 'bg-primary text-on-primary border-primary hover:bg-primary-hover'
                      }`}
                    >
                      {fee.status === 'paid' ? 'PAID ✓' : 'PAY NOW'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant/60 mt-4 text-center">
            <p className="text-[10px] font-semibold text-outline">Payments are simulated through secure mock-wallet balances.</p>
          </div>
        </section>

      </div>

      {/* Dynamic Spent history Ledger stream with search trigger filters */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
        
        {/* Table header control block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-outline-variant/60 mb-4 font-sans">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-extrabold text-on-surface">Recent Transaction Logs</h3>
          </div>

          {/* Search dynamic box */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2 text-outline w-4 h-4" />
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter transactions..."
              className="w-full h-8 pl-9 pr-4 bg-surface border border-outline-variant rounded-lg text-xs font-semibold outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Spent list */}
        <div className="overflow-x-auto">
          {/* Desktop structured table */}
          <table className="w-full text-left border-collapse text-xs font-semibold hidden md:table">
            <thead>
              <tr className="border-b border-outline-variant text-outline">
                <th className="py-2.5 font-bold uppercase tracking-wider">Description</th>
                <th className="py-2.5 font-bold uppercase tracking-wider">Category</th>
                <th className="py-2.5 text-center font-bold uppercase tracking-wider">Date</th>
                <th className="py-2.5 text-right font-bold uppercase tracking-wider">Amount</th>
                <th className="py-2.5 text-right font-bold uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {filteredExpenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-surface-container-low transition-colors group">
                  <td className="py-3">
                    <p className="font-extrabold text-on-surface">{exp.description}</p>
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 bg-surface-container border border-outline-variant rounded-full text-[10px] font-bold text-on-surface-variant capitalize">
                      {exp.category}
                    </span>
                  </td>
                  <td className="py-3 text-center text-outline font-semibold">{exp.date}</td>
                  <td className="py-3 text-right">
                    <span className={`font-black font-mono ${exp.type === 'expense' ? 'text-error-text' : 'text-secondary'}`}>
                      {exp.type === 'expense' ? '-' : '+'}₦{exp.amount.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    {exp.type === 'expense' ? (
                      <button 
                        onClick={() => onDeleteExpense(exp.id)}
                        className="p-1 px-2.5 text-error-text hover:bg-error-container/40 rounded-lg text-[10px] font-bold border border-error/10 hover:border-error/20 cursor-pointer select-none"
                      >
                        Delete
                      </button>
                    ) : (
                      <span className="text-[10px] text-secondary font-bold mr-2 uppercase">Earned</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile custom card list (visible under md width) */}
          <div className="md:hidden space-y-3.5">
            {filteredExpenses.map((exp) => (
              <div key={exp.id} className="p-4 bg-surface border border-outline-variant rounded-xl space-y-3">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="font-extrabold text-on-surface text-xs leading-snug">{exp.description}</h4>
                    <p className="text-[10px] text-outline font-semibold mt-1">{exp.date}</p>
                  </div>
                  <span className={`font-black font-mono text-xs shrink-0 ${exp.type === 'expense' ? 'text-error-text' : 'text-secondary'}`}>
                    {exp.type === 'expense' ? '-' : '+'}₦{exp.amount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2.5 border-t border-outline-variant/30">
                  <span className="px-2 py-0.5 bg-surface-container border border-outline-variant rounded-full text-[10px] font-bold text-on-surface-variant capitalize">
                    {exp.category}
                  </span>
                  {exp.type === 'expense' ? (
                    <button 
                      onClick={() => onDeleteExpense(exp.id)}
                      className="px-2.5 py-1 text-error-text bg-error-container/10 border border-error-container/30 hover:bg-error-container/35 rounded-lg text-[10px] font-extrabold cursor-pointer select-none"
                    >
                      Delete
                    </button>
                  ) : (
                    <span className="text-[10px] text-secondary font-extrabold uppercase">Earned</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredExpenses.length === 0 && (
            <div className="py-8 text-center text-outline">
              <AlertCircle className="w-10 h-10 text-outline mx-auto mb-2" />
              <p className="text-xs font-bold font-sans">No transactions match your search keyword filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* OVERLAY ADDING TRANSACTION MODAL */}
      {showLogModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 sm:p-6 overflow-y-auto">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in text-on-surface font-sans my-auto max-h-[90vh] flex flex-col">
            
            {/* Modal Heading header */}
            <div className="p-5 border-b border-outline-variant flex items-center justify-between bg-surface-container-low shrink-0">
              <div className="flex items-center gap-2">
                <CircleDollarSign className="w-5 h-5 text-primary" />
                <h3 className="text-base font-bold text-on-surface">Log Study Spending</h3>
              </div>
              <button 
                onClick={() => setShowLogModal(false)}
                className="text-outline hover:text-on-surface cursor-pointer text-base p-1.5"
              >
                ✕
              </button>
            </div>

            {/* Modal input Form */}
            <form onSubmit={handleExpenseSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[60vh] flex-grow">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-outline uppercase tracking-wider">Item Label Description</label>
                <input 
                  type="text" 
                  value={expenseDescription}
                  onChange={(e) => setExpenseDescription(e.target.value)}
                  placeholder="e.g. Algorithms textbook, College lunch..."
                  required
                  className="w-full h-11 px-4 bg-surface border border-outline-variant rounded-xl text-xs font-semibold outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-outline uppercase tracking-wider">Spending Category</label>
                  <select 
                    value={expenseCategory}
                    onChange={(e) => setExpenseCategory(e.target.value as any)}
                    className="w-full h-11 px-3 bg-surface border border-outline-variant rounded-xl text-xs font-bold outline-none text-on-surface"
                  >
                    <option value="food">Dining &amp; Food</option>
                    <option value="academic">Books/Academics</option>
                    <option value="social">Recreation</option>
                    <option value="supplies">Course materials</option>
                    <option value="rent">Rent/Lodging</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-outline uppercase tracking-wider">Amount (₦)</label>
                  <input 
                    type="number" 
                    step="1"
                    min="1"
                    required
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(e.target.value)}
                    placeholder="1500"
                    className="w-full h-11 px-4 bg-surface border border-outline-variant rounded-xl text-xs font-black font-mono outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant flex items-center justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowLogModal(false)}
                  className="px-4 py-2 border border-outline-variant rounded-xl text-xs font-semibold hover:bg-surface-container text-on-surface-variant transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-bold hover:bg-primary-hover active:scale-95 transition-all shadow-sm cursor-pointer"
                >
                  Append Expense Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
