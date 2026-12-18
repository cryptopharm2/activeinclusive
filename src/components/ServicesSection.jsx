import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Compass,
  Dumbbell,
  HeartHandshake,
  MoveRight,
  Plus,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import SafeImage from './SafeImage.jsx';
import { SERVICE_CATEGORIES, SERVICES } from '../data/clinicData.js';

const ICON_MAP = {
  Activity,
  MoveRight,
  HeartHandshake,
  ShieldCheck,
  Dumbbell,
  Compass,
  Scale,
  Sparkles,
};

export default function ServicesSection({
  onSelectService,
  onBookClick,
  highlightedServiceId,
}) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="px-3 sm:px-6 pb-6 sm:pb-8">
      <div
        className="mx-auto max-w-[1380px] rounded-[26px] sm:rounded-[32px] p-5 sm:p-10 lg:p-12 shadow-[0_24px_70px_-20px_rgba(26,43,68,0.32)]"
        style={{
          background:
            'linear-gradient(135deg, #26416B 0%, #2D5A7B 45%, #3B7A75 100%)',
        }}
      >
        {/* Top Header Grid */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 flex flex-col items-start gap-5">
              <p className="text-sm font-medium text-[#DCEBF7] tracking-wide">
                Our Services
              </p>
              <button
                type="button"
                onClick={() => onBookClick()}
                className="group inline-flex items-center gap-3 rounded-full bg-white text-[#1A2B44] pl-2.5 pr-5 py-2.5 text-[14px] font-semibold shadow-sm hover:bg-[#EBF4FB] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97848]"
              >
                <span className="w-7 h-7 rounded-full bg-[#D97848] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:rotate-90">
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                </span>
                <span>Book Consultation</span>
              </button>
            </div>

            <div className="lg:col-span-8">
              <h2
                className="font-display font-semibold text-white tracking-[-0.02em] leading-[1.15] text-balance max-w-2xl"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)' }}
              >
                Find the Right Support for Your Recovery Journey.
              </h2>
              <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-white/90 max-w-xl">
                Explore our therapy and rehabilitation services designed around
                your individual needs.
              </p>

              {/* Interactive Filter Controls */}
              <div
                role="tablist"
                aria-label="Filter therapy services"
                className="mt-6 flex flex-wrap items-center gap-2"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveCategory(category.id)}
                      className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isActive
                          ? 'bg-white text-[#1A2B44] shadow-sm'
                          : 'bg-white/15 text-white border border-white/25 hover:bg-white/25'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* 8 Service Cards Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredServices.map((service, index) => {
            const IconComponent = ICON_MAP[service.iconName] || Activity;
            const isHighlighted = highlightedServiceId === service.id;

            return (
              <Reveal key={service.id} delay={index * 50}>
                <article
                  id={`service-${service.id}`}
                  className={`group h-full flex flex-col rounded-[22px] bg-white p-3.5 shadow-[0_14px_34px_-16px_rgba(22,38,62,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-16px_rgba(22,38,62,0.36)] ${
                    isHighlighted ? 'ring-4 ring-[#D97848]' : ''
                  }`}
                >
                  {/* Large Rounded Service Photography */}
                  <div className="relative overflow-hidden rounded-[16px] aspect-[4/3] bg-[#EBF4FB]">
                    <SafeImage
                      src={service.image}
                      alt={`${service.title} at Active Inclusive and Therapy Services`}
                      className={`w-full h-full object-cover ${service.imagePosition} transition-transform duration-500 group-hover:scale-105`}
                      fallbackTitle={service.title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#26416B]/20 via-transparent to-transparent pointer-events-none"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 flex flex-col justify-between pt-4 px-1.5 pb-1.5">
                    <div>
                      <div className="flex items-center gap-2.5 text-[#26416B]">
                        <span className="w-8 h-8 rounded-xl bg-[#EBF4FB] inline-flex items-center justify-center shrink-0">
                          <IconComponent className="w-4 h-4 text-[#3B7A75]" aria-hidden="true" />
                        </span>
                        <span className="text-[12px] font-medium text-[#26416B]/80 tabular-nums">
                          0{SERVICES.findIndex((s) => s.id === service.id) + 1}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-[17.5px] font-semibold leading-[1.3] text-[#1A2B44]">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.58] text-[#1A2B44]/72">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#1A2B44]/8 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#26416B] hover:text-[#3B7A75] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B7A75] rounded py-1"
                      >
                        <span>Learn More</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
