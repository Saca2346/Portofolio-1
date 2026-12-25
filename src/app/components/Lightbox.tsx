import React, { useEffect, useRef } from 'react';

/** Certificate preview with no download controls. It removes the usual ways to save
 *  the file; it cannot stop screenshots or someone who inspects the page. */
export const ProtectedViewer = ({ src, title }: { src: string; title: string }) => {
  const isPdf = src.toLowerCase().endsWith('.pdf');
  const block = (e: React.SyntheticEvent) => e.preventDefault();
  return (
    <div className="no-save relative w-full bg-paper-2 border-b border-ink" onContextMenu={block}>
      {isPdf ? (
        <>
          <iframe
            src={`${src}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={`Certificate: ${title}`}
            className="w-full"
            style={{ border: 'none', height: '62vh', minHeight: '360px' }}
          />
          <div className="absolute inset-0" onContextMenu={block} />
        </>
      ) : (
        <img src={src} alt={title} draggable={false} onDragStart={block} className="w-full max-h-[62vh] object-contain mx-auto" />
      )}
    </div>
  );
};

export const Lightbox = ({
  title, kicker, src, onClose, children,
}: {
  title: string; kicker?: string; src?: string; onClose: () => void; children?: React.ReactNode;
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-8 bg-ink/70 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative bg-paper border border-ink max-w-4xl w-full max-h-[94vh] overflow-y-auto shadow-[10px_10px_0_0_rgba(58,15,11,.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-ink bg-paper sticky top-0 z-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{kicker ?? 'Certificate · view only'}</span>
          <button
            ref={closeRef}
            onClick={onClose}
            className="font-mono text-[11px] uppercase tracking-[0.14em] border border-ink px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors"
          >
            Close ✕
          </button>
        </div>
        {src ? (
          <ProtectedViewer src={src} title={title} />
        ) : (
          <div className="aspect-[16/7] bg-paper-2 border-b border-ink flex flex-col items-center justify-center text-center p-8">
            <p className="font-display italic text-3xl text-ink-2">Preview not available yet</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute mt-2">File pending</p>
          </div>
        )}
        <div className="p-5 md:p-7">
          <h3 className="font-display text-3xl md:text-4xl leading-tight">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  );
};
