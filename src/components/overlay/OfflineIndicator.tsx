import React, { useState, useEffect } from 'react';
import { OFFLINE_CONFIG } from '@/config/offline';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    if (!OFFLINE_CONFIG.showOfflineIndicator) return;

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!OFFLINE_CONFIG.showOfflineIndicator) {
    return null;
  }

  if (isOnline) {
    return null;
  }

  return (
    <div style={{
      position: 'absolute',
      top: '10px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(255, 152, 0, 0.95)',
      color: 'white',
      padding: '12px 24px',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
      zIndex: 10000,
      fontSize: '14px',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      maxWidth: '400px',
    }}>
      <span style={{ fontSize: '18px' }}>📡</span>
      <span>Offline Mode - Using Local Data</span>
    </div>
  );
};

export default OfflineIndicator;
