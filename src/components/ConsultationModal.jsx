import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Phone, Send, X } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../data/clinicData.js';

export default function ConsultationModal({
  isOpen,
  initialService = '',
  onClose,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: initialService || SERVICES[0].title,
    preferredWindow: 'Morning',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        service: initialService || prev.service || SERVICES[0].title,
      }));
      setErrors({});
      setResult(null);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/[^\d+]/g, '');
    if (!digits || digits.length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = 'Please enter a valid email address.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    setResult(null);

    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Could not submit consultation request.');
      }
      setResult({
        type: 'success',
        referenceId: data.referenceId,
        message:
          data.message ||
          'Your consultation request has been received by our clinic intake desk.',
      });
    } catch (err) {
      setResult({
        type: 'error',
        message:
          err?.message ||
          'Unable to submit online right now. Please call 08129295100 directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#16263E]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-[28px] bg-white shadow-[0_30px_90px_-20px_rgba(22,38,62,0.45)] overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-6 py-6 sm:px-8 text-white flex items-start justify-between gap-4"
          style={{
            background: 'linear-gradient(125deg, #26416B 0%, #3B7A75 100%)',
          }}
        >
          <div>
            <p className="text-xs font-medium text-[#DCEBF7]">
              Active Inclusive and Therapy Services
            </p>
            <h3
              id="booking-modal-title"
              className="mt-1 font-display text-2xl font-semibold"
            >
              Book Consultation
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
          {result?.type === 'success' ? (
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#E6F4F1] border border-[#3B7A75]/45 p-5 flex items-start gap-3.5">
                <CheckCircle2
                  className="w-6 h-6 text-[#3B7A75] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="font-display text-base font-semibold text-[#1A2B44]">
                    Consultation Request Logged
                  </h4>
                  <p className="mt-1 text-sm text-[#1A2B44]/85">
                    {result.message}
                  </p>
                  <p className="mt-2 text-xs text-[#1A2B44]/70 tabular-nums">
                    Reference: {result.referenceId} · Service: {form.service}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#EBF4FB] text-[#26416B] font-semibold px-5 py-2.5 text-sm"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[#26416B] text-white font-semibold px-6 py-2.5 text-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[13px] font-medium text-[#1A2B44] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, name: e.target.value }));
                      setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Your name"
                    className={`w-full rounded-xl bg-[#F6F8FB] px-4 py-3 text-sm border focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35 ${
                      errors.name ? 'border-red-500' : 'border-[#1A2B44]/10'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[13px] font-medium text-[#1A2B44] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, phone: e.target.value }));
                      setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="e.g. 0812 929 5100"
                    className={`w-full rounded-xl bg-[#F6F8FB] px-4 py-3 text-sm border focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35 ${
                      errors.phone ? 'border-red-500' : 'border-[#1A2B44]/10'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[13px] font-medium text-[#1A2B44] mb-1.5"
                  >
                    Service of Interest
                  </label>
                  <select
                    id="booking-service"
                    value={form.service}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, service: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#F6F8FB] px-3.5 py-3 text-sm border border-[#1A2B44]/10 focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-window"
                    className="block text-[13px] font-medium text-[#1A2B44] mb-1.5"
                  >
                    Preferred Callback Window
                  </label>
                  <select
                    id="booking-window"
                    value={form.preferredWindow}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, preferredWindow: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#F6F8FB] px-3.5 py-3 text-sm border border-[#1A2B44]/10 focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35"
                  >
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-[13px] font-medium text-[#1A2B44] mb-1.5"
                >
                  Email Address (Optional)
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, email: e.target.value }));
                    setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl bg-[#F6F8FB] px-4 py-3 text-sm border focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35 ${
                    errors.email ? 'border-red-500' : 'border-[#1A2B44]/10'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-[13px] font-medium text-[#1A2B44] mb-1.5"
                >
                  Brief Notes (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, notes: e.target.value }))
                  }
                  placeholder="Share any movement goals or questions ahead of your initial consultation..."
                  className="w-full rounded-xl bg-[#F6F8FB] px-4 py-3 text-sm border border-[#1A2B44]/10 focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35 resize-none"
                />
              </div>

              {result?.type === 'error' && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 flex items-start gap-2.5 text-sm text-red-800">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{result.message}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#26416B] hover:text-[#3B7A75]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Or call {CLINIC_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#26416B] hover:bg-[#1C3254] disabled:opacity-65 text-white font-semibold px-6 py-3 text-sm transition-colors cursor-pointer"
                >
                  <span>
                    {submitting ? 'Submitting...' : 'Submit Consultation Request'}
                  </span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
