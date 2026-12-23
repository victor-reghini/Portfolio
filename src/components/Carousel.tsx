import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** Espaço entre slides (Tailwind gap-6 = 1.5rem). */
const GAP_PX = 24;

interface CarouselProps {
  /** Um filho por slide. */
  children: React.ReactNode[];
  /** Muda quando o conjunto de itens muda (ex.: filtro), para voltar ao início. */
  resetKey?: string;
  previousLabel: string;
  nextLabel: string;
  /** Rótulo acessível do carrossel. */
  label: string;
}

/**
 * Carrossel horizontal com scroll-snap: 1 item por vez no mobile e 2 a partir de `lg`.
 * A navegação é por "página" (largura visível), com botões, pontos e suporte a toque/trackpad.
 */
export const Carousel: React.FC<CarouselProps> = ({ children, resetKey, previousLabel, nextLabel, label }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const count = React.Children.count(children);

  const perView = () => (window.matchMedia('(min-width: 1024px)').matches ? 2 : 1);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, Math.ceil(count / perView()));
    const step = el.clientWidth + GAP_PX || 1;
    setPages(total);
    setPage(Math.min(Math.max(0, Math.round(el.scrollLeft / step)), total - 1));
  }, [count]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    measure();
  }, [resetKey, measure]);

  const goTo = (target: number) => {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.min(Math.max(target, 0), pages - 1);
    el.scrollTo({ left: next * (el.clientWidth + GAP_PX), behavior: 'smooth' });
  };

  const buttonClass =
    'p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:pointer-events-none transition-colors';

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={trackRef}
        onScroll={measure}
        className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-1 px-1"
      >
        {React.Children.map(children, (child) => (
          <div className="snap-start shrink-0 basis-full lg:basis-[calc(50%-0.75rem)] min-w-0 flex">{child}</div>
        ))}
      </div>

      {pages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" className={buttonClass} onClick={() => goTo(page - 1)} disabled={page === 0} aria-label={previousLabel}>
            <ChevronLeft className="w-4 h-4" />
          </button>
          {pages > 12 ? (
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums" aria-live="polite">
              {page + 1} / {pages}
            </span>
          ) : (
          <div className="flex items-center gap-1.5">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${i + 1} / ${pages}`}
                aria-current={i === page}
                className={`h-2 rounded-full transition-all ${i === page ? 'w-6 bg-sky-600 dark:bg-sky-400' : 'w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400 dark:hover:bg-zinc-600'}`}
              />
            ))}
          </div>
          )}
          <button type="button" className={buttonClass} onClick={() => goTo(page + 1)} disabled={page >= pages - 1} aria-label={nextLabel}>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
