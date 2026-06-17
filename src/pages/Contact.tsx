import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  Send,
  MessageSquare,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */



/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    details: 'Mon–Fri, 8:00–17:00 CAT. Speak to our operations team.',
    action: '+260 211 234 567',
    href: 'tel:+260211234567',
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: 'For general enquiries, support, and partnership proposals.',
    action: 'support@zikuyamo.co.zm',
    href: 'mailto:support@zikuyamo.co.zm',
  },
  {
    icon: MessageSquare,
    title: 'WhatsApp',
    details: 'Quick replies during business hours on our dedicated line.',
    action: '+260 97 123 4567',
    href: 'https://wa.me/260971234567',
  },
];

const officeHours = [
  { day: 'Monday – Friday', hours: '08:00 – 17:00 CAT' },
  { day: 'Saturday', hours: '09:00 – 13:00 CAT' },
  { day: 'Sunday', hours: 'Closed' },
];

const faqItems = [
  {
    question: 'How does the Zikuyamo platform work?',
    answer:
      'Cargo owners post loads with details like route, weight, and vehicle type needed. Verified hauliers browse available loads and bid or accept instantly. Our algorithm matches based on proximity, vehicle fit, and route alignment. Once matched, hauliers collect the cargo, deliver it, and payment is released from escrow upon delivery confirmation.',
  },
  {
    question: 'How much does it cost to post a load?',
    answer:
      'Posting a load on Zikuyamo is completely free for cargo owners. You only pay the agreed haulage fee to the driver on successful delivery.',
  },
  {
    question: 'How do I join as a haulier?',
    answer:
      'Download the Zikuyamo app, complete your profile with vehicle details and documentation, pass our verification process, and start browsing available loads immediately.',
  },
  {
    question: 'How are payments handled?',
    answer:
      'Cargo owners deposit the haulage fee into our secure escrow system when posting a load. The funds are released to the haulier automatically upon confirmed delivery.',
  },
  {
    question: 'How do you verify hauliers?',
    answer:
      'Every haulier undergoes identity verification (NRC or passport), driver\'s licence validation, vehicle inspection, and background checks before being approved on the platform.',
  },
  {
    question: 'Is my cargo insured during transport?',
    answer:
      'Yes, all loads transported through Zikuyamo are covered by our goods-in-transit insurance policy up to ZMW 500,000 per load. Additional coverage can be arranged for high-value cargo.',
  },
  {
    question: 'What happens if there is a dispute?',
    answer:
      'Our dedicated dispute resolution team steps in within 24 hours. We review GPS tracking data, delivery confirmations, and both parties\' accounts to reach a fair resolution. Most disputes are resolved within 48 hours.',
  },
];

/* ------------------------------------------------------------------ */
/*  FAQ Accordion Item                                                 */
/* ------------------------------------------------------------------ */

function FaqItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className="border-b"
      style={{ borderColor: 'rgba(0,0,0,0.08)' }}
    >
      <button
        onClick={onClick}
        className="flex items-center justify-between w-full py-6 text-left group"
      >
        <span
          className="text-base md:text-lg font-medium pr-4"
          style={{ color: '#1A2E1A', lineHeight: 1.3 }}
        >
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          className="flex-shrink-0"
          style={{ color: '#1A2E1A', opacity: 0.4 }}
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="overflow-hidden"
          >
            <p
              className="pb-6 text-base font-normal"
              style={{ color: '#1A2E1A', opacity: 0.7, lineHeight: 1.5 }}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact Form Component                                             */
/* ------------------------------------------------------------------ */

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    border: '1px solid rgba(0,0,0,0.12)',
    borderRadius: 0,
    backgroundColor: '#FFFFFF',
    fontFamily: '"DM Sans", sans-serif',
    fontSize: 16,
    fontWeight: 400,
    color: '#1A2E1A',
    outline: 'none',
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: '#1A2E1A' }}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Your full name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#E85D24'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)'; }}
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: '#1A2E1A' }}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#E85D24'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)'; }}
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium mb-2" style={{ color: '#1A2E1A' }}>
          Phone <span style={{ opacity: 0.5 }}>(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+260 XXX XXX XXX"
          value={formData.phone}
          onChange={handleChange}
          style={inputStyle}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#E85D24'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)'; }}
        />
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium mb-2" style={{ color: '#1A2E1A' }}>
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          style={{
            ...inputStyle,
            appearance: 'auto',
            cursor: 'pointer',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#E85D24'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)'; }}
        >
          <option value="General Enquiry">General Enquiry</option>
          <option value="Become a Haulier">Become a Haulier</option>
          <option value="Post a Load">Post a Load</option>
          <option value="Technical Support">Technical Support</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: '#1A2E1A' }}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="How can we help you?"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          style={{
            ...inputStyle,
            resize: 'vertical',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#E85D24'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)'; }}
        />
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-[0.08em] text-white transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] mt-2"
        style={{
          backgroundColor: '#E85D24',
          padding: '16px 28px',
        }}
      >
        {submitted ? (
          <span>Message Sent!</span>
        ) : (
          <>
            <Send size={16} />
            Send Message
          </>
        )}
      </button>

      <p className="text-center text-sm mt-2" style={{ color: '#1A2E1A', opacity: 0.5 }}>
        We typically respond within 24 hours.
      </p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact Page Component                                             */
/* ------------------------------------------------------------------ */

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <div>
      {/* ============================================================ */}
      {/* SECTION 2 — Hero                                            */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#1A2E1A' }}>
        <div
          ref={heroRef}
          className="mx-auto px-6 lg:px-10"
          style={{ maxWidth: 1440, paddingTop: 120, paddingBottom: 64 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-[-0.02em] text-white"
            style={{ lineHeight: 1.0 }}
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="mt-4 text-lg md:text-xl font-normal text-white"
            style={{ opacity: 0.7, maxWidth: 520, lineHeight: 1.5 }}
          >
            Have questions about posting a load, joining as a haulier, or partnership
            opportunities? We&apos;re here to help.
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3 — Contact Methods                                 */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#F7F2EA' }}>
        <div
          className="mx-auto px-6 lg:px-10 py-20 md:py-28 lg:py-32"
          style={{ maxWidth: 1440 }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-3xl md:text-5xl font-medium tracking-[-0.02em] text-center mb-12 md:mb-16"
            style={{ color: '#1A2E1A', lineHeight: 1.0 }}
          >
            How Can We Help?
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {contactMethods.map((method) => (
              <motion.div
                key={method.title}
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
                className="flex flex-col items-center text-center p-8 md:p-10 transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(0,0,0,0.06)',
                }}
              >
                <motion.div
                  initial={{ y: -5, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                >
                  <method.icon
                    size={40}
                    strokeWidth={1.5}
                    style={{ color: '#E85D24' }}
                  />
                </motion.div>
                <h3
                  className="mt-5 text-xl md:text-2xl font-medium tracking-[-0.01em]"
                  style={{ color: '#1A2E1A', lineHeight: 1.1 }}
                >
                  {method.title}
                </h3>
                <p
                  className="mt-3 text-base font-normal"
                  style={{ color: '#1A2E1A', opacity: 0.7, lineHeight: 1.5 }}
                >
                  {method.details}
                </p>
                <a
                  href={method.href}
                  className="mt-5 inline-block text-sm font-medium uppercase tracking-[0.08em] transition-opacity duration-300 hover:opacity-70"
                  style={{ color: '#E85D24' }}
                >
                  {method.action}
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4 — Contact Form + Office Info                      */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#FFFFFF' }}>
        <div
          className="mx-auto px-6 lg:px-10 py-20 md:py-28 lg:py-32"
          style={{ maxWidth: 1440 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left column — Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="lg:col-span-3"
            >
              <h2
                className="text-xl md:text-2xl font-medium tracking-[-0.01em]"
                style={{ color: '#1A2E1A', lineHeight: 1.1 }}
              >
                Send us a Message
              </h2>
              <div className="mt-8">
                <ContactForm />
              </div>
            </motion.div>

            {/* Right column — Office info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.165, 0.84, 0.44, 1] as [number, number, number, number],
              }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              {/* Office card */}
              <div className="p-8 md:p-10" style={{ backgroundColor: '#F7F2EA' }}>
                <div className="flex items-center gap-3 mb-6">
                  <MapPin size={24} strokeWidth={1.5} style={{ color: '#E85D24' }} />
                  <h3
                    className="text-xl md:text-2xl font-medium tracking-[-0.01em]"
                    style={{ color: '#1A2E1A', lineHeight: 1.1 }}
                  >
                    Office
                  </h3>
                </div>

                <div className="space-y-2" style={{ color: '#1A2E1A', opacity: 0.7 }}>
                  <p className="text-base font-normal leading-relaxed">
                    Plot 123 Great East Road
                    <br />
                    Lusaka, Zambia
                  </p>
                </div>

                {/* Office hours */}
                <div className="mt-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={18} strokeWidth={1.5} style={{ color: '#E85D24' }} />
                    <span className="text-sm font-medium" style={{ color: '#1A2E1A' }}>
                      Office Hours
                    </span>
                  </div>
                  <div className="space-y-2">
                    {officeHours.map((item) => (
                      <div
                        key={item.day}
                        className="flex justify-between text-sm font-normal"
                        style={{ color: '#1A2E1A', opacity: 0.7 }}
                      >
                        <span>{item.day}</span>
                        <span>{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Emergency line */}
                <div className="mt-8 pt-6" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                  <p className="text-sm font-normal" style={{ color: '#E85D24' }}>
                    Emergency: +260 97 123 4567
                  </p>
                </div>
              </div>

              {/* Map placeholder */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex items-center justify-center"
                style={{
                  height: 200,
                  backgroundColor: '#E6DDD0',
                  border: '1px solid rgba(0,0,0,0.08)',
                }}
              >
                <div className="text-center">
                  <MapPin size={24} strokeWidth={1.5} className="mx-auto mb-2" style={{ color: '#1A2E1A', opacity: 0.3 }} />
                  <span className="text-sm font-normal" style={{ color: '#1A2E1A', opacity: 0.4 }}>
                    Interactive Map
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5 — FAQ                                             */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#F7F2EA' }}>
        <div
          className="mx-auto px-6 lg:px-10 py-20 md:py-28 lg:py-32"
          style={{ maxWidth: 800 }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-3xl md:text-5xl font-medium tracking-[-0.02em] text-center mb-12 md:mb-16"
            style={{ color: '#1A2E1A', lineHeight: 1.0 }}
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06 } },
            }}
          >
            {faqItems.map((item, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                    },
                  },
                }}
              >
                <FaqItem
                  question={item.question}
                  answer={item.answer}
                  isOpen={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Additional CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <p className="text-base font-normal mb-4" style={{ color: '#1A2E1A', opacity: 0.6 }}>
              Still have questions?
            </p>
            <Link
              to="/contact"
              className="inline-block text-sm font-medium uppercase tracking-[0.08em] text-white transition-all duration-300 hover:scale-[1.02]"
              style={{
                backgroundColor: '#E85D24',
                padding: '14px 28px',
              }}
            >
              Contact Support
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
