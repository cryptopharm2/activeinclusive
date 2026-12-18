import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData.js';

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'px-3 sm:px-6 pt-3' : 'px-5 sm:px-10 pt-5 sm:pt-7'
      }`}
    >
      <div
        className={`mx-auto max-w-[1340px] flex items-center justify-between gap-4 sm:gap-8 transition-all duration-300 rounded-2xl px-4 sm:px-6 ${
          scrolled
            ? 'py-3 bg-white/92 backdrop-blur-xl shadow-[0_12px_36px_-12px_rgba(26,43,68,0.14)] border border-[#26416B]/12'
            : 'py-3 bg-transparent border border-transparent'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B7A75] rounded-xl"
          aria-label="Active Inclusive and Therapy Services Home"
        >
          <BrandMark light={!scrolled} />
        </a>

        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center gap-7 text-[14px] font-medium transition-colors ${
            scrolled ? 'text-[#1A2B44]/85' : 'text-white/95'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B7A75] rounded ${
                scrolled
                  ? 'hover:text-[#26416B] after:bg-[#3B7A75]'
                  : 'hover:text-white after:bg-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onBookClick()}
            className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3B7A75] ${
              scrolled
                ? 'bg-[#26416B] text-white hover:bg-[#1C3254] shadow-sm'
                : 'bg-[#26416B]/90 hover:bg-[#26416B] text-white border border-white/25 backdrop-blur-md shadow-[0_8px_24px_-6px_rgba(26,43,68,0.4)]'
            }`}
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B7A75] ${
              scrolled
                ? 'bg-[#EBF4FB] text-[#1A2B44] hover:bg-[#DCEBF7]'
                : 'bg-white/20 text-white backdrop-blur-md border border-white/25 hover:bg-white/30'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <div
        className={`lg:hidden mx-auto max-w-[1340px] mt-2 overflow-hidden transition-all duration-300 ease-out ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="rounded-[24px] bg-white/95 backdrop-blur-xl border border-[#26416B]/15 shadow-[0_20px_50px_-12px_rgba(26,43,68,0.22)] p-5 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="px-4 py-3 rounded-xl text-[15px] font-medium text-[#1A2B44] hover:bg-[#EBF4FB] hover:text-[#26416B] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-1 border-t border-[#1A2B44]/8 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full inline-flex items-center justify-center rounded-full bg-[#26416B] hover:bg-[#1C3254] text-white font-semibold py-3 px-6 text-sm transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
            <a
              href={CLINIC_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center rounded-full bg-[#EBF4FB] text-[#26416B] font-semibold py-2.5 px-6 text-sm"
            >
              Call {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
