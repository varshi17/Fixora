import React, { useState } from 'react';
import { useVoiceInput } from '../../hooks/useVoiceInput';
import { SPEECH_LANGUAGES } from '../../utils/constants';
import { Mic, MicOff, Globe, AlertCircle } from 'lucide-react';

export function VoiceInput({ onTranscriptResult, className = '' }) {
  const [selectedLang, setSelectedLang] = useState('en-IN');
  const {
    isListening,
    transcript,
    error,
    isSupported,
    startListening,
    stopListening,
    resetTranscript
  } = useVoiceInput({
    lang: selectedLang,
    onTranscriptChange: (text) => {
      if (onTranscriptResult) onTranscriptResult(text);
    }
  });

  const toggleRecording = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
          <span>Speech Recognition Language</span>
        </label>

        {/* Language selector */}
        <select
          value={selectedLang}
          onChange={(e) => setSelectedLang(e.target.value)}
          disabled={isListening}
          className="text-xs bg-slate-100 dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-lg px-2.5 py-1 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-primary-500"
        >
          {SPEECH_LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      {/* Voice Trigger Bar */}
      <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80">
        <button
          type="button"
          onClick={toggleRecording}
          className={`relative p-3 rounded-full transition-all duration-300 shadow-sm ${
            isListening
              ? 'bg-red-500 text-white animate-pulse ring-4 ring-red-200 dark:ring-red-950'
              : 'bg-primary-600 hover:bg-primary-700 text-white'
          }`}
          title={isListening ? 'Stop listening' : 'Start voice description'}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
            {isListening ? (
              <span className="text-red-600 dark:text-red-400 font-semibold animate-pulse">
                Listening in {SPEECH_LANGUAGES.find((l) => l.code === selectedLang)?.label}... Speak naturally.
              </span>
            ) : (
              'Tap microphone to record details by voice'
            )}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {transcript || 'Supports English, Hindi, Punjabi, Telugu, Tamil, and more'}
          </p>
        </div>

        {transcript && (
          <button
            type="button"
            onClick={resetTranscript}
            className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 underline"
          >
            Clear
          </button>
        )}
      </div>

      {!isSupported && (
        <p className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Speech API not supported in this browser; please enter text description below.</span>
        </p>
      )}

      {error && (
        <p className="text-xs text-rose-500 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Microphone issue: {error}. Check permissions.</span>
        </p>
      )}
    </div>
  );
}
