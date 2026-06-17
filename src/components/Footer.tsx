import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Find Loads', path: '/find-loads' },
  { label: 'Post a Load', path: '/post-load' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Terms', path: '#' },
  { label: 'Privacy', path: '#' },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#E85D24' }}>
      <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: 1440 }}>
        {/* Top area */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pt-16 pb-10">
          <Link
            to="/"
            className="text-xl font-semibold uppercase tracking-[0.1em] text-white"
          >
            ZIKUYAMO
          </Link>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-white text-sm">
            <a href="mailto:support@zikuyamo.co.zm" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
              <Mail size={16} />
              support@zikuyamo.co.zm
            </a>
            <a href="tel:+260211234567" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
              <Phone size={16} />
              +260 211 234 567
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={16} />
              Lusaka, Zambia
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />

        {/* Nav links */}
        <div className="flex flex-wrap gap-x-8 gap-y-3 py-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="text-white text-base font-normal hover:opacity-70 transition-opacity"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Bottom */}
        <div className="h-px w-full" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-8">
          <p className="text-white text-sm opacity-80">
            &copy; 2025 Zikuyamo Logistics Ltd
          </p>
          <div className="flex items-center gap-4">
            {/* Facebook */}
            <a href="#" className="text-white hover:opacity-70 transition-opacity" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            {/* Twitter/X */}
            <a href="#" className="text-white hover:opacity-70 transition-opacity" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="text-white hover:opacity-70 transition-opacity" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
