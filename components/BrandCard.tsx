'use client';

import Image from 'next/image';
import { Brand } from '@/app/data/brands';
import { track } from '@vercel/analytics';

interface BrandCardProps {
  brand: Brand;
  gclidValue?: string;
  rank: number;
  variant?: 'default' | 'modal';
  priority?: boolean;
}

export const buildUrl = (url: string, gclid?: string) => {
  if (!gclid) return url;
  return `${url}${gclid}`;
};

// Simple seeded PRNG so per-brand "randomness" stays stable across server/client renders.
const seededRandom = (seed: string) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return () => {
    hash = (hash * 1103515245 + 12345) >>> 0;
    return hash / 0xffffffff;
  };
};

const BITCOIN_LOGO = '/bitcoin.png';
const OTHER_PAYMENT_LOGOS = ['/BankTransfer.png', '/mastercard.webp', '/paypal.jpg', '/visa.webp'];

// Bitcoin always shows, plus 2 more logos picked deterministically per brand so the
// mix varies across cards but stays stable between server/client renders.
const pickPaymentLogos = (seed: string) => {
  const rand = seededRandom(seed);
  const shuffled = [...OTHER_PAYMENT_LOGOS];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return [BITCOIN_LOGO, ...shuffled.slice(0, 2)];
};

// Derives the displayed score from the card's position (not a fixed field), so
// scores always read in descending order and automatically follow whatever
// order the brands are listed in — reordering them just re-ranks the scores.
const generateDynamicRating = (rank: number) => {
  return Math.max(9.0, 9.9 - (rank - 1) * 0.1);
};

export default function BrandCard({ brand, gclidValue, rank, variant = 'default', priority }: BrandCardProps) {
  const finalUrl = buildUrl(brand.url, gclidValue);
  const isModal = variant === 'modal';
  const paymentLogos = pickPaymentLogos(brand.id);
  const dynamicRating = generateDynamicRating(rank);

  const handleCardClick = () => {
    track('Brand Click', { brand: brand.name });
    window.open(finalUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      onClick={handleCardClick}
      className="grid grid-cols-[6px_1fr] overflow-hidden rounded-[1.15rem] border border-border bg-card-bg cursor-pointer transition-colors hover:border-primary/60"
    >
      <div className={brand.badge ? '' : 'bg-primary'} style={brand.badge ? { backgroundColor: brand.badge.color } : undefined} />

      <div className={isModal ? 'p-3' : 'p-4'}>
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <div className={`relative flex-shrink-0 ${isModal ? 'w-20 h-10' : 'w-28 h-12'}`}>
            <Image
              src={brand.logo}
              alt={brand.name}
              fill
              className="object-contain object-left"
              priority={priority}
              sizes="(max-width: 768px) 30vw, 15vw"
            />
          </div>

          {/* Rating */}
          <div className="flex flex-col items-end flex-shrink-0">
            <div className="flex items-baseline gap-1">
              <span className={`font-extrabold text-foreground ${isModal ? 'text-base' : 'text-lg'}`}>{dynamicRating.toFixed(1)}</span>
              <span className="text-muted-foreground text-[11px] font-medium">/10</span>
            </div>
            {brand.badge && (
              <span className="text-[10px] font-semibold text-primary">{brand.badge.text}</span>
            )}
          </div>
        </div>

        {/* Offer */}
        <p className={`mt-2 font-bold leading-snug text-foreground ${isModal ? 'text-sm' : 'text-base'}`}>
          {brand.bonus}
        </p>

        {/* Payment logos */}
        <div className="mt-2 flex items-center gap-1.5">
          {paymentLogos.map((logo) => (
            <div key={logo} className="relative w-6 h-4 rounded-sm overflow-hidden bg-white/95">
              <Image src={logo} alt="" fill className="object-contain" sizes="24px" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <button className={`mt-3 w-full rounded-full bg-primary text-primary-foreground font-bold transition-all hover:brightness-110 active:scale-[0.98] ${isModal ? 'py-2 text-[13px]' : 'py-2.5 text-sm'}`}>
          Jouer sur {brand.name}
        </button>
      </div>
    </div>
  );
}
