import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import SafeImage from './SafeImage.jsx';
import { CLINIC_INFO, IMAGES } from '../data/clinicData.js';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/[^\d+]/g, '');
    if (!digits || digits.length < 7) {
      nextErrors.phone = 'Please provide a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState) {
      setSubmitState(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitState(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Unable to submit your inquiry right now.');
      }

      setSubmitState({
        type: 'success',
        referenceId: data.referenceId,
        message:
          data.message ||
          'Your inquiry has been logged by our clinic intake server.',
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setSubmitState({
        type: 'error',
        message:
          err?.message ||
          'We could not reach the clinic intake server. Please call 08129295100 directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="px-3 sm:px-6 pb-8 sm:pb-12">
      <div className="mx-auto max-w-[1380px] rounded-[26px] sm:rounded-[32px] bg-white shadow-[0_18px_50px_-24px_rgba(26,43,68,0.1)] p-6 sm:p-10 lg:p-14">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#3B7A75] tracking-wide">
                Contact Us
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2
                className="font-display font-semibold text-[#1A2B44] tracking-[-0.02em] leading-[1.15] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)' }}
              >
                We&apos;re Here to Help You Move Forward.
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Clinic Photo, Address, Phone, Hours & Map */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-[24px] bg-[#F6F8FB] border border-[#1A2B44]/8 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-6 overflow-hidden rounded-[18px] aspect-[4/5] bg-[#EBF4FB]">
                <SafeImage
                  src={IMAGES.clinicExteriorPrimary}
                  alt="Active Inclusive Therapy Services clinic storefront exterior and signage in Abuja"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="Active Inclusive Clinic Exterior"
                />
              </div>
              <div className="sm:col-span-6 space-y-2 px-1">
                <p className="text-xs font-semibold text-[#3B7A75]">
                  Our Clinic Space
                </p>
                <h3 className="font-display text-[17px] font-semibold leading-snug text-[#1A2B44]">
                  Welcoming &amp; Step-Free Access
                </h3>
                <p className="text-[13.5px] leading-[1.58] text-[#1A2B44]/74">
                  Located in Kado, Jahi, Abuja, with an accessible entrance ramp
                  designed for comfortable arrival.
                </p>
              </div>
            </div>

            <div className="rounded-[24px] bg-[#F6F8FB] border border-[#1A2B44]/8 p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="font-display text-base font-bold tracking-[0.04em] uppercase text-[#1A2B44]">
                  {CLINIC_INFO.name}
                </h3>
                <p className="mt-1 text-sm text-[#3B7A75] font-medium">
                  {CLINIC_INFO.category}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#1A2B44]/8">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-white text-[#26416B] border border-[#C2DCEF] inline-flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#1A2B44]/55">
                      Clinic Address
                    </p>
                    <p className="mt-0.5 text-[14.5px] leading-[1.55] text-[#1A2B44]">
                      {CLINIC_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-white text-[#26416B] border border-[#C2DCEF] inline-flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#1A2B44]/55">
                      Direct Phone
                    </p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="mt-0.5 inline-block text-[15.5px] font-semibold text-[#26416B] hover:text-[#3B7A75] transition-colors tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-white text-[#26416B] border border-[#C2DCEF] inline-flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#1A2B44]/55">
                      Opening Hours
                    </p>
                    <p className="mt-0.5 text-[14.5px] leading-[1.55] text-[#1A2B44]/85">
                      By appointment. Please call{' '}
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-[#26416B] underline underline-offset-2"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>{' '}
                      or submit an inquiry to confirm current clinic hours and session availability.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-[24px] overflow-hidden border border-[#1A2B44]/8 bg-[#EBF4FB] flex flex-col">
              <div className="relative h-56 sm:h-64 w-full">
                <iframe
                  title="Active Inclusive and Therapy Services Location Map"
                  src={CLINIC_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-5 py-3.5 bg-white flex items-center justify-between gap-4 border-t border-[#1A2B44]/8">
                <span className="text-[13px] text-[#1A2B44]/75 truncate">
                  {CLINIC_INFO.shortAddress}
                </span>
                <a
                  href={CLINIC_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#26416B] hover:text-[#3B7A75] whitespace-nowrap shrink-0"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="h-full rounded-[24px] bg-[#F6F8FB] border border-[#1A2B44]/8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-[22px] font-semibold text-[#1A2B44]">
                  Send Us a Message
                </h3>
                <p className="mt-1.5 text-[14.5px] text-[#1A2B44]/72">
                  Share your questions or preferred time to speak with our clinic team.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#1A2B44] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-xl bg-white px-4 py-3 text-[14.5px] text-[#1A2B44] placeholder:text-[#1A2B44]/40 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35 ${
                        errors.name
                          ? 'border-red-500'
                          : 'border-[#1A2B44]/12 focus:border-[#26416B]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] font-medium text-[#1A2B44] mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="e.g. 0812 929 5100"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full rounded-xl bg-white px-4 py-3 text-[14.5px] text-[#1A2B44] placeholder:text-[#1A2B44]/40 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35 ${
                        errors.phone
                          ? 'border-red-500'
                          : 'border-[#1A2B44]/12 focus:border-[#26416B]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-medium text-[#1A2B44] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl bg-white px-4 py-3 text-[14.5px] text-[#1A2B44] placeholder:text-[#1A2B44]/40 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35 ${
                      errors.email
                        ? 'border-red-500'
                        : 'border-[#1A2B44]/12 focus:border-[#26416B]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#1A2B44] mb-2"
                  >
                    How Can We Help?
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Tell us briefly about the therapy or rehabilitation support you are looking for..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-xl bg-white px-4 py-3 text-[14.5px] text-[#1A2B44] placeholder:text-[#1A2B44]/40 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B7A75]/35 resize-y ${
                      errors.message
                        ? 'border-red-500'
                        : 'border-[#1A2B44]/12 focus:border-[#26416B]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {submitState && (
                  <div
                    role="status"
                    className={`rounded-2xl p-4 flex items-start gap-3 text-sm ${
                      submitState.type === 'success'
                        ? 'bg-[#E6F4F1] text-[#1A2B44] border border-[#3B7A75]/45'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}
                  >
                    {submitState.type === 'success' ? (
                      <CheckCircle2
                        className="w-5 h-5 text-[#3B7A75] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="font-medium">{submitState.message}</p>
                      {submitState.referenceId && (
                        <p className="mt-1 text-xs text-[#1A2B44]/75 tabular-nums">
                          Reference ID: {submitState.referenceId} · For immediate assistance, call{' '}
                          <a
                            href={CLINIC_INFO.phoneHref}
                            className="font-semibold underline"
                          >
                            {CLINIC_INFO.phoneDisplay}
                          </a>
                          .
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#1A2B44]/60">
                    Your inquiry is submitted directly to our clinic intake server.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#26416B] hover:bg-[#1C3254] disabled:opacity-65 text-white font-semibold px-7 py-3.5 text-[14.5px] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B7A75]"
                  >
                    <span>{submitting ? 'Sending Inquiry...' : 'Send Message'}</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
