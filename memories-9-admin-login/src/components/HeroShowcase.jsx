import React from 'react';
import BrandLogo from './BrandLogo';
const weddingHero = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85';

export default function HeroShowcase() {
  return (
    <section className="relative hidden lg:flex lg:w-1/2 flex-col justify-between overflow-hidden bg-[#EFE6D8] select-none">
      {/* Background Photography */}
      <img
        src={weddingHero}
        alt="Memories 9 Wedding Celebration"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Top Warm Light & Bottom Ivory Fade Overlays matching mockup */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,252,247,0.88) 0%, rgba(255,252,247,0.18) 26%, rgba(248,243,234,0.15) 54%, rgba(248,243,234,0.86) 76%, rgba(247,241,231,0.96) 100%)',
        }}
      />

      {/* Top-Left Brand Lockup */}
      <div className="relative z-10 flex items-center gap-3 px-10 pt-9">
        <BrandLogo size="md" />
        <div className="leading-tight">
          <h1 className="font-serif text-[21px] font-semibold tracking-[0.04em] text-[#2B241D]">
            MEMORIES 9
          </h1>
          <p className="text-[11.5px] font-normal text-[#6E655B]">
            Admin &amp; CRM Portal
          </p>
        </div>
      </div>

      {/* Bottom Editorial Headline & Trust Pill */}
      <div className="relative z-10 px-11 pb-10">
        <h2 className="font-serif text-[42px] xl:text-[46px] font-medium leading-[1.12] tracking-[-0.01em] text-[#2B241D]">
          Preserving Moments,
          <br />
          Managing Milestones.
        </h2>

        <p className="mt-4 max-w-[430px] text-[14.5px] font-normal leading-[1.65] text-[#4E463E]">
          The exclusive admin suite for event memory curation, photography
          delivery, and client CRM management.
        </p>

        <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#DFD2BC] bg-[#FAF6EE]/90 px-4 py-1.5 text-[11.5px] text-[#5D544B] shadow-xs backdrop-blur-[2px]">
          <span>Over 1.2M memories preserved across 48,000+ celebrations.</span>
          <span className="text-[#C6A368]">&bull;</span>
          <span>Established 2017</span>
        </div>
      </div>
    </section>
  );
}
