import { CalendarCheck, Phone } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { CLINIC_INFO } from '../data/clinicData.js';

export default function CtaBannerSection({ onBookClick }) {
  return (
    <section className="px-3 sm:px-6 pb-6 sm:pb-8">
      <Reveal>
        <div
          className="mx-auto max-w-[1380px] rounded-[26px] sm:rounded-[32px] px-6 py-14 sm:px-12 sm:py-20 text-center relative overflow-hidden shadow-[0_24px_70px_-20px_rgba(26,43,68,0.36)]"
          style={{
            background:
              'linear-gradient(125deg, #1E355B 0%, #26416B 48%, #3B7A75 100%)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-white/12 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2
              className="font-display font-semibold text-white tracking-[-0.025em] leading-[1.14] text-balance"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.1rem)' }}
            >
              Take the First Step Towards Better Movement.
            </h2>

            <p className="mt-4 sm:mt-5 text-[15.5px] sm:text-[17px] leading-[1.65] text-white/90">
              Your journey towards improved mobility and physical wellbeing starts
              with a conversation.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={CLINIC_INFO.phoneHref}
                className="group inline-flex items-center gap-3 rounded-full bg-white text-[#1A2B44] pl-2.5 pr-6 py-2.5 text-[14.5px] font-semibold shadow-[0_14px_34px_-10px_rgba(22,38,62,0.3)] hover:bg-[#EBF4FB] hover:scale-[1.02] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97848]"
              >
                <span className="w-8 h-8 rounded-full bg-[#D97848] text-white inline-flex items-center justify-center">
                  <Phone className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                </span>
                <span>Call Us Today</span>
              </a>

              <button
                type="button"
                onClick={() => onBookClick()}
                className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md px-6 py-3.5 text-[14.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Request Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
