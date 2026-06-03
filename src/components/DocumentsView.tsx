/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Folder, FileText, Upload, Trash2, ArrowRight, Server, Cloud, Heart, Share2, Search, PlusCircle } from 'lucide-react';
import { CourseFolder, RecentMaterial, SharedItem } from '../types';

interface DocumentsViewProps {
  folders: CourseFolder[];
  materials: RecentMaterial[];
  shared: SharedItem[];
  onUploadMaterial: (folderId: string, name: string, size: string, type: string) => void;
  onDeleteMaterial: (id: string) => void;
  onAddFolder: (name: string, colorClass: string, bgClass: string) => void;
  tier?: 'free' | 'basic' | 'premium';
  onNavigate: (view: 'landing' | 'login' | 'register' | 'dashboard' | 'progress' | 'expenses' | 'calendar' | 'documents' | 'payment' | 'admin') => void;
}

export default function DocumentsView({ 
  folders, 
  materials, 
  shared,
  onUploadMaterial,
  onDeleteMaterial,
  onAddFolder,
  tier = 'free',
  onNavigate
}: DocumentsViewProps) {
  
  // States of Active select Folder and uploader controls
  const [selectedFolderId, setSelectedFolderId] = useState(folders[0]?.id || 'f1');
  const [newMaterialName, setNewMaterialName] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [docSearch, setDocSearch] = useState('');
  const [uploadError, setUploadError] = useState('');

  // Folder creation state controllers
  const [showAddFolderModal, setShowAddFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedStyleIndex, setSelectedStyleIndex] = useState(0);

  const stylePresets = [
    { color: 'text-primary', bg: 'bg-primary/10', name: 'Premium Blue' },
    { color: 'text-secondary', bg: 'bg-secondary/10', name: 'Teal/Green' },
    { color: 'text-tertiary', bg: 'bg-tertiary-fixed-dim/20', name: 'Warm Amber' },
    { color: 'text-error', bg: 'bg-error-container', name: 'Critical Red font' },
  ];

  const handleCreateFolderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    const preset = stylePresets[selectedStyleIndex];
    onAddFolder(newFolderName.trim(), preset.color, preset.bg);
    setNewFolderName('');
    setShowAddFolderModal(false);
  };

  // Handle fake file drop triggers
  const handleFakeUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMaterialName.trim()) return;
    
    if (isLimitReached) {
      setUploadError(`Storage limit exceeded! You are using ${totalStorageUsedMB.toFixed(1)} MB of your ${limitLabelShort} limit.`);
      return;
    }
    
    setUploadError('');
    // File upload generator
    const types = ['PDF Document', 'Powerpoint Presentation', 'Word Document', 'Image File'];
    const fakeType = types[Math.floor(Math.random() * types.length)];
    const sizes = ['1.2 MB', '4.5 MB', '12.1 MB', '2.8 MB'];
    const fakeSize = sizes[Math.floor(Math.random() * sizes.length)];

    onUploadMaterial(selectedFolderId, newMaterialName.trim() + '.pdf', fakeSize, fakeType);
    setNewMaterialName('');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (isLimitReached) {
      setUploadError(`Storage limit exceeded! Upload blocked.`);
      return;
    }
    
    setUploadError('');
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const droppedFile = files[0];
      const formatBytes = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const _sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + _sizes[i];
      };
      
      onUploadMaterial(
        selectedFolderId, 
        droppedFile.name, 
        formatBytes(droppedFile.size), 
        droppedFile.type || 'Academic Doc'
      );
    }
  };

  const filteredMaterials = materials
    .filter(m => m.folderId === selectedFolderId)
    .filter(m => m.name.toLowerCase().includes(docSearch.toLowerCase()));

  const selectedFolder = folders.find(f => f.id === selectedFolderId);

  // Storage computation in MB
  const totalStorageUsedMB = parseFloat(
    materials.reduce((sum, m) => {
      const sizeStr = m.size || "0 KB";
      const val = parseFloat(sizeStr) || 0;
      if (sizeStr.toLowerCase().includes('kb')) {
        return sum + (val / 1024);
      }
      return sum + val;
    }, 0).toFixed(2)
  );

  const getLimitAndName = (tUser: 'free' | 'basic' | 'premium') => {
    switch (tUser) {
      case 'premium': return { limit: 5120, label: '5.0 GB limit (Premium)', labelShort: '5.0 GB' };
      case 'basic': return { limit: 2048, label: '2.0 GB limit (Basic Plan)', labelShort: '2.0 GB' };
      default: return { limit: 500, label: '500 MB limit (Free Tier)', labelShort: '500 MB' };
    }
  };

  const { limit: limitMB, label: limitLabel, labelShort: limitLabelShort } = getLimitAndName(tier);
  const percentUsed = Math.min(100, Math.round((totalStorageUsedMB / limitMB) * 100));
  const isLimitReached = totalStorageUsedMB >= limitMB;

  const totalFilesCount = folders.reduce((sum, f) => sum + f.fileCount, 0);

  return (
    <div className="space-y-8 animate-fade-in font-sans text-on-surface">
      
      {/* View Title */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-on-surface tracking-tight">Documents Academic Hub</h2>
          <p className="text-xs font-semibold text-outline">Access course folders, syllabi guides, and collaborator shares.</p>
        </div>
      </section>

      {/* Storage stats banner */}
      <section className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cloud className="w-5 h-5 text-primary animate-pulse" />
              <h3 className="text-sm font-extrabold text-on-surface">Secure Up-Grade Cloud Storage</h3>
            </div>
            <span className="text-[10px] uppercase font-black tracking-wider px-2 py-0.5 roundedbg bg-primary/10 text-primary">
              Active Tier: {tier.toUpperCase()}
            </span>
          </div>
          
          <div className="space-y-1.5">
            <div className="flex justify-between items-end text-[11px] font-bold text-outline">
              <span>STORAGE CAPS CAPACITY</span>
              <span className="text-on-surface">
                {totalStorageUsedMB >= 1024 
                  ? `${(totalStorageUsedMB / 1024).toFixed(2)} GB` 
                  : `${totalStorageUsedMB.toFixed(1)} MB`
                } Used / {limitLabelShort} ({percentUsed}% Used)
              </span>
            </div>
            
            <div className="w-full bg-surface-container-lowest h-3.5 rounded-full border border-outline-variant overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all ${
                  percentUsed > 90 ? 'bg-error' : (percentUsed > 70 ? 'bg-amber-500' : 'bg-primary')
                }`}
                style={{ width: `${percentUsed}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3 justify-center">
          {tier !== 'premium' && (
            <button
              onClick={() => onNavigate('payment')}
              className="w-full py-2 bg-primary text-on-primary hover:bg-primary-hover rounded-xl text-xs font-black shadow-sm transition-all cursor-pointer select-none text-center"
            >
              🚀 Upgrade Storage Limit
            </button>
          )}
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="p-2 bg-surface-container-lowest border border-outline-variant rounded-xl">
              <p className="text-[8px] font-bold text-outline leading-none uppercase">Total files</p>
              <p className="text-xs font-extrabold text-primary mt-1">{totalFilesCount} Files</p>
            </div>
            <div className="p-2 bg-surface-container-lowest border border-outline-variant rounded-xl">
              <p className="text-[8px] font-bold text-outline leading-none uppercase">Directories</p>
              <p className="text-xs font-extrabold text-primary mt-1">{folders.length} Folders</p>
            </div>
          </div>
        </div>
      </section>

      {/* Folders Layout directory slider */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold text-outline uppercase tracking-widest">Interactive Academic Folders</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {folders.map((folder) => {
            const isSelected = selectedFolderId === folder.id;
            return (
              <div 
                key={folder.id}
                onClick={() => setSelectedFolderId(folder.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer relative group flex justify-between items-start shadow-sm ${
                  isSelected 
                    ? `bg-surface-container border-2 ${folder.colorClass.replace('text-', 'border-')}` 
                    : 'bg-surface-container-lowest border-outline-variant hover:border-primary'
                }`}
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${folder.bgClass} ${folder.colorClass}`}>
                    <Folder className="w-5.5 h-5.5" />
                  </div>
                  <h4 className="text-xs font-black text-on-surface leading-tight tracking-tight group-hover:text-primary transition-colors max-w-[150px] truncate">
                    {folder.name}
                  </h4>
                  <p className="text-[10px] text-outline font-semibold mt-1.5">{folder.fileCount} Documents • {folder.size}</p>
                </div>
                
                {isSelected && (
                  <span className={`w-2 h-2 rounded-full absolute top-5 right-5 ${folder.colorClass.replace('text-', 'bg-')}`}></span>
                )}
              </div>
            );
          })}

          {/* New Dynamic Folder Creation Trigger Card */}
          <div 
            onClick={() => setShowAddFolderModal(true)}
            className="p-5 rounded-2xl border border-dashed border-outline-variant hover:border-primary bg-surface hover:bg-surface-container-low transition-all cursor-pointer flex flex-col justify-center items-center text-center group min-h-[140px]"
          >
            <div className="w-10 h-10 rounded-full bg-primary/5 group-hover:bg-primary/10 flex items-center justify-center text-primary transition-all mb-2">
              <PlusCircle className="w-5 h-5" />
            </div>
            <span className="text-xs font-black text-on-surface group-hover:text-primary transition-colors">Create Folder</span>
            <p className="text-[9px] text-outline font-semibold mt-1">Add custom course category</p>
          </div>
        </div>
      </section>

      {/* Grid: Direct Course files & drag-drop simulated uploader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Direct files grid slider list */}
        <section className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-outline-variant/50 mb-4 gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <h3 className="text-sm font-extrabold text-on-surface">📁 {selectedFolder ? selectedFolder.name : 'Folder Content'}</h3>
              </div>
              
              {/* Search local docs */}
              <div className="relative w-full sm:w-48">
                <Search className="absolute left-2.5 top-1.5 text-outline w-3.5 h-3.5" />
                <input 
                  value={docSearch}
                  onChange={(e) => setDocSearch(e.target.value)}
                  placeholder="Filter folder docs..."
                  className="w-full h-7 pl-8 pr-2 bg-surface border border-outline-variant rounded-md text-[10px] font-semibold outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1">
              {filteredMaterials.map((doc) => (
                <div key={doc.id} className="p-3 bg-surface border border-outline-variant hover:border-primary rounded-xl flex items-center justify-between gap-4 transition-all">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 leading-tight">
                      <h4 className="text-xs font-extrabold text-on-surface truncate pr-2" title={doc.name}>
                        {doc.name}
                      </h4>
                      <p className="text-[9.5px] text-outline font-semibold mt-0.5">{doc.type} • {doc.size}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[9px] font-semibold text-outline">{doc.dateModified}</span>
                    <button 
                      onClick={() => onDeleteMaterial(doc.id)}
                      className="text-outline hover:text-error hover:bg-error-container/20 p-1.5 rounded-lg transition-colors cursor-pointer"
                      title="Decompile and purge"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {filteredMaterials.length === 0 && (
                <div className="py-12 text-center text-outline text-xs">
                  No files inside this academic folder.
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant mt-4 text-center">
            <p className="text-[10px] font-semibold text-outline">Purging materials resets associated folders counts instantly.</p>
          </div>
        </section>

        {/* Drag-and-drop simulated file uploader banner */}
        <section className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-outline-variant/60 mb-4">
              <Upload className="w-5 h-5 text-secondary" />
              <h3 className="text-sm font-extrabold text-on-surface">Lecture Material Upload</h3>
            </div>

            <p className="text-xs text-on-surface-variant font-medium mb-4 leading-relaxed">
              Drop lecture files or syllabus directly below to commit them securely to the cloud. Currently saving in: <span className="font-extrabold text-primary">{selectedFolder?.name}</span>
            </p>

            {uploadError && (
              <div id="upload-error-alert" className="p-3 mb-4 text-xs font-semibold text-error bg-error/10 border border-error/20 rounded-lg animate-fade-in text-red-600">
                ⚠️ {uploadError}
              </div>
            )}

            {/* Drag drop zone bounds */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`p-6 border-2 border-dashed rounded-xl text-center select-none cursor-pointer transition-all ${
                isLimitReached ? 'border-outline-variant bg-neutral-100 opacity-60 cursor-not-allowed' :
                isDragOver 
                  ? 'border-primary bg-primary-fixed' 
                  : 'border-outline-variant bg-surface'
              }`}
            >
              <Upload className="w-10 h-10 text-outline mx-auto mb-2 animate-bounce" />
              <p className="text-xs font-extrabold text-on-surface leading-normal">
                {isLimitReached ? 'Storage limit full' : 'Drag and drop file here'}
              </p>
              <p className="text-[10px] text-outline font-semibold mt-1">Accepting PDF, PPTX up to 45 MB</p>
            </div>

            {/* Simulated text title submission input */}
            <form onSubmit={handleFakeUpload} className="space-y-2 mt-4">
              <input 
                value={newMaterialName}
                onChange={(e) => setNewMaterialName(e.target.value)}
                disabled={isLimitReached}
                placeholder={isLimitReached ? "Storage Limit Exceeded (Upgrade below)" : "Alternative name typing upload..."}
                className="w-full h-9 px-3 bg-surface border border-outline-variant rounded-lg text-xs font-semibold outline-none focus:border-primary disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={isLimitReached}
                className="w-full h-9 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-hover disabled:bg-neutral-300 disabled:text-neutral-500 transition-colors shadow-sm cursor-pointer"
              >
                Upload Document
              </button>
            </form>
          </div>

          <div className="pt-3 border-t border-outline-variant mt-3 text-center">
            <p className="text-[10px] font-semibold text-outline">Synchronized under high density cloud standards.</p>
          </div>
        </section>

      </div>

      {/* Shared Space items slider timeline */}
      <section className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 shadow-sm">
        <h3 className="text-xs font-extrabold text-outline uppercase tracking-widest mb-4">Shared Workspace updates</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {shared.map((collab) => (
            <div key={collab.id} className="p-4 bg-surface-container-lowest border border-outline-variant rounded-xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img 
                  src={collab.ownerAvatar} 
                  alt={collab.ownerName} 
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-outline-variant"
                />
                <div>
                  <h4 className="text-xs font-black text-on-surface">{collab.itemName}</h4>
                  <p className="text-[10px] text-outline font-semibold mt-0.5">Uploaded by: {collab.ownerName}</p>
                </div>
              </div>

              <button 
                onClick={() => {
                  if (isLimitReached) {
                    setUploadError("Storage limit reached! Upgrade your plan to clone files.");
                    return;
                  }
                  setUploadError('');
                  onUploadMaterial(selectedFolderId, collab.itemName, '2.1 MB', 'Collaborative Share');
                }}
                className="px-2.5 py-1.5 bg-primary-container text-on-primary-container hover:bg-primary text-[10px] font-black rounded-lg transition-colors cursor-pointer select-none"
                title="Cloning file back to my folder"
              >
                SAVE COPY
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CREATE NEW ACADEMIC FOLDER MODAL */}
      {showAddFolderModal && (
        <div className="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-3xl w-full max-w-md shadow-2xl p-6 space-y-6 animate-scale-up text-on-surface">
            <div className="flex justify-between items-center pb-2 border-b border-outline-variant/60">
              <h3 className="text-sm font-black uppercase tracking-wider text-primary">Create Course Folder</h3>
              <button 
                type="button"
                onClick={() => setShowAddFolderModal(false)}
                className="text-outline hover:text-on-surface cursor-pointer text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateFolderSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Folder Category Name</label>
                <input 
                  type="text"
                  required
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="e.g., Advanced Database Systems"
                  className="w-full h-10 px-3 bg-surface border border-outline-variant rounded-xl text-xs font-semibold outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Design Style Theme Preset</label>
                <div className="grid grid-cols-2 gap-2">
                  {stylePresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedStyleIndex(idx)}
                      className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer transition-all text-left ${
                        selectedStyleIndex === idx 
                          ? 'border-primary bg-primary/5 font-black text-primary' 
                          : 'border-outline-variant bg-surface hover:bg-surface-container-low font-semibold text-outline'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full ${preset.color.replace('text-', 'bg-')}`}></span>
                      <span className="text-[10px] truncate">{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddFolderModal(false)}
                  className="px-4 py-2 bg-surface text-outline hover:text-on-surface hover:bg-surface-container border border-outline-variant rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-primary text-on-primary hover:bg-primary-hover rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer"
                >
                  Create Folder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
