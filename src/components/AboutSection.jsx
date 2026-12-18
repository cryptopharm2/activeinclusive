import Reveal from './Reveal.jsx';
import SafeImage from './SafeImage.jsx';
import { ABOUT_PILLARS, IMAGES } from '../data/clinicData.js';

export default function AboutSection() {
  return (
    <section id="about" className="px-3 sm:px-6 pb-6 sm:pb-8">
      <div className="mx-auto max-w-[1380px] rounded-[26px] sm:rounded-[32px] bg-white shadow-[0_18px_50px_-24px_rgba(26,43,68,0.1)] p-4 sm:p-8 lg:p-10">
        {/* Top Wide Panoramic Clinic Banner */}
        <Reveal>
          <div className="overflow-hidden rounded-[20px] sm:rounded-[24px] aspect-[16/7] sm:aspect-[16/5.4] bg-[#EBF4FB]">
            <SafeImage
              src={IMAGES.about}
              alt="Serene modern physical therapy and rehabilitation sanctuary in Abuja, Nigeria"
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              fallbackTitle="Active Inclusive Rehabilitation Sanctuary"
            />
          </div>
        </Reveal>

        {/* Editorial Split Content */}
        <Reveal delay={100}>
          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start px-1 sm:px-2">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#3B7A75] tracking-wide">
                About Us
              </p>
            </div>
            <div className="lg:col-span-8 max-w-3xl">
              <h2
                className="font-display font-semibold text-[#1A2B44] tracking-[-0.02em] leading-[1.18] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3.1vw, 2.75rem)' }}
              >
                Helping You Move Freely, Recover Strongly, and Live Fully.
              </h2>
              <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#1A2B44]/76 max-w-[68ch]">
                Active Inclusive and Therapy Services is committed to providing
                compassionate, personalized physical therapy and rehabilitation
                support. We focus on helping individuals improve mobility, build
                strength, manage physical limitations, and achieve greater
                independence through patient-centered care.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Three Animated Care Pillars */}
        <Reveal delay={180}>
          <div className="mt-12 sm:mt-16 pt-10 border-t border-[#1A2B44]/8 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 px-1 sm:px-2">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="group flex flex-col">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#26416B] tabular-nums transition-colors duration-300 group-hover:text-[#3B7A75]">
                    {pillar.index}
                  </span>
                  <span className="h-[2px] flex-1 bg-[#EBF4FB] rounded-full overflow-hidden">
                    <span
                      className="block h-full bg-gradient-to-r from-[#26416B] via-[#3B7A75] to-[#D97848] origin-left transition-transform duration-700 group-hover:scale-x-100"
                      style={{
                        transform: `scaleX(${0.55 + idx * 0.15})`,
                      }}
                    />
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[19px] font-semibold text-[#1A2B44]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#1A2B44]/72">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Sky-Teal-Navy Transition Band */}
        <div
          aria-hidden="true"
          className="mt-12 sm:mt-14 h-12 sm:h-16 rounded-[18px] sm:rounded-[22px] opacity-95"
          style={{
            background:
              'linear-gradient(110deg, #DCEBF7 0%, #4A8783 48%, #26416B 100%)',
          }}
        />
      </div>
    </section>
  );
}
