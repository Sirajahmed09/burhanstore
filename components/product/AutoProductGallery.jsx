'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

function safeImages(images, thumbnail, image) {
  const candidates = [
    ...(Array.isArray(images) ? images : []),
    thumbnail,
    image,
  ];
  return [...new Set(candidates.filter((src) => (
    typeof src === 'string' &&
    (src.startsWith('/') || /^https:\/\//i.test(src)) &&
    !src.startsWith('//')
  )))];
}

export default function AutoProductGallery({
  images = [],
  thumbnail,
  image,
  alt = 'Product image',
  className = '',
  autoPlay = true,
  interval = 4200,
  showThumbnails = true,
}) {
  const slides = useMemo(() => safeImages(images, thumbnail, image), [images, thumbnail, image]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  const activeIndex = slides.length ? active % slides.length : 0;
  useEffect(() => {
    if (!autoPlay || paused || reducedMotion || slides.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, Math.max(2500, interval));
    return () => window.clearInterval(timer);
  }, [autoPlay, paused, reducedMotion, slides.length, interval]);

  if (!slides.length) {
    return <div className={`flex aspect-square items-center justify-center rounded-3xl bg-white/5 text-sm text-white/45 ${className}`}>Image coming soon</div>;
  }

  const move = (direction) => setActive((current) => (current + direction + slides.length) % slides.length);

  return (
    <div
      className={`burhan-gallery group relative isolate overflow-hidden rounded-[28px] border border-white/15 bg-[#111820]/80 p-2 shadow-[0_28px_90px_rgba(0,0,0,.35)] backdrop-blur-2xl sm:rounded-[34px] sm:p-3 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
      aria-label={`Product gallery: ${alt}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-[21px] bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,.12),transparent_55%),linear-gradient(145deg,#202832,#0b1016)] sm:rounded-[27px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slides[activeIndex]}
            className="absolute inset-0"
            initial={reducedMotion ? false : { opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
            transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={slides[activeIndex]} alt={alt + (slides.length > 1 ? ` — view ${activeIndex + 1}` : '')} fill priority={active === 0} sizes="(max-width: 1024px) 92vw, 48vw" className="object-contain p-3 sm:p-5" />
          </motion.div>
        </AnimatePresence>
        {slides.length > 1 && (
          <>
            <button type="button" onClick={() => move(-1)} aria-label="Previous product image" className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/35 text-white shadow-lg backdrop-blur-xl transition hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next product image" className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/35 text-white shadow-lg backdrop-blur-xl transition hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className={showThumbnails ? "absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1.5 backdrop-blur-xl" : "absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1.5 backdrop-blur-xl"} aria-label={`Image ${activeIndex + 1} of ${slides.length}`}>
              {slides.map((_, index) => (
                <button key={index} type="button" onClick={() => setActive(index)} aria-label={`Show image ${index + 1}`} aria-current={activeIndex === index ? 'true' : undefined} className={`h-1.5 rounded-full transition-all duration-300 ${active === index ? 'w-6 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/80'}`} />
              ))}
            </div>
            <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Resume image rotation' : 'Pause image rotation'} className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-black/35 text-white/85 backdrop-blur-xl transition hover:bg-black/60">
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </>
        )}
      </div>
      {showThumbnails && slides.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-0.5" role="group" aria-label="Choose product image">
          {slides.map((src, index) => (
            <button key={src} type="button" onClick={() => setActive(index)} aria-label={`Select product image ${index + 1}`} aria-pressed={active === index} className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 bg-white/5 transition sm:h-16 sm:w-16 ${active === index ? 'border-[#D6C29A] shadow-[0_0_0_2px_rgba(214,194,154,.16)]' : 'border-white/10 opacity-65 hover:opacity-100'}`}>
              <Image src={src} alt="" fill sizes="64px" className="object-contain p-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
