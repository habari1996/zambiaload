import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Find Loads', path: '/find-loads' },
  { label: 'Post a Load', path: '/post-load' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleScroll = useCallback(() => {
    if (isHome) {
      setScrolled(window.scrollY > window.innerHeight * 0.85);
    } else {
      setScrolled(window.scrollY > 50);
    }
  }, [isHome]);

  useEffect(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isTerracotta = isHome && !scrolled;

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          height: 72,
          backgroundColor: isTerracotta ? '#E85D24' : 'rgba(247,242,234,0.9)',
          backdropFilter: isTerracotta ? 'none' : 'blur(12px)',
        }}
      >
        <div className="mx-auto flex h-full items-center justify-between px-6 lg:px-10" style={{ maxWidth: 1440 }}>
          {/* Logo */}
          <Link
            to="/"
            className="text-xl font-semibold uppercase tracking-[0.1em] transition-colors duration-300"
            style={{ color: isTerracotta ? '#FFFFFF' : '#1A2E1A' }}
          >
            ZIKUYAMO
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative text-base font-normal transition-colors duration-300 group"
                style={{ color: isTerracotta ? '#FFFFFF' : '#1A2E1A' }}
              >
                {link.label}
                <span
                  className="absolute left-0 -bottom-1 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  style={{ backgroundColor: isTerracotta ? '#FFFFFF' : '#1A2E1A' }}
                />
              </Link>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="hidden lg:inline-block text-sm font-medium uppercase tracking-[0.08em] transition-all duration-300"
              style={{
                backgroundColor: isTerracotta ? '#FFFFFF' : '#1A2E1A',
                color: isTerracotta ? '#1A2E1A' : '#FFFFFF',
                padding: '12px 24px',
              }}
            >
              Get the App
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X size={24} style={{ color: '#FFFFFF' }} />
              ) : (
                <Menu size={24} style={{ color: isTerracotta ? '#FFFFFF' : '#1A2E1A' }} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
            style={{ backgroundColor: '#E85D24' }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-6 p-2"
              aria-label="Close menu"
            >
              <X size={28} color="#FFFFFF" />
            </button>
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1, ease: 'easeOut' }}
              >
                <Link
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className="text-3xl font-normal text-white"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: NAV_LINKS.length * 0.1, ease: 'easeOut' }}
            >
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-block text-sm font-medium uppercase tracking-[0.08em] bg-white px-6 py-3"
                style={{ color: '#1A2E1A' }}
              >
                Get the App
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
