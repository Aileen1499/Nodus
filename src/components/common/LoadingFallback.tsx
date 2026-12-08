import React from 'react';

/**
 * Tampilan sementara saat layar penuh yang dimuat malas (lazy) belum siap.
 * Muncul dengan jeda singkat agar tidak berkedip bila bagian itu sudah ada di cache.
 */
export const LoadingFallback: React.FC<{ label?: string }> = ({ label = 'Memuat…' }) => (
  <div
    role="status"
    aria-live="polite"
    className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-[#FBF9F5] dark:bg-[#121214] animate-fade-in"
    style={{ animationDelay: '180ms' }}
  >
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-full bg-[#E3A63A] animate-pulse"
          style={{ animationDelay: `${i * 160}ms` }}
        />
      ))}
    </div>
    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
  </div>
);
