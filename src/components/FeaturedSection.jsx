import { Plus } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SafeImage from './SafeImage.jsx';
import { IMAGES } from '../data/clinicData.js';

export default function FeaturedSection({ onBookClick }) {
  return (
    <section className="px-3 sm:px-6 pb-6 sm:pb-8">
      <Reveal>
        <div className="mx-auto max-w-[1380px] relative rounded-[26px] sm:rounded-[34px] border-[6px] sm:border-[10px] border-white shadow-[0_24px_70px_-20px_rgba(26,43,68,0.2)] overflow-hidden min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center justify-center">
          <div className="absolute inset-0">
            <SafeImage
              src={IMAGES.featured}
              alt="Nigerian physiotherapist gently guiding a patient through shoulder and mobility rehabilitation in Abuja"
              className="w-full h-full object-cover object-center"
              fallbackTitle="Compassionate Physiotherapy Care"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(22, 38, 62, 0.45) 0%, rgba(38, 65, 107, 0.52) 55%, rgba(22, 38, 62, 0.72) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 py-16 text-center">
            <h2
              className="font-display font-semibold text-white tracking-[-0.025em] leading-[1.12] text-balance drop-shadow-[0_2px_18px_rgba(22,38,62,0.35)]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)' }}
            >
              Your Journey to Better Movement Starts Here.
            </h2>

            <p className="mt-5 max-w-xl mx-auto text-[15.5px] sm:text-[17px] leading-[1.6] text-white/95 drop-shadow-[0_1px_10px_rgba(22,38,62,0.35)]">
              Get compassionate support from a team committed to helping you move
              with greater confidence.
            </p>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => onBookClick()}
                className="group inline-flex items-center gap-3 rounded-full bg-white text-[#1A2B44] pl-2.5 pr-6 py-2.5 text-[14.5px] font-semibold shadow-[0_14px_34px_-10px_rgba(22,38,62,0.35)] hover:bg-[#EBF4FB] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97848]"
              >
                <span className="w-8 h-8 rounded-full bg-[#D97848] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:rotate-90">
                  <Plus className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                </span>
                <span>Book Your Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
