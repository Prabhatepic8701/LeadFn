'use client';

import { useState } from 'react';
import { submitForm, type FormSubmissionRequest } from './lib/api';

export default function Page() {
  const [form, setForm] = useState<FormSubmissionRequest>({
    name: '',
    contactNumber: '',
    customerEmail: '',
    body: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const validate = () => {
    if (!form.name.trim()) return 'Name is required';
    if (!form.contactNumber.trim()) return 'Contact number is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customerEmail)) return 'Valid email is required';
    if (!form.body.trim()) return 'Body is required';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    const validationError = validate();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }
    setSubmitting(true);
    try {
      await submitForm(form);
      setSuccessMessage('Thanks! Your details have been submitted.');
      setForm({ name: '', contactNumber: '', customerEmail: '', body: '' });
    } catch (err: any) {
      setErrorMessage(err?.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-blue-600 text-white flex items-center justify-center font-bold">L</div>
            <span className="font-semibold">LeadsBN</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-700">
            <a href="#features" className="hover:text-gray-900">Features</a>
            <a href="#about" className="hover:text-gray-900">About</a>
            <a href="#contact" className="hover:text-gray-900">Contact</a>
          </nav>
          <a href="#contact" className="ml-4 inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-white text-sm font-medium hover:bg-blue-700">Get in touch</a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">Grow your business with quality leads</h1>
            <p className="mt-4 text-gray-600 text-base sm:text-lg">We help you capture, organize, and act on leads fast. Streamlined tools, actionable insights, and a responsive team behind you.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="#contact" className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-white font-medium hover:bg-blue-700">Request a demo</a>
              <a href="#features" className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 hover:bg-gray-100">Learn more</a>
            </div>
          </div>
          <div className="md:justify-self-end">
            <div className="rounded-xl border border-gray-200 bg-white shadow p-5 sm:p-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-blue-50 p-4">
                  <div className="text-2xl font-bold text-blue-700">2.5x</div>
                  <div className="text-xs text-blue-800 mt-1">Faster response</div>
                </div>
                <div className="rounded-lg bg-emerald-50 p-4">
                  <div className="text-2xl font-bold text-emerald-700">+34%</div>
                  <div className="text-xs text-emerald-800 mt-1">Conversion rate</div>
                </div>
                <div className="rounded-lg bg-violet-50 p-4">
                  <div className="text-2xl font-bold text-violet-700">99.9%</div>
                  <div className="text-xs text-violet-800 mt-1">Uptime</div>
                </div>
                <div className="rounded-lg bg-amber-50 p-4">
                  <div className="text-2xl font-bold text-amber-700">24/7</div>
                  <div className="text-xs text-amber-800 mt-1">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-semibold">Why choose us</h2>
          <p className="mt-2 text-gray-600">Everything you need to capture and manage leads efficiently.</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="text-blue-600 font-semibold">Fast integration</div>
              <p className="mt-2 text-sm text-gray-600">Connect to your stack and start collecting submissions in minutes.</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="text-blue-600 font-semibold">Secure by default</div>
              <p className="mt-2 text-sm text-gray-600">Encrypted transit, role-based access, and audit trails built-in.</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="text-blue-600 font-semibold">Actionable insights</div>
              <p className="mt-2 text-sm text-gray-600">Segment, score, and route leads for faster follow-ups.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl font-semibold">Built for teams who care about speed</h3>
            <p className="mt-3 text-gray-600">From first touch to closed deal, reduce friction at every step. Our tools are designed to help your team move faster and stay aligned.</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white shadow p-6">
            <ul className="space-y-3 text-sm text-gray-700">
              <li>• Real-time notifications</li>
              <li>• Automatic deduplication</li>
              <li>• Seamless CRM exports</li>
              <li>• Privacy-first analytics</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact section with form */}
      <section id="contact" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold">Contact us</h3>
            <p className="mt-2 text-gray-600">Tell us about your goals and we’ll reach out with next steps.</p>
            <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5">
              <div className="text-sm text-gray-700">Prefer email? Write to us at <a className="text-blue-600 underline" href="mailto:hello@example.com">hello@example.com</a></div>
              <div className="mt-2 text-sm text-gray-700">Or call <a className="text-blue-600" href="tel:+1234567890">+1 (234) 567-890</a></div>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white shadow p-6">
            {errorMessage && (
              <div className="mb-4 rounded border border-red-200 bg-red-50 text-red-700 px-4 py-3">{errorMessage}</div>
            )}
            {successMessage && (
              <div className="mb-4 rounded border border-green-200 bg-green-50 text-green-700 px-4 py-3">{successMessage}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  disabled={submitting}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
                  <input
                    id="contactNumber"
                    type="tel"
                    value={form.contactNumber}
                    onChange={handleChange}
                    disabled={submitting}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+1234567890"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="customerEmail" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    id="customerEmail"
                    type="email"
                    value={form.customerEmail}
                    onChange={handleChange}
                    disabled={submitting}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="john.doe@example.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  id="body"
                  rows={4}
                  value={form.body}
                  onChange={handleChange}
                  disabled={submitting}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us more about your needs..."
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} LeadsBN. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-800">Privacy</a>
            <a href="#" className="hover:text-gray-800">Terms</a>
            <a href="#contact" className="hover:text-gray-800">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


