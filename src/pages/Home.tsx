import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Search, Link2, MapPin, Wallet, Zap, ShieldCheck,
  ChevronRight, Star,
} from 'lucide-react';
import { useLoads } from '@/hooks/useLoads';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────
   Hero Section
   ────────────────────────────────────────────── */
function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Ken Burns zoom-out
      gsap.fromTo(
        imgRef.current,
        { scale: 1.08 },
        { scale: 1, duration: 8, ease: 'power1.out' }
      );

      // Headline entrance
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.3 }
      );

      // Subheadline
      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 }
      );

      // CTAs
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.7 }
      );

      // App badges
      gsap.fromTo(
        badgesRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.9 }
      );

      // Floating pills
      gsap.fromTo(
        pillsRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, delay: 1.1 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] overflow-hidden flex items-end"
    >
      {/* Background image */}
      <img
        ref={imgRef}
        src="/hero-truck-sunset.jpg"
        alt="Zambian truck at sunset"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 w-full px-6 pb-[12vh] lg:pb-[15vh] lg:pl-[8vw]"
        style={{ maxWidth: 780 }}
      >
        <h1
          ref={headlineRef}
          className="text-white font-medium leading-[0.9] tracking-[-0.02em] opacity-0"
          style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}
        >
          No Truck Should Drive Empty.
        </h1>
        <p
          ref={subRef}
          className="mt-6 text-white/85 font-light leading-relaxed opacity-0"
          style={{ fontSize: 'clamp(16px, 1.4vw, 22px)', maxWidth: 520 }}
        >
          Zikuyamo connects cargo owners to hauliers across Zambia. Post a load in minutes, find backhaul freight, and keep your trucks earning on every kilometre.
        </p>

        <div ref={ctaRef} className="mt-8 flex flex-wrap gap-4 opacity-0">
          <Link
            to="/find-loads"
            className="inline-block bg-terracotta text-white text-sm font-medium uppercase tracking-[0.08em] px-7 py-4 hover:bg-terracotta-dark hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            Find Loads
          </Link>
          <Link
            to="/post-load"
            className="inline-block bg-transparent text-white text-sm font-medium uppercase tracking-[0.08em] px-7 py-4 border border-white hover:bg-white hover:text-forest active:scale-[0.98] transition-all duration-300"
          >
            Post a Load
          </Link>
        </div>

        <div ref={badgesRef} className="mt-8 flex flex-wrap gap-3 opacity-0">
          {/* App Store badge */}
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-white text-xs font-medium uppercase tracking-wider cursor-pointer hover:bg-white/20 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            App Store
          </div>
          {/* Google Play badge */}
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-white text-xs font-medium uppercase tracking-wider cursor-pointer hover:bg-white/20 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5.24 0 .48.06.7.17L20.74 11.1c.55.32.74.97.42 1.52-.1.17-.24.31-.42.42L5.2 21.83c-.46.27-1.05.11-1.32-.35-.11-.17-.17-.38-.17-.58l.29-.4zm1.5-15.07v13.14L18.82 12 4.5 5.43z" />
            </svg>
            Google Play
          </div>
        </div>
      </div>

      {/* Floating capability badges */}
      <div ref={pillsRef} className="hidden lg:block absolute z-10 opacity-0" style={{ top: '25%', right: '8%' }}>
        <div className="flex flex-col gap-4">
          <div
            className="bg-white/[0.12] backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-white text-sm font-normal animate-float"
            style={{ animationDelay: '0s' }}
          >
            1-ton to 30-ton trucks
          </div>
          <div
            className="bg-white/[0.12] backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-white text-sm font-normal animate-float"
            style={{ animationDelay: '0.5s', marginLeft: 20 }}
          >
            All major routes
          </div>
          <div
            className="bg-white/[0.12] backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-white text-sm font-normal animate-float"
            style={{ animationDelay: '1s', marginLeft: -10 }}
          >
            Secure payments
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Scroll Text Section
   ────────────────────────────────────────────── */
function ScrollTextSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0.3, y: 24 },
        {
          opacity: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'center center',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 0.7,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-black py-20 lg:py-40"
    >
      <div className="mx-auto px-6 lg:px-10 text-center" style={{ maxWidth: 1440 }}>
        <h2
          ref={textRef}
          className="text-white font-medium leading-[0.9] tracking-[-0.02em] mx-auto"
          style={{ fontSize: 'clamp(48px, 7vw, 96px)', maxWidth: 1000 }}
        >
          Turn Empty Kilometres into Revenue.
        </h2>
        <p
          ref={subRef}
          className="mt-6 font-normal"
          style={{ fontSize: 'clamp(18px, 1.5vw, 28px)', color: 'rgba(212,224,209,0.7)' }}
        >
          Zambia's smart freight marketplace. Built for hauliers. Built for cargo owners.
        </p>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   How It Works Section
   ────────────────────────────────────────────── */
function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hiw-step').forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            delay: i * 0.12,
            scrollTrigger: {
              trigger: step,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      gsap.fromTo(
        '.hiw-image',
        { opacity: 0, scale: 0.97 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.hiw-image',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      num: '01',
      title: 'Post or Find a Load',
      body: 'Cargo owners post freight with route, weight, and vehicle needs. Hauliers browse available loads or list their empty trucks for backhaul matching.',
      icon: <Search size={40} className="text-terracotta" strokeWidth={1.5} />,
    },
    {
      num: '02',
      title: 'Match & Accept',
      body: 'Our platform matches loads to suitable vehicles instantly. Accept with one tap, confirm pickup details, and receive route guidance.',
      icon: <Link2 size={40} className="text-terracotta" strokeWidth={1.5} />,
    },
    {
      num: '03',
      title: 'Track & Pay',
      body: 'Real-time GPS tracking keeps cargo owners informed. Payment is held securely and released on confirmed delivery \u2014 no chasing invoices.',
      icon: <div className="flex gap-2"><MapPin size={40} className="text-terracotta" strokeWidth={1.5} /><Wallet size={40} className="text-terracotta" strokeWidth={1.5} /></div>,
    },
  ];

  return (
    <section ref={sectionRef} className="bg-cream py-20 lg:py-40">
      <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: 1440 }}>
        <div className="mb-16">
          <h2
            className="font-medium text-forest tracking-[-0.02em]"
            style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.0 }}
          >
            How It Works
          </h2>
          <p className="mt-4 text-forest/60" style={{ fontSize: 'clamp(16px, 1.3vw, 22px)', lineHeight: 1.5 }}>
            Three simple steps to smarter freight.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.num} className="hiw-step">
              <span className="font-mono text-terracotta" style={{ fontSize: 48, lineHeight: 1 }}>
                {s.num}
              </span>
              <div className="mt-4 mb-3">{s.icon}</div>
              <h3
                className="font-medium text-forest tracking-[-0.01em]"
                style={{ fontSize: 'clamp(24px, 2.5vw, 36px)', lineHeight: 1.1 }}
              >
                {s.title}
              </h3>
              <p className="mt-3 text-forest/70" style={{ fontSize: 'clamp(14px, 1vw, 18px)', lineHeight: 1.5 }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>

        {/* Image block */}
        <div className="hiw-image relative mt-16 overflow-hidden" style={{ height: 'clamp(250px, 30vw, 400px)' }}>
          <img
            src="/how-it-works-route.jpg"
            alt="Aerial view of Zambian highway"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.7) 100%)' }}
          />
          <p
            className="absolute bottom-0 left-0 p-8 text-white/90 max-w-[400px]"
            style={{ fontSize: 14, lineHeight: 1.4 }}
          >
            Covering every major corridor &mdash; Lusaka, Ndola, Kitwe, Livingstone, and beyond.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Live Stats Section
   ────────────────────────────────────────────── */
function LiveStatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const hasAnimated = useRef(false);
  const { stats, isStatsLoading } = useLoads();

  const displayStats = [
    { target: stats.totalLoads || 1200, suffix: '+', label: 'Active Loads Matched', prefix: '' },
    { target: stats.totalHauliers || 450, suffix: '+', label: 'Verified Hauliers', prefix: '' },
    { target: (stats.totalKmSaved || 3200000) / 1000000, suffix: 'M km', label: 'Empty Kilometres Saved', prefix: '' },
    { target: (stats.totalRevenue || 18000000) / 1000000, suffix: 'M', label: 'Backhaul Earnings Paid', prefix: 'ZMW ' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        onEnter: () => {
          if (hasAnimated.current) return;
          hasAnimated.current = true;

          displayStats.forEach((stat, i) => {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: stat.target,
              duration: 1.5,
              ease: 'power2.out',
              delay: i * 0.1,
              onUpdate: () => {
                setCounts((prev) => {
                  const next = [...prev];
                  next[i] = stat.target < 10 ? parseFloat(obj.val.toFixed(1)) : Math.round(obj.val);
                  return next;
                });
              },
            });
          });
        },
      });

      gsap.utils.toArray<HTMLElement>('.stat-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [displayStats]);

  return (
    <section ref={sectionRef} className="bg-black py-20 lg:py-32">
      <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: 1440 }}>
        <div className="text-center mb-12">
          <h2
            className="font-medium tracking-[-0.01em]"
            style={{ fontSize: 'clamp(28px, 3vw, 48px)', lineHeight: 1.1, color: '#D4E0D1' }}
          >
            By the Numbers
          </h2>
          <p className="mt-3 text-white/50" style={{ fontSize: 'clamp(14px, 1vw, 18px)', lineHeight: 1.5 }}>
            {isStatsLoading ? 'Loading platform activity...' : 'Live platform activity across Zambia.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayStats.map((stat, i) => (
            <div
              key={stat.label}
              className="stat-card bg-sand p-8 lg:p-10 text-center animate-glow-pulse"
            >
              <div
                className="font-mono text-forest"
                style={{ fontSize: 'clamp(48px, 4vw, 64px)', lineHeight: 1 }}
              >
                {stat.prefix}{typeof counts[i] === 'number' && counts[i] % 1 !== 0 ? counts[i].toFixed(1) : counts[i]}{stat.suffix}
              </div>
              <div className="mt-3 text-forest/70" style={{ fontSize: 'clamp(14px, 1vw, 18px)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Load Teaser Section
   ────────────────────────────────────────────── */
function LoadTeaserSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.load-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const loads = [
    { origin: 'Lusaka', dest: 'Ndola', cargo: '30t Cement \u2014 Bulk', price: 'ZMW 4,500', date: 'Pickup: Today' },
    { origin: 'Kitwe', dest: 'Lusaka', cargo: '15t Building Materials', price: 'ZMW 3,800', date: 'Pickup: Tomorrow' },
    { origin: 'Ndola', dest: 'Chipata', cargo: '20t General Freight', price: 'ZMW 5,200', date: 'Pickup: 2 days' },
  ];

  return (
    <section ref={sectionRef} className="bg-cream py-20 lg:py-40">
      <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: 1440 }}>
        <div className="mb-12">
          <h2
            className="font-medium text-forest tracking-[-0.02em]"
            style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.0 }}
          >
            Loads Waiting Right Now
          </h2>
          <p className="mt-4 text-forest/60" style={{ fontSize: 'clamp(16px, 1.3vw, 22px)', lineHeight: 1.5 }}>
            Live freight posted by cargo owners across Zambia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loads.map((load) => (
            <div
              key={`${load.origin}-${load.dest}`}
              className="load-card bg-white border border-black/[0.06] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg group cursor-pointer"
            >
              {/* Route line */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg font-medium text-forest">{load.origin}</span>
                <div className="flex-1 flex items-center gap-1">
                  <div className="h-[2px] w-full bg-terracotta origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
                <span className="text-lg font-medium text-forest">{load.dest}</span>
              </div>

              <p className="text-forest/70 text-base">{load.cargo}</p>
              <p className="mt-2 font-mono text-terracotta" style={{ fontSize: 28, lineHeight: 1 }}>
                {load.price}
              </p>
              <p className="mt-2 text-forest/50 text-sm">{load.date}</p>

              <div className="mt-4">
                <span className="inline-flex items-center gap-1 text-terracotta text-sm font-medium uppercase tracking-wider group-hover:gap-2 transition-all">
                  View Load <ChevronRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/find-loads"
            className="inline-block bg-terracotta text-white text-sm font-medium uppercase tracking-[0.08em] px-7 py-4 hover:bg-terracotta-dark hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            Browse All Loads &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Product Features Section
   ────────────────────────────────────────────── */
function ProductSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.feat-item').forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      gsap.fromTo(
        '.prod-mockup',
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: <Zap size={32} className="text-terracotta" strokeWidth={1.5} />,
      title: 'Smart Matching',
      body: 'Our algorithm matches loads to your vehicle capacity, preferred routes, and availability \u2014 so you never miss a backhaul opportunity.',
    },
    {
      icon: <MapPin size={32} className="text-terracotta" strokeWidth={1.5} />,
      title: 'Live GPS Tracking',
      body: 'Cargo owners track their freight in real time. Hauliers get optimised routes. Everyone knows exactly where the load is.',
    },
    {
      icon: <ShieldCheck size={32} className="text-terracotta" strokeWidth={1.5} />,
      title: 'Secure Escrow Payments',
      body: 'Payment is held securely and released automatically on delivery confirmation. No more delayed payments or disputes.',
    },
    {
      icon: <Wallet size={32} className="text-terracotta" strokeWidth={1.5} />,
      title: 'Transparent Pricing',
      body: 'See the rate before you accept. No hidden fees, no haggling. What you see is what you earn.',
    },
  ];

  return (
    <section ref={sectionRef} className="bg-cream py-20 lg:py-40">
      <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: 1440 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Features */}
          <div>
            <h2
              className="font-medium text-forest tracking-[-0.02em]"
              style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.0 }}
            >
              Your Freight Command Centre
            </h2>
            <div className="mt-12 flex flex-col gap-8">
              {features.map((f) => (
                <div key={f.title} className="feat-item flex gap-4">
                  <div className="flex-shrink-0 mt-1">{f.icon}</div>
                  <div>
                    <h3
                      className="font-medium text-forest tracking-[-0.01em]"
                      style={{ fontSize: 'clamp(22px, 2vw, 36px)', lineHeight: 1.1 }}
                    >
                      {f.title}
                    </h3>
                    <p className="mt-2 text-forest/70" style={{ fontSize: 'clamp(14px, 1vw, 18px)', lineHeight: 1.5 }}>
                      {f.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Mockup */}
          <div className="prod-mockup flex flex-col items-center">
            <img
              src="/app-mockup-find-loads.png"
              alt="Zikuyamo app mockup showing load listing"
              className="w-full max-w-[360px]"
              style={{ filter: 'drop-shadow(0 24px 80px rgba(0,0,0,0.12))' }}
            />
            <p className="mt-6 text-forest/50 text-sm text-center">
              Available on iOS and Android
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Testimonials Section
   ────────────────────────────────────────────── */
function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.test-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            delay: i * 0.12,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const testimonials = [
    {
      quote: 'Before Zikuyamo, I\u2019d drive back from Ndola empty half the time. Now I pick up a backload before I even deliver. My earnings are up 40%.',
      name: 'Mwamba K.',
      role: 'Owner-Operator, Lusaka',
      avatar: '/trucker-portrait.jpg',
    },
    {
      quote: 'The payment system is the best part. I used to wait weeks for invoices. Now I get paid the same day I deliver.',
      name: 'Grace T.',
      role: 'Fleet Manager, Kitwe',
    },
    {
      quote: 'I was sceptical about apps, but this is easier than making a phone call. Post a load, get a truck, done.',
      name: 'Chanda B.',
      role: 'Procurement, Construction Firm',
    },
  ];

  return (
    <section ref={sectionRef} className="bg-cream py-20 lg:py-32">
      <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: 1440 }}>
        <h2
          className="text-center font-medium text-forest tracking-[-0.02em] mb-12"
          style={{ fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1 }}
        >
          Trusted by Hauliers Across Zambia
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="test-card bg-white border border-black/[0.06] p-8 lg:p-9 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-terracotta font-medium" style={{ fontSize: 48, lineHeight: 1 }}>&ldquo;</span>
              <p className="text-forest/80 italic -mt-2" style={{ fontSize: 'clamp(16px, 1.1vw, 22px)', lineHeight: 1.5 }}>
                {t.quote}
              </p>

              <div className="flex items-center gap-3 mt-6">
                {t.avatar ? (
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-sand flex items-center justify-center text-forest font-medium text-lg">
                    {t.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-medium text-forest text-base">{t.name}</p>
                  <p className="text-forest/50 text-sm">{t.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-terracotta fill-terracotta" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   CTA Banner Section
   ────────────────────────────────────────────── */
function CTABannerSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden flex items-center justify-center"
      style={{ height: 'clamp(400px, 40vw, 500px)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/hero-truck-sunset.jpg)' }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 100%), rgba(0,0,0,0.4)',
        }}
      />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 text-center px-6" style={{ maxWidth: 600 }}>
        <h2
          className="text-white font-medium tracking-[-0.02em]"
          style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.0 }}
        >
          Start Moving Smarter Today
        </h2>
        <p className="mt-4 text-white/75" style={{ fontSize: 'clamp(16px, 1.3vw, 22px)', lineHeight: 1.5 }}>
          Join 450+ hauliers and 300+ cargo owners already saving empty kilometres.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-block bg-white text-forest text-sm font-medium uppercase tracking-[0.08em] px-7 py-4 hover:bg-sand hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            Get the App
          </Link>
          <Link
            to="/about"
            className="inline-block bg-transparent text-white text-sm font-medium uppercase tracking-[0.08em] px-7 py-4 border border-white hover:bg-white hover:text-forest active:scale-[0.98] transition-all duration-300"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Home Page
   ────────────────────────────────────────────── */
export default function Home() {
  return (
    <div>
      <HeroSection />
      <ScrollTextSection />
      <HowItWorksSection />
      <LiveStatsSection />
      <LoadTeaserSection />
      <ProductSection />
      <TestimonialsSection />
      <CTABannerSection />
    </div>
  );
}
