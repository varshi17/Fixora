import React, { useRef, useState } from 'react';
import {
  Camera,
  Upload,
  Trash2,
  RefreshCw,
  Plus,
  AlertCircle,
  CheckCircle2,
  Image as ImageIcon,
  Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function IssueImageUploader({
  photos = [],
  onAddPhoto,
  onRemovePhoto,
  onReplacePhoto,
  isDesktop
}) {
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const replaceIndexRef = useRef(null);
  const [errorMsg, setErrorMsg] = useState('');

  const validateAndProcessFile = (file, isReplace = false) => {
    setErrorMsg('');

    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      const err = 'Invalid file format. Please upload a JPEG, PNG, or WebP photograph.';
      setErrorMsg(err);
      toast.error(err);
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      const err = `File size (${(file.size / (1024 * 1024)).toFixed(1)}MB) exceeds the 10MB limit.`;
      setErrorMsg(err);
      toast.error(err);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      if (isReplace && replaceIndexRef.current !== null) {
        onReplacePhoto(replaceIndexRef.current, dataUrl);
        replaceIndexRef.current = null;
        toast.success('Updated photograph');
      } else {
        onAddPhoto(dataUrl);
        toast.success(`Photograph added (${photos.length + 1}/3)`);
      }
    };
    reader.onerror = () => {
      setErrorMsg('Failed to read image file. Please try another photo.');
      toast.error('Image upload failed');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    validateAndProcessFile(file, replaceIndexRef.current !== null);
    e.target.value = '';
  };

  const triggerReplace = (index) => {
    replaceIndexRef.current = index;
    fileInputRef.current?.click();
  };

  const hasPhotos = photos.length > 0;
  const canAddMore = photos.length < 3;

  return (
    <div className="space-y-4">
      {/* Upload Error Banner */}
      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Hidden File Inputs */}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      {!isDesktop && (
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="environment"
          ref={cameraInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      )}

      {/* When No Photos Uploaded Yet */}
      {!hasPhotos && (
        <div>
          {isDesktop ? (
            /* Desktop View: Dedicated File Upload */
            <div
              onClick={() => {
                replaceIndexRef.current = null;
                fileInputRef.current?.click();
              }}
              className="flex flex-col items-center justify-center p-8 sm:p-12 rounded-2xl border-2 border-dashed border-primary-400 bg-primary-50/40 dark:bg-primary-950/20 hover:bg-primary-50 dark:hover:bg-primary-950/40 cursor-pointer transition text-center space-y-3.5 group shadow-xs select-none"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
                <Upload className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  Upload Problem Photograph <span className="text-rose-500">*</span>
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  Click to browse or drop an image file (JPEG, PNG, WebP up to 10MB)
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-primary-600 dark:text-primary-400 shadow-xs">
                Browse Photo from Computer
              </span>
            </div>
          ) : (
            /* Mobile View: 2-column options (Camera & Gallery) */
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {/* Direct Camera Button */}
              <div
                onClick={() => {
                  replaceIndexRef.current = null;
                  cameraInputRef.current?.click();
                }}
                className="flex flex-col items-center justify-center p-4 sm:p-6 rounded-2xl border-2 border-dashed border-primary-400 bg-primary-50/50 dark:bg-primary-950/20 hover:bg-primary-50 dark:hover:bg-primary-950/40 cursor-pointer transition text-center space-y-2 group select-none min-h-[120px]"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
                  <Camera className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-primary-900 dark:text-primary-200">
                    Open Camera <span className="text-rose-500">*</span>
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-primary-700 dark:text-primary-400 mt-0.5">
                    Live camera photo
                  </p>
                </div>
              </div>

              {/* Upload from Gallery Button */}
              <div
                onClick={() => {
                  replaceIndexRef.current = null;
                  fileInputRef.current?.click();
                }}
                className="flex flex-col items-center justify-center p-4 sm:p-6 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/80 cursor-pointer transition text-center space-y-2 group select-none min-h-[120px]"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Upload className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                    From Gallery
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Select existing image
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Quick Demo Sample Photo Fallback */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => {
                const sample = 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=80';
                onAddPhoto(sample);
                toast.success('Loaded test road damage photo for demo verification');
              }}
              className="text-xs text-primary-600 dark:text-primary-400 hover:underline font-semibold"
            >
              Testing without a photo file? Load sample road damage photo &rarr;
            </button>
          </div>
        </div>
      )}

      {/* Uploaded Photos Grid & Actions */}
      {hasPhotos && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>{photos.length} Photo{photos.length > 1 ? 's' : ''} Attached</span>
            </div>
            <span className="text-slate-400 dark:text-slate-500 text-[11px]">
              Max 3 photographs
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
            {photos.map((url, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 bg-slate-900 group shadow-xs flex flex-col justify-between"
              >
                <div className="relative w-full h-32 sm:h-44 bg-slate-950">
                  <img
                    src={url}
                    alt={`Civic hazard evidence ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {/* Primary Tag */}
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold border border-white/20">
                    {idx === 0 ? 'Primary' : `#${idx + 1}`}
                  </div>
                </div>

                {/* Mobile Always-Visible / Desktop Hover Action Bar */}
                <div className="p-1.5 sm:p-2 bg-white dark:bg-[#111827] flex items-center justify-between gap-1 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => triggerReplace(idx)}
                    className="flex-1 py-1 px-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] sm:text-xs font-bold transition flex items-center justify-center gap-1"
                    title="Replace this photo"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Replace</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemovePhoto(idx)}
                    className="py-1 px-2 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900 text-rose-600 dark:text-rose-400 text-[10px] sm:text-xs font-bold transition flex items-center justify-center gap-1"
                    title="Remove photo"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}

            {/* Add More Photo Card (if < 3) */}
            {canAddMore && (
              <button
                type="button"
                onClick={() => {
                  replaceIndexRef.current = null;
                  fileInputRef.current?.click();
                }}
                className="h-auto min-h-[140px] sm:min-h-[180px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-800/60 flex flex-col items-center justify-center gap-1.5 p-3 text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition select-none"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-[11px] sm:text-xs font-bold">Add Photo</span>
                <span className="text-[9px] sm:text-[10px] text-slate-400">({3 - photos.length} left)</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
