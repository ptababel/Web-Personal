import { X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { InsightArticle } from '../data/insights';
import { PROFILE_DATA } from '../data/profile';

interface InsightModalProps {
  article: InsightArticle | null;
  onClose: () => void;
}

export function InsightModal({ article, onClose }: InsightModalProps) {
  useEffect(() => {
    if (!article) {
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0E14]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <p className="text-sm font-medium text-slate-500">
            {article.topic} <span aria-hidden="true">·</span> {article.readTime}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article reader"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#111317] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <article className="p-6 sm:p-10">
          <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
            {article.statusLabel}
          </p>
          <h3
            id="insight-modal-title"
            className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#111317] [text-wrap:balance]"
          >
            {article.title}
          </h3>
          <p className="mt-3 text-sm text-slate-500">
            By {PROFILE_DATA.fullName} ({PROFILE_DATA.nickname})
          </p>

          <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
            {article.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8F9FA] p-6">
            <p className="text-sm font-semibold tracking-wide text-slate-500">
              Key Takeaway
            </p>
            <p className="mt-2 font-display text-lg font-semibold text-[#0F172A]">
              {article.keyTakeaway}
            </p>
          </div>

          <div className="mt-8 flex justify-end border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#111317] px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              Close Article
            </button>
          </div>
        </article>
      </div>
    </div>,
    document.body
  );
}
