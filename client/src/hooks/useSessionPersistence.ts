import { useEffect, useState } from 'react';
import { saveSessionData, loadSessionData } from '@/protocols/PerformanceAndStorage';

/**
 * 💾 Hook para persistencia automática de datos en localStorage
 */
export function useSessionPersistence<T>(initialData: T, storageKey: string = 'doctor_plan_session') {
  const [data, setData] = useState<T>(() => {
    const saved = loadSessionData();
    return saved || initialData;
  });

  useEffect(() => {
    saveSessionData(data);
  }, [data]);

  return [data, setData] as const;
}

/**
 * 🔄 Hook para sincronización entre pestañas
 */
export function useSessionSync<T>(initialData: T) {
  const [data, setData] = useState<T>(initialData);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'doctor_plan_session_data' && e.newValue) {
        try {
          const newData = JSON.parse(e.newValue);
          setData(newData.data);
        } catch (error) {
          console.error('Error syncing session:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return data;
}
