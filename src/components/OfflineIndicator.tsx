import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-50 flex items-center justify-center sm:justify-start gap-2 rounded-xl bg-amber-500 px-3.5 py-2.5 text-xs font-bold text-stone-950 shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>دۆخی بێ ئینتەرنێت — یاری ب تەواوی کار دکەت</span>
    </div>
  );
};
