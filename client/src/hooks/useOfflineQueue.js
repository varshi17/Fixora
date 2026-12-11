import { useState, useEffect, useCallback } from 'react';
import { getOfflineReports, removeOfflineReport } from '../utils/offlineQueue';
import { issueApi } from '../api/issueApi';
import toast from 'react-hot-toast';

export function useOfflineQueue() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [queuedReports, setQueuedReports] = useState([]);
  const [isSyncing, setIsSyncing] = useState(false);

  const loadQueue = useCallback(async () => {
    try {
      const reports = await getOfflineReports();
      setQueuedReports(reports);
    } catch (err) {
      console.error('Error loading offline queue:', err);
    }
  }, []);

  const syncQueue = useCallback(async () => {
    if (!navigator.onLine || isSyncing) return;
    try {
      const reports = await getOfflineReports();
      if (reports.length === 0) return;

      setIsSyncing(true);
      toast.loading(`Syncing ${reports.length} offline report(s)...`, { id: 'sync-toast' });

      for (const report of reports) {
        try {
          await issueApi.createIssue(report);
          await removeOfflineReport(report.tempId);
        } catch (e) {
          console.error('Failed to sync item:', report.tempId, e);
        }
      }

      await loadQueue();
      toast.success('All offline reports synced successfully!', { id: 'sync-toast' });
    } catch (err) {
      console.error('Sync failed:', err);
      toast.error('Sync failed. Will retry when connection improves.', { id: 'sync-toast' });
    } finally {
      setIsSyncing(false);
    }
  }, [isSyncing, loadQueue]);

  useEffect(() => {
    loadQueue();

    const handleOnline = () => {
      setIsOnline(true);
      toast.success('Internet connection restored!');
      syncQueue();
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.error('You are offline. Reports will be queued locally.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [loadQueue, syncQueue]);

  return {
    isOnline,
    queuedReports,
    queuedCount: queuedReports.length,
    isSyncing,
    refreshQueue: loadQueue,
    syncNow: syncQueue
  };
}
