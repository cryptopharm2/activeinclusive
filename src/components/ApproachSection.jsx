import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { APPROACH_STEPS } from '../data/clinicData.js';

export default function ApproachSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="approach" className="px-3 sm:px-6 pb-6 sm:pb-8">
      <div className="mx-auto max-w-[1380px] rounded-[26px] sm:rounded-[32px] bg-white shadow-[0_18px_50px_-24px_rgba(26,43,68,0.1)] p-6 sm:p-10 lg:p-14 relative overflow-hidden">
        {/* Subtle Soft Sky-Teal Ambient Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-[#DCEBF7]/75 to-[#3B7A75]/15 blur-3xl"
        />

        <Reveal>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#3B7A75] tracking-wide">
                Our Approach
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2
                className="font-display font-semibold text-[#1A2B44] tracking-[-0.02em] leading-[1.15] text-balance max-w-2xl"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)' }}
              >
                Your Recovery. Your Goals. Your Journey.
              </h2>
            </div>
          </div>
        </Reveal>

        {/* Four Editorial Steps */}
        <div className="relative z-10 mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {APPROACH_STEPS.map((step, index) => {
            const isSelected = activeStep === index;
            return (
              <Reveal key={step.number} delay={index * 80}>
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`w-full h-full text-left rounded-[22px] p-6 sm:p-7 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B7A75] flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#EBF4FB] to-[#DCEBF7] border border-[#3B7A75]/35 shadow-[0_14px_34px_-16px_rgba(38,65,107,0.2)]'
                      : 'bg-[#F6F8FB] hover:bg-[#EBF4FB]/85 border border-[#1A2B44]/6'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`font-display text-4xl sm:text-[42px] font-semibold tracking-tight tabular-nums leading-none transition-colors ${
                          isSelected ? 'text-[#26416B]' : 'text-[#3B7A75]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`h-1 rounded-full transition-all duration-300 ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#26416B] to-[#D97848] w-12'
                            : 'bg-[#3B7A75]/35 w-8'
                        }`}
                      />
                    </div>

                    <h3 className="mt-6 font-display text-[19px] font-semibold text-[#1A2B44]">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] font-medium leading-[1.55] text-[#1A2B44]/82">
                      {step.description}
                    </p>
                  </div>

                  <p className="mt-4 pt-4 border-t border-[#1A2B44]/8 text-[13.5px] leading-[1.6] text-[#1A2B44]/68">
                    {step.detail}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
