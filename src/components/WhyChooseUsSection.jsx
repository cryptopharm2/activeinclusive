import {
  Activity,
  ClipboardList,
  HandHeart,
  Heart,
  Sun,
  UserCheck,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import { WHY_CHOOSE_ITEMS } from '../data/clinicData.js';

const ICON_MAP = {
  UserCheck,
  Heart,
  Activity,
  HandHeart,
  ClipboardList,
  Sun,
};

export default function WhyChooseUsSection() {
  return (
    <section className="px-3 sm:px-6 pb-6 sm:pb-8">
      <div className="mx-auto max-w-[1380px] rounded-[26px] sm:rounded-[32px] bg-[#E8F1F9] border border-[#C2DCEF]/75 p-6 sm:p-10 lg:p-14">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#3B7A75] tracking-wide">
                Why Choose Us
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2
                className="font-display font-semibold text-[#1A2B44] tracking-[-0.02em] leading-[1.15] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)' }}
              >
                Care That Puts You First.
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_ITEMS.map((item, index) => {
            const IconComponent = ICON_MAP[item.iconName] || Heart;
            return (
              <Reveal key={item.title} delay={index * 60}>
                <div className="group h-full rounded-[22px] bg-white p-6 sm:p-7 shadow-[0_12px_30px_-18px_rgba(26,43,68,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-16px_rgba(38,65,107,0.2)]">
                  <div className="w-11 h-11 rounded-2xl bg-[#EBF4FB] text-[#26416B] inline-flex items-center justify-center transition-colors duration-200 group-hover:bg-[#26416B] group-hover:text-white">
                    <IconComponent className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-[18.5px] font-semibold text-[#1A2B44]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#1A2B44]/74">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
