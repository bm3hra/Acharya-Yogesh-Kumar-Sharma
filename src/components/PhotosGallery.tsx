import React, {useEffect, useState} from 'react';
import {X, ChevronLeft, ChevronRight, ZoomIn} from 'lucide-react';
import {GALLERY_PHOTOS, GalleryPhoto} from '../data/siteData';

type GalleryFilter = 'सभी फ़ोटो' | GalleryPhoto['category'];

const FILTERS: GalleryFilter[] = [
  'सभी फ़ोटो',
  'पंडित जी एवं पोस्टर',
  'सम्मान एवं सम्मेलन',
];

export const PhotosGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('सभी फ़ोटो');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeFilter === 'सभी फ़ोटो'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  return (
    <section
      id="photos"
      aria-labelledby="photos-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFEF4] border-t-2 border-[#F0E68C]"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-base font-semibold text-[#8A650B] mb-2">
              चित्र दीर्घा · अंतर्राष्ट्रीय ज्योतिष सम्मेलन सम्मान एवं सेवा पोस्टर
            </p>
            <h2
              id="photos-heading"
              className="font-display text-3xl sm:text-4xl text-[#0B1F44] leading-tight [text-wrap:balance]"
            >
              पंडित जी के फ़ोटो एवं सम्मान गैलरी
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-[#3A4E73] leading-relaxed">
              अंतर्राष्ट्रीय ज्योतिष एवं वास्तु सम्मेलन में प्राप्त सम्मान, पारंपरिक परिचय एवं
              सेवा विवरण की वास्तविक झलकियाँ। किसी भी चित्र को बड़ा देखने हेतु क्लिक करें।
            </p>
          </div>

          <div
            role="tablist"
            aria-label="फ़ोटो श्रेणी चुनें"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFACD] rounded-lg border border-[#DAA520] w-full sm:w-auto self-start md:self-auto"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setLightboxIndex(null);
                }}
                className={`flex-1 sm:flex-none px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#0F52BA] text-white'
                    : 'text-[#0B1F44] hover:text-[#0F52BA]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visiblePhotos.map((photo, index) => (
            <article
              key={photo.id}
              className="group bg-white border border-[#DAA520]/65 hover:border-[#0F52BA] rounded-xl overflow-hidden flex flex-col transition-colors"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`${photo.title} — बड़ा चित्र देखें`}
                className="relative aspect-[4/5] w-full bg-[#FFFACD] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F52BA]"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                    photo.orientation === 'poster'
                      ? 'object-contain bg-[#FFFACD] p-2'
                      : 'object-cover object-top'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#093275]/85 via-[#093275]/25 to-transparent p-3.5 flex items-center justify-end opacity-95 group-hover:opacity-100 transition-opacity">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-[#093275]/90 px-3 py-1.5 rounded-md border border-[#FFD700]/60">
                    <ZoomIn className="w-4 h-4 text-[#FFD700]" />
                    पूरा चित्र देखें
                  </span>
                </div>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between border-t border-[#F0E68C]">
                <div>
                  <p className="text-sm font-semibold text-[#8A650B] mb-1">{photo.category}</p>
                  <h3 className="font-display text-xl text-[#0B1F44] leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#3A4E73] mt-1.5 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#093275]/92 p-2.5 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-xl border-2 border-[#DAA520] overflow-hidden flex flex-col max-h-[94vh]"
          >
            {/* Top Bar */}
            <div className="px-4 sm:px-5 py-3.5 bg-[#093275] text-white border-b-2 border-[#FFD700] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm text-[#FFD700]">{activePhoto.category}</p>
                <h3 className="font-display text-lg sm:text-xl text-white truncate">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="चित्र बंद करें"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[#FFFACD] hover:text-[#FFD700] hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex-1 bg-[#0B1F44] flex items-center justify-center overflow-hidden min-h-[260px] max-h-[68vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[66vh] object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length,
                      )
                    }
                    aria-label="पिछला चित्र"
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#093275]/90 hover:bg-[#0F52BA] text-[#FFD700] flex items-center justify-center border border-[#FFD700]/50 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                    }
                    aria-label="अगला चित्र"
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#093275]/90 hover:bg-[#0F52BA] text-[#FFD700] flex items-center justify-center border border-[#FFD700]/50 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="px-4 sm:px-5 py-3.5 bg-[#FFFACD] border-t border-[#DAA520] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
              <p className="text-sm sm:text-base text-[#0B1F44] leading-relaxed">
                {activePhoto.caption}
              </p>
              <span className="text-sm font-mono font-semibold tabular-nums text-[#0F52BA] shrink-0">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
