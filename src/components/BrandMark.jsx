export default function BrandMark({ light = false, size = 'md' }) {
  const badgeSize = size === 'lg' ? 'w-11 h-11' : 'w-10 h-10';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center justify-center rounded-full bg-white p-1 shadow-[0_4px_14px_-4px_rgba(37,35,51,0.22)] transition-transform duration-200 ${badgeSize} ${
          light
            ? 'ring-2 ring-white/40'
            : 'ring-1 ring-[#1A2B44]/10'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
          {/* Outer Navy Crescent Arc (left & bottom sweep) */}
          <path
            d="M44.5 11.2C33.5 5.4 18.8 8.7 11.8 19.6C4.8 30.5 7.4 45.3 17.6 53.1C27.2 60.4 41.2 59.3 49.7 50.6C40.9 56.4 29.1 55.9 20.8 49.2C11.9 42.1 9.8 29.3 15.9 19.8C22 10.4 34.3 7.6 44.5 11.2Z"
            fill="#2D456F"
          />

          {/* Inner Teal Crescent Arc (top & right sweep) */}
          <path
            d="M17.2 15.4C26.4 8.2 39.8 8.6 48.5 16.5C57.6 24.7 59.1 38.6 52 48.5C45.3 57.7 32.5 60.6 22.1 55.5C31.7 57.8 42 54.1 47.7 46C53.7 37.4 52.3 25.4 44.5 18.5C36.9 11.7 25.5 11.2 17.2 15.4Z"
            fill="#3E7877"
          />

          {/* Terracotta-Orange Head */}
          <circle cx="32" cy="19.5" r="3.6" fill="#C96A43" />

          {/* Teal Outstretched Arms & Upper Torso */}
          <path
            d="M21.2 21.4C20.7 20.9 21.3 20.1 22 20.5C25.5 22.8 28.4 24.7 32 24.7C35.6 24.7 38.5 22.8 42 20.5C42.7 20.1 43.3 20.9 42.8 21.4C39.2 25.2 36.2 28.5 35.1 33.4L28.9 33.4C27.8 28.5 24.8 25.2 21.2 21.4Z"
            fill="#3E7877"
          />

          {/* Navy Lower Torso & Legs */}
          <path
            d="M28.9 33.2H35.1C35.8 37.9 37.1 42.6 38.7 47.1C39 47.9 37.8 48.4 37.3 47.6C35.4 44.5 33.7 40.9 32 37.6C30.3 40.9 28.6 44.5 26.7 47.6C26.2 48.4 25 47.9 25.3 47.1C26.9 42.6 28.2 37.9 28.9 33.2Z"
            fill="#2D456F"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-display text-[13px] sm:text-[14px] font-bold tracking-[0.06em] uppercase ${
            light ? 'text-white' : 'text-[#1A2B44]'
          }`}
        >
          ACTIVE INCLUSIVE
        </span>
        <span
          className={`font-display text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase mt-1 ${
            light ? 'text-white/85' : 'text-[#3B7A75]'
          }`}
        >
          THERAPY SERVICES
        </span>
      </span>
    </span>
  );
}
