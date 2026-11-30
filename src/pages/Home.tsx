import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button.tsx';
import { COLLECTIONS, getFeaturedProducts } from '../data/brand.ts';
import type { Collection, Product } from '../types/index.ts';

const CAMPAIGN_CAST_IMAGE = 'https://dnznrvs05pmza.cloudfront.net/gemini/gemini-3-pro-image/images/9e49a7b5-7f34-42f6-a4df-62207e64e668/74ecbeb9-50ca-4054-a7a5-3ae173779917/Original_fictional_fashion_campaign_cast_of_four_visibly_adu.png?_jwt=eyJrZXlIYXNoIjoiMTY3MjA1ZWVmNmQ3YWEwZiIsImJ1Y2tldCI6InJ1bndheS10YXNrLWFydGlmYWN0cyIsInN0YWdlIjoicHJvZCIsImV4cCI6MTc5NTc3Nzc3NH0.6eqyF08WNrkCdptx916jchn-yd3vKFhg6CFeuIEOyeY';

const CAMPAIGN_STUDIES = [
  {
    image: CAMPAIGN_CAST_IMAGE,
    alt: 'SOLUN campaign cast in a considered studio portrait series',
    label: 'THE CAST',
    title: 'Many bodies, one language',
    text: 'A study in repetition, contrast, and the way architectural silhouettes shift across the body.'
  },
  {
    image: 'https://dnznrvs05pmza.cloudfront.net/gemini/gemini-3-pro-image/images/e5331835-7149-491a-b29d-d3ccf901af4b/f5a2c0fa-da4d-4daf-bb90-edcddcce7ca5/Original_fictional_adult_Latina_woman_fashion_model__visibly.png?_jwt=eyJrZXlIYXNoIjoiNTc3YjY1NzhhOWMzYmMxNiIsImJ1Y2tldCI6InJ1bndheS10YXNrLWFydGlmYWN0cyIsInN0YWdlIjoicHJvZCIsImV4cCI6MTc5NTgxMTg5Nn0.nuotvBDdnNZxF_qnjlotznq8EJI4wRmMjfR2XfuAYaU',
    alt: 'SOLUN Strata silhouette in layered terracotta swimwear against sedimentary stone',
    label: 'THE STUDY',
    title: 'A season in fragments',
    text: 'A visual archive of the campaign — gathered as a sequence of gestures, surfaces, and sunlit edges.'
  }
];

export function Home() {
  const featuredProducts = getFeaturedProducts().slice(0, 3);
  const soundtrackRef = useRef<HTMLAudioElement>(null);
  const waterRef = useRef<HTMLAudioElement>(null);
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const desktopVideo = desktopVideoRef.current;
    const mobileVideo = mobileVideoRef.current;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncHeroPlayback = () => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const activeVideo = isMobile ? mobileVideo : desktopVideo;
      const inactiveVideo = isMobile ? desktopVideo : mobileVideo;

      inactiveVideo?.pause();
      if (motionPreference.matches) {
        activeVideo?.pause();
        return;
      }
      if (activeVideo) void activeVideo.play().catch(() => undefined);
    };

    syncHeroPlayback();
    window.addEventListener('resize', syncHeroPlayback, { passive: true });
    motionPreference.addEventListener('change', syncHeroPlayback);
    return () => {
      window.removeEventListener('resize', syncHeroPlayback);
      motionPreference.removeEventListener('change', syncHeroPlayback);
      desktopVideo?.pause();
      mobileVideo?.pause();
    };
  }, []);

  const toggleSound = async () => {
    const soundtrack = soundtrackRef.current;
    const water = waterRef.current;
    if (!soundtrack || !water) return;

    if (soundOn) {
      soundtrack.pause();
      water.pause();
      setSoundOn(false);
      return;
    }

    try {
      await Promise.all([soundtrack.play(), water.play()]);
      setSoundOn(true);
    } catch {
      soundtrack.pause();
      water.pause();
      setSoundOn(false);
    }
  };

  return (
    <div className="min-h-screen -mt-20">
      <section className="solun-cinematic-hero relative min-h-[680px] h-[100svh] max-h-[1100px] flex items-center overflow-hidden" aria-label="SOLUN — Shaped by Nature">
        <img
          className="solun-hero-poster absolute inset-0 h-full w-full object-cover"
          src="/images/campaign/solun/hero-coastal-green.webp"
          alt=""
          fetchPriority="high"
        />
        <video
          className="solun-hero-video solun-hero-video-desktop absolute inset-0 h-full w-full object-cover"
          ref={desktopVideoRef} loop muted playsInline preload="none"
          poster="/images/campaign/solun/hero-coastal-green.webp"
          aria-hidden="true"
        >
          <source src="https://cdn.jsdelivr.net/gh/D8v1d777/Bikini@acbcef0cc1b987948a2d8eaaaca1afa6574b9362/public/media/manus/solun-hero-loop.mp4" type="video/mp4" />
        </video>
        <video
          className="solun-hero-video solun-hero-video-mobile absolute inset-0 h-full w-full object-cover"
          ref={mobileVideoRef} loop muted playsInline preload="none"
          poster="/images/campaign/solun/hero-coastal-green.webp"
          aria-hidden="true"
        >
          <source src="https://cdn.jsdelivr.net/gh/D8v1d777/Bikini@acbcef0cc1b987948a2d8eaaaca1afa6574b9362/public/media/manus/solun-hero-mobile.mp4" type="video/mp4" />
        </video>
        <div className="solun-hero-shade absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 pt-20 pb-24">
          <div className="max-w-[690px]">
            <div className="flex items-center gap-5 mb-7">
              <p className="font-mono text-[10px] sm:text-xs tracking-[0.42em] uppercase text-white/85 whitespace-nowrap">ARCHITECTURAL SWIMWEAR</p>
              <span className="h-px w-24 sm:w-56 bg-white/65" />
            </div>
            <h1 className="solun-hero-title font-display text-[clamp(4.2rem,9vw,8.8rem)] leading-[0.82] tracking-[-0.055em] text-white uppercase">
              SHAPED BY
              <span className="block italic font-normal tracking-[-0.065em] mt-3">NATURE</span>
            </h1>
            <p className="mt-8 max-w-[360px] text-sm sm:text-base leading-relaxed text-white/85">
              Modern swimwear designed for movement, inspired by the natural world.
            </p>
            <Link to="/collections" className="solun-hero-cta inline-flex items-center gap-6 mt-10 text-white group">
              <span className="w-16 h-16 rounded-full border border-white/75 flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-sand-900">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M4 12h15M13 5l7 7-7 7" />
                </svg>
              </span>
              <span className="font-mono text-[10px] tracking-[0.34em] uppercase">Explore collections</span>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-6 sm:left-10 lg:left-14 z-10 flex items-center gap-5 text-white/80">
          <span className="font-mono text-[10px] tracking-[0.35em] uppercase">SOLUN / 2026</span>
          <span className="w-24 sm:w-64 h-px bg-white/55" />
        </div>
        <button
          type="button"
          onClick={toggleSound}
          className="solun-sound-toggle absolute bottom-7 right-6 sm:right-10 lg:right-14 z-20 inline-flex items-center gap-3 text-white/90 hover:text-white transition-colors"
          aria-label={soundOn ? 'Turn campaign sound off' : 'Turn campaign sound on'}
          aria-pressed={soundOn}
        >
          <span className="font-mono text-[9px] tracking-[0.28em] uppercase">{soundOn ? 'Sound on' : 'Sound off'}</span>
          <span className="w-9 h-9 rounded-full border border-white/65 flex items-center justify-center">
            {soundOn ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 10v4h4l5 4V6l-5 4H3Z"/><path d="M16 9a5 5 0 0 1 0 6M18.5 6.5a9 9 0 0 1 0 11"/></svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 10v4h4l5 4V6l-5 4H3Z"/><path d="m16 9 5 6m0-6-5 6"/></svg>
            )}
          </span>
        </button>
        <audio ref={soundtrackRef} src="https://cdn.jsdelivr.net/gh/D8v1d777/Bikini@acbcef0cc1b987948a2d8eaaaca1afa6574b9362/public/media/manus/solun-ambient-bed.wav" loop preload="none" />
        <audio ref={waterRef} src="https://cdn.jsdelivr.net/gh/D8v1d777/Bikini@acbcef0cc1b987948a2d8eaaaca1afa6574b9362/public/media/manus/solun-water-texture.wav" loop preload="none" />
      </section>

      {/* Featured Products */}
      <section className="py-20 lg:py-28 bg-pearl-50" aria-labelledby="featured-heading">
        <div className="max-w-7xl mx-auto px-6">
          <header className="text-center max-w-2xl mx-auto mb-16">
            <p className="font-mono text-sm tracking-widest uppercase text-sand-500 mb-3">ARCHITECTURAL SIGNATURES</p>
            <h2 id="featured-heading" className="font-display text-4xl md:text-5xl font-medium text-sand-900 tracking-tight">
              Featured Silhouettes
            </h2>
            <p className="text-sand-600 mt-4 text-lg leading-relaxed">
              Three collections. Nine architectures. Each piece engineered as sculpture.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map((product: Product, index: number) => (
              <article
                key={product.id}
                className="group bg-pearl-50 rounded-xl overflow-hidden border border-sand-200 hover:border-sand-300 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-sand-100">
                    <img
                      src={product.colors[0]?.images[0] || '/images/placeholder-product.jpg'}
                      alt={`${product.name} in ${product.colors[0]?.name}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    {product.newArrival && (
                      <span className="absolute top-4 left-4 px-3 py-1 bg-sand-900 text-pearl-50 text-xs font-medium tracking-wider uppercase rounded">
                        New
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-xs tracking-wider uppercase text-sand-500 mb-1">
                      {product.collection.toUpperCase()}
                    </p>
                    <h3 className="font-display text-xl font-medium text-sand-900 mb-2 group-hover:text-sand-700 transition-colors">
                      {product.name}
                    </h3>
                    <p className="font-medium text-sand-900">$ {product.price.toLocaleString()}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/collections">
              <Button variant="outline" size="lg">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Collections Overview */}
      <section className="py-20 lg:py-28 bg-sand-950" aria-labelledby="collections-heading">
        <div className="max-w-7xl mx-auto px-6">
          <header className="text-center max-w-2xl mx-auto mb-16">
            <p className="font-mono text-sm tracking-widest uppercase text-sand-400 mb-3">THE ARCHIVE</p>
            <h2 id="collections-heading" className="font-display text-4xl md:text-5xl font-medium text-pearl-50 tracking-tight">
              Three Collections
            </h2>
            <p className="text-sand-400 mt-4 text-lg leading-relaxed">
              Each collection is a distinct material investigation — unified by regenerative fabric and architectural intent.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6">
            {COLLECTIONS.map((collection: Collection, index: number) => (
              <article
                key={collection.id}
                className="group relative overflow-hidden rounded-xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link to={`/collections/${collection.id}`} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand-900">
                    <img
                      src={collection.campaignImage}
                      alt={collection.campaignAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-abyss-950/80 via-transparent to-transparent" />
                    <div className="absolute inset-0 p-8 flex flex-col justify-end">
                      <p className="font-mono text-xs tracking-widest uppercase text-pearl-100/70 mb-2">
                        COLLECTION
                      </p>
                      <h3 className="font-display text-3xl font-medium text-pearl-50 mb-2">
                        {collection.name}
                      </h3>
                      <p className="text-sand-300 text-sm leading-relaxed max-w-xs">
                        {collection.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg-sand-500 transition-colors duration-300" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Studies */}
      <section className="py-20 lg:py-28 bg-pearl-100" aria-labelledby="campaign-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-sm tracking-widest uppercase text-sand-500 mb-3">CAMPAIGN / 01</p>
              <h2 id="campaign-heading" className="font-display text-4xl md:text-5xl font-medium text-sand-900 tracking-tight">
                The campaign, considered
              </h2>
            </div>
            <p className="text-sand-600 text-lg leading-relaxed max-w-md">
              A visual language built from sun, water, and sculptural form — made to be read as a sequence, not a single image.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 items-start">
            {CAMPAIGN_STUDIES.map((study, index) => (
              <article key={study.label} className={`group ${index === 1 ? 'lg:mt-24' : ''}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sand-200">
                  <img
                    src={study.image}
                    alt={study.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="pt-5 max-w-lg">
                  <p className="font-mono text-xs tracking-widest uppercase text-sand-500 mb-2">{study.label}</p>
                  <h3 className="font-display text-2xl font-medium text-sand-900 mb-2">{study.title}</h3>
                  <p className="text-sand-600 leading-relaxed">{study.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="py-20 lg:py-28 bg-pearl-50" aria-labelledby="philosophy-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="font-mono text-sm tracking-widest uppercase text-sand-500 mb-3">PHILOSOPHY</p>
              <h2 id="philosophy-heading" className="font-display text-4xl md:text-5xl font-medium text-sand-900 tracking-tight mb-6">
                Form follows regeneration
              </h2>
              <div className="space-y-6 text-sand-600 leading-relaxed text-lg">
                <p>
                  Every SOLUN piece begins with a material question: how can regenerative ECONYL® nylon —
                  regenerated from ocean waste and industrial plastic — be engineered into architecture
                  that holds its shape without hardware, foam, or compromise?
                </p>
                <p>
                  The answer is internal architecture. Bonded seams that replace stitching.
                  Self-forming straps that migrate from structure. Folded waistbands that create their own
                  tension. Hardware cast in brass and oxidized by hand — only where the design demands it.
                </p>
                <p>
                  Made in Portugal and Italy by ateliers that understand swimwear as structural garment,
                  not seasonal accessory. Each piece is chlorine-resistant, UV-protective, and built to
                  survive seasons — not trends.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-sand-100">
              <img
                src="/images/philosophy/atelier.jpg"
                alt="SOLUN atelier — hands working on swimwear construction"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 lg:py-28 bg-sand-950" aria-labelledby="newsletter-heading">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-mono text-sm tracking-widest uppercase text-sand-400 mb-3">STAY CONNECTED</p>
          <h2 id="newsletter-heading" className="font-display text-4xl md:text-5xl font-medium text-pearl-50 tracking-tight mb-6">
            Private Previews
          </h2>
          <p className="text-sand-400 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            New collections, journal entries, and early access to limited editions. No spam — only architecture.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-6 py-4 bg-sand-900 border border-sand-800 text-pearl-100 placeholder:text-sand-500 rounded-md focus:outline-none focus:border-sand-500 focus:ring-1 focus:ring-sand-500 text-base"
              aria-label="Email address for newsletter"
              required
            />
            <Button type="submit" size="lg" className="whitespace-nowrap">
              Subscribe
            </Button>
          </form>
          <p className="text-sand-500 text-sm mt-4">By subscribing you agree to our <a href="/privacy" className="underline hover:text-pearl-50">Privacy Policy</a>.</p>
        </div>
      </section>
    </div>
  );
}
