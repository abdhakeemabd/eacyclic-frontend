'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { contactAPI } from '@/utils/api';
import { showSuccess, showError } from '@/utils/swalUtils';

export default function SellForm() {
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    cityState: '',
    category: '',
    gstin: '',
    pan: '',
    details: '',
    undertakingAccepted: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.undertakingAccepted) {
      showError('Confirmation Required', 'Please confirm the seller accuracy undertaking before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const message = [
        'NEW SELLER APPLICATION — Eacyclic Marketplace',
        `Business / Legal Name: ${formData.businessName}`,
        `Contact Person: ${formData.contactName}`,
        `Pickup City & State: ${formData.cityState}`,
        `Primary Category: ${formData.category}`,
        `GSTIN: ${formData.gstin || 'Not provided'}`,
        `PAN: ${formData.pan || 'Not provided'}`,
        `Products / Notes: ${formData.details || '-'}`,
        'Seller Accuracy Undertaking Accepted: Yes',
      ].join('\n');

      await contactAPI.create({
        name: `${formData.contactName} (${formData.businessName})`,
        email: formData.email,
        phone: formData.phone,
        subject: `Seller Application: ${formData.businessName}`,
        message,
      });

      setSubmitted(true);
      showSuccess(
        'Application Received!',
        'Thank you for applying to sell on Eacyclic. Our onboarding team will contact you soon.'
      );
    } catch (error) {
      showError(
        'Submission Failed',
        error?.response?.data?.error || 'Could not submit your application. Please try again or email eacyclic@gmail.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#eaf4ee] border border-[#cde3d6] rounded-3xl p-8 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-[#134e35] mx-auto" />
        <h3 className="text-xl font-bold text-[#14261c] font-serif">
          Seller Application Submitted
        </h3>
        <p className="text-sm text-[#4e5b52] max-w-md mx-auto leading-relaxed">
          Our team will review your business details and reach out regarding seller verification,
          commission terms, payout schedule, and the written seller agreement.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">
            Business / Legal Name *
          </label>
          <input
            type="text"
            name="businessName"
            required
            value={formData.businessName}
            onChange={handleChange}
            placeholder="Your shop or company name"
            className="w-full bg-[#f8f9f8] border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#134e35] focus:bg-white transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">
            Contact Person Name *
          </label>
          <input
            type="text"
            name="contactName"
            required
            value={formData.contactName}
            onChange={handleChange}
            placeholder="Full name"
            className="w-full bg-[#f8f9f8] border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#134e35] focus:bg-white transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">Email Address *</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="seller@business.com"
            className="w-full bg-[#f8f9f8] border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#134e35] focus:bg-white transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            maxLength="15"
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            className="w-full bg-[#f8f9f8] border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#134e35] focus:bg-white transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">
            Pickup City &amp; State *
          </label>
          <input
            type="text"
            name="cityState"
            required
            value={formData.cityState}
            onChange={handleChange}
            placeholder="e.g. Kozhikode, Kerala"
            className="w-full bg-[#f8f9f8] border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#134e35] focus:bg-white transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">
            Primary Product Category *
          </label>
          <input
            type="text"
            name="category"
            required
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g. Home Utilities, Decor, Jewellery"
            className="w-full bg-[#f8f9f8] border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#134e35] focus:bg-white transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">
            GSTIN <span className="font-normal text-gray-400">(if registered)</span>
          </label>
          <input
            type="text"
            name="gstin"
            value={formData.gstin}
            onChange={handleChange}
            placeholder="15-character GSTIN"
            className="w-full bg-[#f8f9f8] border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#134e35] focus:bg-white transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">
            PAN <span className="font-normal text-gray-400">(for onboarding verification)</span>
          </label>
          <input
            type="text"
            name="pan"
            value={formData.pan}
            onChange={handleChange}
            placeholder="10-character PAN"
            className="w-full bg-[#f8f9f8] border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#134e35] focus:bg-white transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-800 mb-1.5">
          Tell us about your products
        </label>
        <textarea
          name="details"
          rows="3"
          value={formData.details}
          onChange={handleChange}
          placeholder="Approximate SKU count, product links, or dispatch capacity..."
          className="w-full bg-[#f8f9f8] border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#134e35] focus:bg-white transition-all"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer pt-1">
        <input
          type="checkbox"
          name="undertakingAccepted"
          checked={formData.undertakingAccepted}
          onChange={handleChange}
          required
          className="mt-0.5 accent-[#134e35]"
        />
        <span>
          I confirm that all business details and product information provided will be accurate,
          lawful, and genuine, and I agree to share required GST/PAN/bank verification and a signed
          seller undertaking during onboarding.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-8 py-3.5 bg-[#134e35] hover:bg-[#0e3a27] text-white text-xs sm:text-sm font-bold rounded-full shadow-sm hover:shadow-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
      >
        <Send className="w-4 h-4" />
        <span>{submitting ? 'Submitting...' : 'Submit Seller Application'}</span>
      </button>
    </form>
  );
}
