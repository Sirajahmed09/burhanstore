'use client';

import { getColourVariants, colourPriceRange } from '@/lib/commerce/colourVariants';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Headphones,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { useCart } from '@/lib/contexts/CartContext';
import { trackAddToCart } from '@/lib/analytics/gtag';
import { useRouter } from 'next/navigation';

const EASE_OUT = [0.22, 1, 0.36, 1];

function StorePromise({ icon: Icon, title, detail }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B9A47C]/20 bg-[#B9A47C]/[0.08] text-[#CDB98F]">
        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-bold text-white">{title}</span>
        <span className="mt-0.5 block text-[11px] leading-4 text-white/45">{detail}</span>
      </span>
    </div>
  );
}

export default function Hero({ flagshipProduct, databaseUnavailable = false }) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const { cart, addToCart } = useCart();

  if (databaseUnavailable || !flagshipProduct) {
    return (
      <section className="relative isolate overflow-hidden bg-[#0B0D10] px-4 pb-20 pt-28 text-white sm:pb-28 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#B9A47C]/10 blur-[110px]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#B9A47C]">BURHAN STORE · Everyday technology</p>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-6xl">Good technology.<br /><span className="text-[#B9A47C]">Thoughtfully selected.</span></h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base">Explore our store for audio and everyday mobile essentials. Our current product collection is temporarily unavailable.</p>
          <Link href="/shop" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F4F2ED] px-7 py-3 text-sm font-extrabold text-[#111318] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A47C]">
            Explore the store <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  const product = flagshipProduct;
  const imageSrc = product.thumbnail || product.images?.[0] || '/images/burhan_pro2_earbuds.jpg';
  const hasColours = getColourVariants(product).length > 0;
  const priceRange = colourPriceRange(product);
  const hasDiscount = !hasColours && Number(product.oldPrice) > Number(product.price);
  const discountPercent = hasDiscount
    ? Math.round(((Number(product.oldPrice) - Number(product.price)) / Number(product.oldPrice)) * 100)
    : 0;
  const isOutOfStock = (Number(product.stock) || 0) <= 0;

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    if (hasColours) {
      router.push(`/shop/${product.slug}`);
      return;
    }

    const alreadyInCart = cart?.some((item) => item._id === product._id);
    if (!alreadyInCart) {
      addToCart(product, 1);
      trackAddToCart(product, 1);
    }
    router.push('/checkout');
  };

  const reveal = (delay = 0) => reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, delay, ease: EASE_OUT },
      };

  return (
    <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#0B0D10] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-48 -top-56 h-[650px] w-[650px] rounded-full bg-[#B9A47C]/[0.10] blur-[130px]" />
        <div className="absolute -bottom-64 -left-48 h-[520px] w-[520px] rounded-full bg-[#6B5B3E]/[0.12] blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8 lg:pb-20 lg:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_.98fr] lg:gap-12 xl:gap-20">
          <motion.div {...reveal(0.06)} className="order-2 lg:order-1">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#B9A47C]/25 bg-[#B9A47C]/[0.07] px-3.5 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B9A47C] shadow-[0_0_12px_rgba(185,164,124,.8)]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6C5A3] sm:text-[11px]">Curated tech · BURHAN STORE</span>
            </div>

            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">A better everyday starts here</p>
            <h1 className="max-w-2xl font-heading text-[2.8rem] font-extrabold leading-[1.02] tracking-[-0.055em] text-white sm:text-6xl xl:text-[4.5rem]">
              Technology that
              <span className="mt-1 block text-[#B9A47C]">fits your world.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              Discover audio and mobile essentials selected for everyday use. Explore the collection, compare product details, and order with support from BURHAN STORE.
            </p>

            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <Link
                href={`/shop/${product.slug}`}
                className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-[#F4F2ED] px-6 py-3.5 text-sm font-extrabold text-[#111318] shadow-[0_12px_35px_rgba(244,242,237,.10)] transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A47C]"
              >
                Discover {product.name}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={isOutOfStock}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.045] px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#B9A47C]/50 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A47C] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ShoppingBag className="h-4 w-4 text-[#CDB98F]" />
                {isOutOfStock ? 'Currently unavailable' : 'Buy now'}
              </button>
            </div>

            <div className="mt-9 grid max-w-xl grid-cols-1 gap-4 border-t border-white/10 pt-6 min-[520px]:grid-cols-3 min-[520px]:gap-3">
              <StorePromise icon={Truck} title="Cash on Delivery" detail="Available at checkout" />
              <StorePromise icon={ShieldCheck} title="Store assistance" detail="Help before you order" />
              <StorePromise icon={Headphones} title="Direct support" detail="Product & order queries" />
            </div>
          </motion.div>

          <motion.div
            {...reveal(0.18)}
            className="order-1 mx-auto w-full max-w-[520px] lg:order-2 lg:max-w-none"
          >
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-[9%] rounded-full border border-[#B9A47C]/15" />
              <div aria-hidden="true" className="absolute inset-[17%] rounded-full border border-dashed border-white/[0.08]" />
              <div className="relative overflow-hidden rounded-[30px] border border-white/[0.12] bg-gradient-to-br from-[#202126] via-[#14161A] to-[#0E1013] p-3 shadow-[0_35px_100px_rgba(0,0,0,.48)] sm:rounded-[38px] sm:p-4">
                <div className="relative aspect-[1.04/1] overflow-hidden rounded-[23px] bg-[#111317] sm:rounded-[29px]">
                  <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(185,164,124,.16),transparent_58%)]" />
                  <Link href={`/shop/${product.slug}`} aria-label={`View ${product.name}`} className="absolute inset-0 z-10">
                    <Image
                      src={imageSrc}
                      alt={`${product.name} product by BURHAN STORE`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 48vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-700 hover:scale-[1.035]"
                    />
                  </Link>
                  {discountPercent > 0 && (
                    <span className="pointer-events-none absolute left-4 top-4 z-20 rounded-full border border-[#111318]/10 bg-[#B9A47C] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#111318] shadow-lg">
                      Save {discountPercent}%
                    </span>
                  )}
                  <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-white/10 bg-[#090B0E]/90 p-4 shadow-2xl backdrop-blur-xl sm:inset-x-4 sm:bottom-4 sm:p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.22em] text-[#B9A47C]">Featured selection</p>
                        <p className="truncate text-base font-bold text-white sm:text-lg">{product.name}</p>
                        <p className="mt-1 text-[10px] text-white/45">{hasColours ? 'Select your preferred option' : 'Explore product details'}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        {hasDiscount && <p className="mb-0.5 text-[11px] text-white/40 line-through">PKR {Number(product.oldPrice).toLocaleString()}</p>}
                        <p className="text-sm font-extrabold text-[#F4F2ED] sm:text-base">{priceRange.high > priceRange.low ? 'From ' : ''}PKR {priceRange.low.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4 sm:px-3">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/35">BURHAN STORE / 01</span>
                  <span className="flex items-center gap-2 text-[10px] font-semibold text-white/55">
                    <span className={`h-1.5 w-1.5 rounded-full ${isOutOfStock ? 'bg-red-400' : 'bg-emerald-400'}`} />
                    {isOutOfStock ? 'Currently unavailable' : 'Available to order'}
                  </span>
                </div>
              </div>
              <div aria-hidden="true" className="absolute -bottom-5 -right-3 -z-10 h-28 w-28 rounded-full bg-[#B9A47C]/20 blur-3xl sm:-right-7" />
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-5 text-[10px] text-white/35 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:text-[11px]">
          <span className="font-semibold uppercase tracking-[0.18em]">Designed around everyday essentials</span>
          <span>Delivery estimates and charges are shown during checkout.</span>
        </div>
      </div>
    </section>
  );
}
