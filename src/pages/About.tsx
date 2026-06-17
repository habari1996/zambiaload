import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  ShieldCheck,
  Zap,
  Wallet,
  MapPin,
  Route,
  Users,
  Globe,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: d, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const staggerChild = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const missionPillars = [
  {
    icon: Route,
    title: 'Reduce Empty Miles',
    body: 'We match returning trucks with cargo heading back along their route, cutting wasted kilometres dramatically.',
  },
  {
    icon: Users,
    title: 'Increase Haulier Earnings',
    body: 'Backhaul revenue means drivers earn more on every trip — turning deadheading into profit.',
  },
  {
    icon: Globe,
    title: 'Connect Cargo Owners to Reliable Transport',
    body: 'Verified hauliers, real-time tracking, and secure payments give cargo owners peace of mind.',
  },
];

const differentiators = [
  {
    icon: ShieldCheck,
    title: 'Verified Hauliers',
    body: 'Every haulier on our platform is identity-verified and vehicle-inspected. No anonymous operators. No surprises.',
  },
  {
    icon: Zap,
    title: 'Instant Matching',
    body: 'Our algorithm matches loads to vehicles in seconds, not hours. Post a load, get a match, move on.',
  },
  {
    icon: Wallet,
    title: 'Secure Payments',
    body: 'Funds held in escrow until delivery is confirmed. Hauliers get paid. Cargo owners get their goods. Everyone wins.',
  },
  {
    icon: MapPin,
    title: 'Nationwide Coverage',
    body: 'From Lusaka to Livingstone, Kitwe to Chipata — we cover every major corridor and emerging route in Zambia.',
  },
];

const cities = [
  'Lusaka',
  'Ndola',
  'Kitwe',
  'Livingstone',
  'Kabwe',
  'Chipata',
  'Solwezi',
  'Kasama',
  'Mongu',
  'Mansa',
];

const stats = [
  { value: '500+', label: 'Trucks Registered' },
  { value: '57+', label: 'Cities Covered' },
  { value: 'K1.2M+', label: 'Saved in Fuel Costs' },
  { value: '98%', label: 'On-Time Delivery Rate' },
];

const team = [
  {
    name: 'Chanda Mulenga',
    role: 'Chief Executive Officer',
    initials: 'CM',
  },
  {
    name: 'Bwalya Tembo',
    role: 'Chief Operations Officer',
    initials: 'BT',
  },
  {
    name: 'Lukundo Banda',
    role: 'Head of Technology',
    initials: 'LB',
  },
  {
    name: 'Mutale Sichone',
    role: 'Head of Partnerships',
    initials: 'MS',
  },
];

/* ------------------------------------------------------------------ */
/*  Zambia SVG Map Component                                           */
/* ------------------------------------------------------------------ */

function ZambiaMap() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className="relative w-full flex justify-center">
      <svg
        viewBox="0 0 500 400"
        className="w-full max-w-[600px]"
        style={{ height: 'auto' }}
      >
        {/* Simplified Zambia outline */}
        <path
          d="M150 80 L200 70 L260 65 L310 75 L340 95 L370 110 L390 140 L400 180 L395 220 L380 260 L360 290 L330 310 L290 325 L250 330 L210 325 L170 310 L140 290 L120 260 L105 220 L100 180 L105 140 L120 110 L150 80 Z"
          fill="transparent"
          stroke="#1A2E1A"
          strokeWidth="1"
          strokeOpacity="0.2"
          style={{
            strokeDasharray: 1200,
            strokeDashoffset: inView ? 0 : 1200,
            transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />

        {/* City dots */}
        {[
          { cx: 230, cy: 180, label: 'Lusaka', isCapital: true },
          { cx: 180, cy: 130, label: 'Kabwe', isCapital: false },
          { cx: 140, cy: 100, label: 'Solwezi', isCapital: false },
          { cx: 310, cy: 120, label: 'Chipata', isCapital: false },
          { cx: 270, cy: 160, label: 'Mansa', isCapital: false },
          { cx: 190, cy: 190, label: 'Mongu', isCapital: false },
          { cx: 260, cy: 200, label: 'Ndola', isCapital: false },
          { cx: 290, cy: 240, label: 'Kitwe', isCapital: false },
          { cx: 240, cy: 280, label: 'Livingstone', isCapital: false },
          { cx: 350, cy: 170, label: 'Kasama', isCapital: false },
        ].map((city, i) => (
          <g key={city.label}>
            <circle
              cx={city.cx}
              cy={city.cy}
              r={city.isCapital ? 6 : 3.5}
              fill={city.isCapital ? '#E85D24' : '#1A2E1A'}
              fillOpacity={city.isCapital ? 1 : 0.4}
              style={{
                transform: inView ? 'scale(1)' : 'scale(0)',
                transformOrigin: `${city.cx}px ${city.cy}px`,
                transition: `transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.8 + i * 0.08}s`,
              }}
            />
            {city.isCapital && (
              <circle
                cx={city.cx}
                cy={city.cy}
                r={10}
                fill="none"
                stroke="#E85D24"
                strokeWidth="1.5"
                strokeOpacity="0.4"
                style={{
                  opacity: inView ? 1 : 0,
                  transition: `opacity 0.5s ease ${1.2}s`,
                }}
              />
            )}
          </g>
        ))}

        {/* Route lines connecting major cities */}
        <g
          style={{
            opacity: inView ? 1 : 0,
            transition: 'opacity 1s ease 1.5s',
          }}
        >
          {[
            ['M230 180', 'L180 130'],
            ['M230 180', 'L260 200'],
            ['M260 200', 'L290 240'],
            ['M260 200', 'L240 280'],
            ['M230 180', 'L310 120'],
            ['M230 180', 'L270 160'],
            ['M180 130', 'L140 100'],
            ['M310 120', 'L350 170'],
          ].map((d, i) => (
            <path
              key={i}
              d={`${d[0]} ${d[1]}`}
              stroke="#E85D24"
              strokeWidth="1"
              strokeOpacity="0.3"
              strokeDasharray="4 4"
              fill="none"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  StatCounter — animates number on scroll                            */
/* ------------------------------------------------------------------ */

function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={delay}
      className="text-center p-8 md:p-10"
      style={{ backgroundColor: '#E6DDD0' }}
    >
      <p
        className="font-mono text-4xl md:text-5xl lg:text-6xl tracking-[0.02em]"
        style={{ color: '#1A2E1A', lineHeight: 1.0 }}
      >
        {value}
      </p>
      <p className="mt-4 text-base font-normal" style={{ color: '#1A2E1A' }}>
        {label}
      </p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  About Page Component                                               */
/* ------------------------------------------------------------------ */

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <div>
      {/* ============================================================ */}
      {/* SECTION 2 — Hero                                            */}
      {/* ============================================================ */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: '60vh' }}
      >
        {/* Background image with Ken Burns */}
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
        >
          <img
            src="/warehouse-zambia.jpg"
            alt="Zambian logistics warehouse"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}
          />
        </motion.div>

        {/* Content */}
        <div
          ref={heroRef}
          className="relative z-10 flex flex-col items-center justify-center text-center px-6"
          style={{ maxWidth: 800, paddingTop: 120, paddingBottom: 80 }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-sm font-medium uppercase tracking-[0.15em]"
            style={{ color: '#E85D24' }}
          >
            About Zikuyamo
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.5,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="mt-4 text-3xl md:text-5xl lg:text-6xl font-medium tracking-[-0.02em] text-white"
            style={{ lineHeight: 1.0 }}
          >
            Transforming Zambian Logistics
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.7,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="mt-6 text-lg md:text-xl font-normal text-white"
            style={{ opacity: 0.75, maxWidth: 520, lineHeight: 1.5 }}
          >
            Born from the belief that every kilometre should count.
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3 — Mission                                         */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#F7F2EA' }}>
        <div
          className="mx-auto px-6 lg:px-10 py-20 md:py-28 lg:py-40"
          style={{ maxWidth: 1440 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left column — text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
            >
              <motion.p
                variants={staggerChild}
                className="text-sm font-medium uppercase tracking-[0.15em]"
                style={{ color: '#E85D24' }}
              >
                Our Mission
              </motion.p>
              <motion.h2
                variants={staggerChild}
                className="mt-4 text-3xl md:text-5xl lg:text-6xl font-medium tracking-[-0.02em]"
                style={{ color: '#1A2E1A', lineHeight: 1.0 }}
              >
                We Eliminate Empty Kilometres
              </motion.h2>
              <motion.p
                variants={staggerChild}
                className="mt-6 text-lg md:text-xl font-normal"
                style={{ color: '#1A2E1A', opacity: 0.7, lineHeight: 1.5 }}
              >
                Zambia&apos;s haulage industry loses millions of Kwacha every year to empty return trips.
                A truck delivers cement from Lusaka to Ndola and drives 325 kilometres back with nothing
                on the flatbed. Zikuyamo was built to solve this — matching that empty truck with a load
                heading south.
              </motion.p>
              <motion.p
                variants={staggerChild}
                className="mt-4 text-base font-normal"
                style={{ color: '#1A2E1A', opacity: 0.6, lineHeight: 1.5 }}
              >
                We&apos;re not just a logistics platform. We&apos;re an income multiplier for hauliers and a
                reliability engine for cargo owners.
              </motion.p>
            </motion.div>

            {/* Right column — image + stat overlay */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{
                duration: 0.8,
                ease: [0.165, 0.84, 0.44, 1] as [number, number, number, number],
                delay: 0.2,
              }}
              className="relative"
            >
              <div className="relative overflow-hidden" style={{ minHeight: 400 }}>
                <img
                  src="/truck-types-lineup.jpg"
                  alt="Truck types lineup"
                  className="w-full h-full object-cover"
                  style={{ minHeight: 400 }}
                />
                {/* Stat overlay */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="absolute bottom-6 right-6 px-8 py-6"
                  style={{ backgroundColor: '#E85D24' }}
                >
                  <p
                    className="font-mono text-3xl md:text-4xl tracking-[0.02em] text-white"
                    style={{ lineHeight: 1.0 }}
                  >
                    3.2M km
                  </p>
                  <p className="mt-2 text-sm font-normal text-white" style={{ opacity: 0.9 }}>
                    Empty kilometres saved to date
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Mission pillars */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 md:mt-24"
          >
            {missionPillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={staggerChild}
                className="p-8"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(0,0,0,0.06)',
                }}
              >
                <pillar.icon
                  size={40}
                  strokeWidth={1.5}
                  style={{ color: '#E85D24' }}
                />
                <h3
                  className="mt-6 text-xl md:text-2xl font-medium tracking-[-0.01em]"
                  style={{ color: '#1A2E1A', lineHeight: 1.1 }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="mt-3 text-base font-normal"
                  style={{ color: '#1A2E1A', opacity: 0.6, lineHeight: 1.5 }}
                >
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4 — Why Zikuyamo (differentiators)                  */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#000000' }}>
        <div
          className="mx-auto px-6 lg:px-10 py-20 md:py-28 lg:py-40"
          style={{ maxWidth: 1440 }}
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-center mb-12 md:mb-16"
          >
            <h2
              className="text-3xl md:text-5xl font-medium tracking-[-0.02em] text-white"
              style={{ lineHeight: 1.0 }}
            >
              Why Zikuyamo?
            </h2>
            <p
              className="mt-4 text-base md:text-lg font-normal mx-auto"
              style={{ color: 'rgba(255,255,255,0.5)', maxWidth: 520, lineHeight: 1.5 }}
            >
              Four reasons hauliers and cargo owners choose us.
            </p>
          </motion.div>

          {/* Feature grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          >
            {differentiators.map((item) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                    },
                  },
                }}
                className="p-8 md:p-10"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <motion.div
                  initial={{ rotate: -10, opacity: 0 }}
                  whileInView={{ rotate: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                >
                  <item.icon
                    size={40}
                    strokeWidth={1.5}
                    style={{ color: '#E85D24' }}
                  />
                </motion.div>
                <h3
                  className="mt-6 text-xl md:text-2xl font-medium text-white tracking-[-0.01em]"
                  style={{ lineHeight: 1.1 }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-3 text-base font-normal"
                  style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}
                >
                  {item.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5 — Zambia-Wide Coverage                             */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#F7F2EA' }}>
        <div
          className="mx-auto px-6 lg:px-10 py-20 md:py-28 lg:py-32"
          style={{ maxWidth: 1440 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-center mb-12 md:mb-16"
          >
            <h2
              className="text-3xl md:text-5xl font-medium tracking-[-0.02em]"
              style={{ color: '#1A2E1A', lineHeight: 1.0 }}
            >
              Zambia-Wide Coverage
            </h2>
            <p
              className="mt-4 text-base md:text-lg font-normal mx-auto"
              style={{ color: '#1A2E1A', opacity: 0.6, maxWidth: 520, lineHeight: 1.5 }}
            >
              Active routes and operations across all ten provinces.
            </p>
          </motion.div>

          {/* SVG Map */}
          <ZambiaMap />

          {/* City pills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.04 } },
            }}
            className="flex flex-wrap justify-center gap-4 mt-10 md:mt-14"
          >
            {cities.map((city, i) => (
              <motion.span
                key={city}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                    },
                  },
                }}
                className="inline-block px-4 py-2 text-sm font-normal"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: `1px solid ${i === 0 ? '#E85D24' : 'rgba(0,0,0,0.1)'}`,
                  color: i === 0 ? '#E85D24' : '#1A2E1A',
                }}
              >
                {city}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION — Stats                                              */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#F7F2EA' }}>
        <div
          className="mx-auto px-6 lg:px-10 py-16 md:py-24 lg:py-32"
          style={{ maxWidth: 1440 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} value={stat.value} label={stat.label} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION — Team                                               */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#FFFFFF' }}>
        <div
          className="mx-auto px-6 lg:px-10 py-20 md:py-28 lg:py-40"
          style={{ maxWidth: 1440 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-center mb-12 md:mb-16"
          >
            <h2
              className="text-3xl md:text-5xl font-medium tracking-[-0.02em]"
              style={{ color: '#1A2E1A', lineHeight: 1.0 }}
            >
              Meet the Team
            </h2>
            <p
              className="mt-4 text-base md:text-lg font-normal mx-auto"
              style={{ color: '#1A2E1A', opacity: 0.6, maxWidth: 520, lineHeight: 1.5 }}
            >
              Zambian logistics professionals building the future of freight.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={staggerChild}
                className="group p-6 md:p-8 text-center transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: '#F7F2EA',
                  border: '1px solid rgba(0,0,0,0.06)',
                }}
              >
                {/* Avatar placeholder */}
                <div
                  className="mx-auto flex items-center justify-center text-2xl font-medium text-white"
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    backgroundColor: '#E85D24',
                  }}
                >
                  {member.initials}
                </div>
                <h3
                  className="mt-6 text-lg md:text-xl font-medium"
                  style={{ color: '#1A2E1A', lineHeight: 1.1 }}
                >
                  {member.name}
                </h3>
                <p
                  className="mt-2 text-sm font-normal"
                  style={{ color: '#1A2E1A', opacity: 0.6 }}
                >
                  {member.role}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6 — CTA Banner                                      */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#E85D24' }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="mx-auto px-6 lg:px-10 py-20 md:py-28 lg:py-32 text-center"
          style={{ maxWidth: 800 }}
        >
          <motion.h2
            variants={staggerChild}
            className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-[-0.02em] text-white"
            style={{ lineHeight: 1.0 }}
          >
            Join the Movement
          </motion.h2>
          <motion.p
            variants={staggerChild}
            className="mt-4 text-lg md:text-xl font-normal text-white mx-auto"
            style={{ opacity: 0.8, maxWidth: 560, lineHeight: 1.5 }}
          >
            Whether you&apos;re a haulier looking for backloads or a cargo owner needing reliable
            transport, Zikuyamo is built for you.
          </motion.p>
          <motion.div
            variants={staggerChild}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
          >
            <Link
              to="/"
              className="inline-block text-sm font-medium uppercase tracking-[0.08em] transition-all duration-300 hover:scale-[1.02]"
              style={{
                backgroundColor: '#FFFFFF',
                color: '#E85D24',
                padding: '16px 28px',
              }}
            >
              Get the App
            </Link>
            <Link
              to="/contact"
              className="inline-block text-sm font-medium uppercase tracking-[0.08em] transition-all duration-300 hover:scale-[1.02]"
              style={{
                backgroundColor: 'transparent',
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.6)',
                padding: '16px 28px',
              }}
            >
              Contact Us
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
