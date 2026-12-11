import React from 'react';
import { useOfflineQueue } from '../../hooks/useOfflineQueue';
import { WifiOff, RefreshCw } from 'lucide-react';

export function OfflineBanner() {
  const { isOnline, queuedCount, isSyncing, syncNow } = useOfflineQueue();

  if (isOnline && queuedCount === 0) return null;

  return (
    <div className="w-full bg-amber-500 text-slate-950 px-4 py-2 text-xs sm:text-sm font-semibold flex items-center justify-between sticky top-0 z-40 shadow-sm">
      <div className="flex items-center gap-2">
        <WifiOff className="w-4 h-4 shrink-0" />
        <span>
          {!isOnline
            ? `You are offline. ${queuedCount > 0 ? `${queuedCount} report(s) queued locally.` : 'Reports will sync once online.'}`
            : `${queuedCount} report(s) waiting to sync.`}
        </span>
      </div>
      {isOnline && queuedCount > 0 && (
        <button
          onClick={syncNow}
          disabled={isSyncing}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 hover:bg-white text-slate-900 rounded-lg text-xs font-bold transition shadow-sm"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
          <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
        </button>
      )}
    </div>
  );
}
