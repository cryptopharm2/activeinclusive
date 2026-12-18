import { useEffect } from 'react';
import { Check, Plus, X } from 'lucide-react';
import SafeImage from './SafeImage.jsx';

export default function ServiceModal({ service, onClose, onBookService }) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#16263E]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-[28px] bg-white shadow-[0_30px_90px_-20px_rgba(22,38,62,0.45)] overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-64 bg-[#EBF4FB]">
          <SafeImage
            src={service.image}
            alt={service.title}
            className={`w-full h-full object-cover ${service.imagePosition}`}
            fallbackTitle={service.title}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1A2B44] inline-flex items-center justify-center shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26416B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#3B7A75]">
            Rehabilitation Service
          </p>
          <h3
            id="service-modal-title"
            className="mt-2 font-display text-2xl sm:text-[28px] font-semibold text-[#1A2B44] leading-tight"
          >
            {service.title}
          </h3>
          <p className="mt-4 text-[15.5px] leading-[1.68] text-[#1A2B44]/78">
            {service.overview}
          </p>

          <div className="mt-6 rounded-[20px] bg-[#EBF4FB] p-5">
            <p className="text-sm font-semibold text-[#1A2B44]">
              What Sessions Typically Focus On
            </p>
            <ul className="mt-3 space-y-2.5">
              {service.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-[14px] text-[#1A2B44]/85"
                >
                  <span className="w-5 h-5 rounded-full bg-[#3B7A75] text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-2.5 text-sm font-medium text-[#1A2B44]/75 hover:bg-[#F6F8FB] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookService(service.title);
              }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#26416B] hover:bg-[#1C3254] text-white pl-2.5 pr-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-[#D97848] text-white inline-flex items-center justify-center">
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
              </span>
              <span>Book Consultation for This Service</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
