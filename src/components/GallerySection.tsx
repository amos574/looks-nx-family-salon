import { useEffect, useState } from 'react';
import { Expand, ImageIcon, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/salon';

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="gallery"
      className="border-t border-slate-200 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Inside Our Salon
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Take a look at our MG Road salon floor, waiting area, and
            storefront in Motilal Nagar No. 2, Goregaon West.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => {
            const hasFailed = Boolean(failedImages[item.id]);
            return (
              <figure key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`View larger photo: ${item.caption}`}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65A30D]"
                >
                  {!hasFailed ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 p-4 text-center text-slate-500">
                      <ImageIcon className="h-8 w-8" aria-hidden="true" />
                      <span className="text-sm font-medium">{item.caption}</span>
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="mt-3 text-sm font-medium text-[#111827] sm:text-base">
                  {item.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.caption}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close photo preview"
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="overflow-hidden rounded-xl bg-black">
              <img
                src={selectedItem.src}
                alt={selectedItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm font-medium text-white sm:text-base">
              {selectedItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
