import { ArrowDownRight, MapPin, Plus } from 'lucide-react';
import SafeImage from './SafeImage.jsx';
import { CLINIC_INFO, IMAGES } from '../data/clinicData.js';

export default function HeroSection({ onBookClick }) {
  const scrollToServices = () => {
    const el = document.querySelector('#services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-3 sm:pt-5 px-3 sm:px-6 pb-6 sm:pb-8 overflow-hidden"
    >
      {/* Subtle sky-blue ambient canvas matching the clinic's signage theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#D5E6F5]/80 via-[#EAF2FA] to-[#F3F7FB]"
      />

      {/* Rounded white-bordered hero frame */}
      <div className="mx-auto max-w-[1380px] relative rounded-[26px] sm:rounded-[34px] border-[6px] sm:border-[10px] border-white shadow-[0_28px_80px_-20px_rgba(26,43,68,0.22)] overflow-hidden min-h-[620px] sm:min-h-[680px] lg:min-h-[730px] flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <SafeImage
            src={IMAGES.hero}
            alt="Tranquil sunlit landscape reflecting restorative calm and physical wellbeing"
            loading="eager"
            className="w-full h-full object-cover object-center animate-gentle-zoom"
            fallbackTitle="Active Inclusive and Therapy Services"
          />
          {/* Deep Clinical Navy to Healing Teal readability scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(125deg, rgba(22, 38, 62, 0.72) 0%, rgba(38, 65, 107, 0.52) 52%, rgba(45, 96, 92, 0.46) 100%)',
            }}
          />
        </div>

        {/* Hero Editorial Content + Clinic Entrance Showcase */}
        <div className="relative z-10 w-full max-w-[1220px] mx-auto px-5 sm:px-10 pt-24 pb-12 sm:pt-28 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1
              className="font-display text-white font-semibold tracking-[-0.025em] leading-[1.08] text-balance animate-fade-up drop-shadow-[0_2px_18px_rgba(22,38,62,0.3)]"
              style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4.15rem)' }}
            >
              Move Better.
              <br />
              Live Better.
              <br />
              Thrive Beyond Limits.
            </h1>

            <p className="mt-5 sm:mt-6 max-w-xl mx-auto lg:mx-0 text-[15.5px] sm:text-[17px] leading-[1.6] text-white/95 font-normal animate-fade-up-delay-1 drop-shadow-[0_1px_10px_rgba(22,38,62,0.3)]">
              Compassionate, personalized physical therapy and rehabilitation
              services designed to help you regain strength, restore movement,
              and live life with confidence.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-4 animate-fade-up-delay-2">
              <button
                type="button"
                onClick={() => onBookClick()}
                className="group inline-flex items-center gap-3 rounded-full bg-white text-[#1A2B44] pl-2.5 pr-6 py-2.5 text-[14.5px] font-semibold shadow-[0_14px_34px_-10px_rgba(22,38,62,0.35)] hover:bg-[#EBF4FB] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97848]"
              >
                <span className="w-8 h-8 rounded-full bg-[#D97848] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:rotate-90">
                  <Plus className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                </span>
                <span>Book Consultation</span>
              </button>

              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/35 backdrop-blur-md px-6 py-3.5 text-[14.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Our Services</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Clinic Entrance Visual Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-up-delay-2">
            <div className="w-full max-w-[380px] rounded-[24px] bg-white/95 backdrop-blur-md p-3 shadow-[0_24px_60px_-15px_rgba(22,38,62,0.45)]">
              <div className="overflow-hidden rounded-[17px] aspect-[16/10] bg-[#EBF4FB]">
                <SafeImage
                  src={IMAGES.clinicExteriorEntrance}
                  alt="Active Inclusive Therapy Services storefront entrance with accessible ramp in Kado, Jahi, Abuja"
                  loading="eager"
                  className="w-full h-full object-cover object-center scale-[1.06]"
                  fallbackTitle="Active Inclusive Clinic Entrance"
                />
              </div>
              <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-[13.5px] font-semibold text-[#1A2B44] truncate">
                    Active Inclusive Therapy Services
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#1A2B44]/68 truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#3B7A75] shrink-0" aria-hidden="true" />
                    <span className="truncate">{CLINIC_INFO.shortAddress}</span>
                  </p>
                </div>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector('#contact')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-[12px] font-semibold text-[#26416B] hover:text-[#3B7A75] whitespace-nowrap shrink-0"
                >
                  Visit Clinic
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
