import { MapPin, Phone } from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import { CLINIC_INFO, NAV_LINKS, SERVICES } from '../data/clinicData.js';

export default function Footer({ onNavigateService }) {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#16263E] text-white pt-16 pb-10 px-6 sm:px-10 rounded-t-[28px] sm:rounded-t-[36px]">
      <div className="mx-auto max-w-[1340px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark light size="lg" />
            <p className="text-[14.5px] leading-[1.68] text-white/75 max-w-sm">
              Compassionate, personalized physical therapy and inclusive
              rehabilitation support in Kado, Jahi, Abuja—helping individuals
              restore movement, build strength, and live with greater confidence.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="hover:text-[#9EC5E8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
              Therapy Services
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateService(service.id)}
                    className="text-left hover:text-[#9EC5E8] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Visit &amp; Contact
            </h3>
            <div className="flex items-start gap-3 text-[14px] leading-[1.6] text-white/75">
              <MapPin
                className="w-4 h-4 text-[#9EC5E8] shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>{CLINIC_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3 text-[14px] text-white/85">
              <Phone className="w-4 h-4 text-[#D97848] shrink-0" aria-hidden="true" />
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-semibold hover:text-[#D97848] transition-colors tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/60">
          <p>
            &copy; 2026 Active Inclusive and Therapy Services. All Rights
            Reserved.
          </p>
          <p>Kado, Jahi 900108, Abuja, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
