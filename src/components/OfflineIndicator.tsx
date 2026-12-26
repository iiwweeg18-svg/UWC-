import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import type { Lang } from '../types';

interface Props {
  lang: Lang;
}

export function OfflineIndicator({ lang }: Props) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-5 start-4 z-50 flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-950/95 px-3.5 py-2 text-xs font-medium text-amber-100 shadow-lg"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        {lang === 'ar'
          ? 'وضع عدم الاتصال — يتم استخدام البيانات المحفوظة محلياً.'
          : 'Offline mode — showing cached local data.'}
      </span>
    </div>
  );
}
