import { useState, useEffect, useCallback } from 'react';
import { checkHealth } from '../api/chat';
import type { ApiStatus, HealthResponse } from '../types/chat';

export function useApiHealth() {
  const [status, setStatus] = useState<ApiStatus>('checking');
  const [health, setHealth] = useState<HealthResponse | null>(null);

  const check = useCallback(async () => {
    try {
      const data = await checkHealth();
      setHealth(data);
      setStatus('online');
    } catch {
      setStatus('offline');
      setHealth(null);
    }
  }, []);

  useEffect(() => {
    check();
    const interval = setInterval(check, 30_000);
    return () => clearInterval(interval);
  }, [check]);

  return { status, health, refetch: check };
}
