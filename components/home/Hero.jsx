'use client';

import { getColourVariants, colourPriceRange } from '@/lib/commerce/colourVariants';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Truck, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/contexts/CartContext';
import { useRouter } from 'next/navigation';

export default function Hero({ flagshipProduct, databaseUnavailable = false }) {
  const router = useRouter();
  const { cart, addToCart } = useCart();

  if (databaseUnavailable || !flagshipProduct) {
    return (
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0B0D10] px-4 py-20 text-center text-white sm:py-28">
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#B9A47C]">BURHAN STORE</p>
          <h1 className="mb-5 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">Technology for your everyday.</h1>
          <p className="text-base leading-relaxed text-white/65 sm:text-lg">Our product collection is temporarily unavailable. Please check back shortly.</p>
          <Link href="/shop" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 font-bold text-[#0B0D10] transition hover:bg-[#F4F2ED]">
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
  const hasDiscount = !hasColours && product.oldPrice && product.oldPrice > product.price;
  const discountPercent = hasDiscount ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
  const isOutOfStock = (Number(product?.stock) || 0) <= 0;

  const handleInstantBuy = (e) => {
    e.preventDefault();
    if (!product || isOutOfStock) return;
    if (hasColours) { router.push(`/shop/${product.slug}`); return; }
    const alreadyInCart = cart && cart.some(item => item._id === product._id);
    if (!alreadyInCart) addToCart(product, 1);
    router.push('/checkout');
  };

  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#0B0D10] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#B9A47C]/10 blur-[120px]" />
      <div className="container relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-7 sm:pb-16 sm:pt-12 lg:py-20">
        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="order-1 mx-auto w-full max-w-[390px] lg:order-2 lg:max-w-none"
          >
            <div className="group relative aspect-square overflow-hidden rounded-[28px] border border-white/10 bg-[#15181D] p-2.5 shadow-[0_28px_90px_rgba(0,0,0,0.42)] sm:rounded-[34px] sm:p-3">
              <Link href={`/shop/${product.slug}`} aria-label={`View ${product.name}`} className="relative block h-full w-full overflow-hidden rounded-[22px] bg-[#101317] sm:rounded-[27px]">
                <Image
                  src={imageSrc}
                  alt={`${product.name} by BURHAN STORE`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 48vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </Link>
              {discountPercent > 0 && (
                <span className="absolute left-5 top-5 rounded-full bg-[#B9A47C] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#111318] shadow-lg">
                  {discountPercent}% off
                </span>
              )}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#090B0E]/90 p-3.5 shadow-xl backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-5 sm:p-4">
                <div className="min-w-0">
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#B9A47C]">BURHAN flagship</p>
                  <p className="truncate text-sm font-bold text-white sm:text-base">{product.name}</p>
                </div>
                <div className="shrink-0 text-right">
                  {hasDiscount && <p className="text-[11px] text-white/45 line-through">PKR {Number(product.oldPrice).toLocaleString()}</p>}
                  <p className="text-sm font-extrabold text-[#F4F2ED] sm:text-base">{priceRange.high > priceRange.low ? 'From ' : ''}PKR {priceRange.low.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="order-2 text-center lg:order-1 lg:text-left"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#B9A47C]/25 bg-[#B9A47C]/[0.08] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2C09D] sm:mb-6 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B9A47C]" />
              The BURHAN experience
            </div>
            <h1 className="mx-auto mb-4 max-w-xl font-heading text-[2.45rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:mx-0">
              Sound that moves <span className="text-[#B9A47C]">with you.</span>
            </h1>
            <p className="mx-auto mb-6 max-w-lg text-sm leading-7 text-white/65 sm:mb-8 sm:text-lg lg:mx-0">
              Discover wireless audio and everyday tech, selected for your routine. Shop online with Cash on Delivery and direct support from BURHAN STORE.
            </p>
            <div className="mx-auto flex w-full max-w-md flex-col gap-3 sm:flex-row lg:mx-0">
              <Link
                href={`/shop/${product.slug}`}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#F4F2ED] px-6 py-4 text-sm font-extrabold text-[#111318] shadow-[0_10px_35px_rgba(244,242,237,0.12)] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A47C]"
              >
                Explore {product.name} <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={handleInstantBuy}
                disabled={isOutOfStock}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-6 py-4 text-sm font-bold text-white transition hover:border-[#B9A47C]/50 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4 text-[#B9A47C]" />
                {isOutOfStock ? 'Currently unavailable' : 'Buy now · COD'}
              </button>
            </div>
            <div className="mx-auto mt-7 grid max-w-md grid-cols-3 gap-2 border-t border-white/10 pt-5 text-left lg:mx-0">
              <div className="flex items-center gap-2 text-[10px] font-medium leading-4 text-white/65 sm:text-xs">
                <Truck className="h-4 w-4 shrink-0 text-[#B9A47C]" /> Nationwide COD
              </div>
              <div className="flex items-center gap-2 text-[10px] font-medium leading-4 text-white/65 sm:text-xs">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#B9A47C]" /> Store support
              </div>
              <div className="flex items-center gap-2 text-[10px] font-medium leading-4 text-white/65 sm:text-xs">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B9A47C]" /> Order help
              </div>
            </div>
            <p className="mt-4 text-[10px] tracking-wide text-white/35">Delivery estimate: 2–5 business days · Charges shown at checkout</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
