'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useUser } from '../context/UserContext';
import { pushToast } from '../utils/feedbackBus';
import { FaEnvelope, FaKey, FaTimes, FaCheckCircle, FaExclamationCircle, FaArrowLeft, FaSpinner, FaRedo } from 'react-icons/fa';
import Logo from '../assets/images/logo/logo.png';
import { resolveImgSrc } from '@/lib/seo';

const OTPLoginModal = ({ isOpen, onClose, onSuccess }) => {
  const { sendOTP, verifyOTP } = useUser();
  const [step, setStep] = useState(1); // 1: Email, 2: OTP Verification, 3: Success
  const [email, setEmail] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [slowNotice, setSlowNotice] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(0);

  const inputRefs = useRef([]);

  // Show reassuring message if backend cold start takes >3s
  useEffect(() => {
    if (!loading) {
      setSlowNotice(false);
      return;
    }
    const t = setTimeout(() => setSlowNotice(true), 3000);
    return () => clearTimeout(t);
  }, [loading]);

  // Handle countdown timer for Resend OTP button
  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  if (!isOpen) return null;

  const handleSendOTP = async (e) => {
    if (e) e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address');
      return;
    }

    setEmail(cleanEmail);
    setError('');
    setSuccessMsg('');
    setLoading(true);

    const res = await sendOTP(cleanEmail);
    setLoading(false);

    if (res.success) {
      setStep(2);
      setTimer(res.cooldown || 30);
      setOtpDigits(['', '', '', '', '', '']);
      setSuccessMsg(`Sent a new 6-digit verification code to ${cleanEmail}`);
      pushToast({
        title: 'Verification Code Sent',
        description: `Check your Gmail inbox (${cleanEmail}) for your new 6-digit code.`,
        variant: 'info',
        duration: 4500,
      });

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 150);
    } else if (res.status === 429 && res.retryAfter) {
      setStep(2);
      setTimer(res.retryAfter);
      setError(res.error || `Please wait ${res.retryAfter}s before requesting another code.`);
    } else {
      setError(res.error || 'Failed to send OTP. Please try again.');
    }
  };

  const handleResendOTP = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || timer > 0 || loading || resending) return;

    setError('');
    setSuccessMsg('');
    setResending(true);

    const res = await sendOTP(cleanEmail);
    setResending(false);

    if (res.success) {
      setTimer(res.cooldown || 30);
      setOtpDigits(['', '', '', '', '', '']);
      setSuccessMsg(`Sent a fresh 6-digit code to ${cleanEmail}. Previous codes are no longer valid.`);
      pushToast({
        title: 'New OTP Sent',
        description: `A fresh 6-digit code was sent to ${cleanEmail}. Use only the newest code.`,
        variant: 'success',
        duration: 4500,
      });
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 120);
    } else {
      if (res.status === 429 && res.retryAfter) {
        setTimer(res.retryAfter);
      }
      setError(res.error || 'Could not resend OTP. Please try again.');
    }
  };

  const handleVerifyOTP = async (e) => {
    if (e) e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const fullOtp = otpDigits.join('');

    if (fullOtp.length !== 6) {
      setError('Please enter all 6 digits of your verification code');
      return;
    }

    setError('');
    setLoading(true);

    const res = await verifyOTP(cleanEmail, fullOtp);
    setLoading(false);

    if (res.success) {
      setStep(3); // Success Screen
      pushToast({
        title: 'Email Verified',
        description: `Signed in as ${cleanEmail}.`,
        variant: 'success',
        duration: 3500,
      });
      setTimeout(() => {
        if (onSuccess) onSuccess(res.data);
        onClose();
        resetForm();
      }, 1200);
    } else {
      if (['EXPIRED', 'MAX_ATTEMPTS', 'NOT_FOUND'].includes(res.code)) {
        setTimer(0);
        setOtpDigits(['', '', '', '', '', '']);
      }
      setError(res.error || 'Invalid verification code');
    }
  };

  const handleDigitChange = (index, value) => {
    const val = value.replace(/[^0-9]/g, '');
    
    if (val.length > 1) {
      const digits = val.slice(0, 6).split('');
      const newDigits = [...otpDigits];
      digits.forEach((d, i) => {
        if (i < 6) newDigits[i] = d;
      });
      setOtpDigits(newDigits);
      setError('');
      const nextFocus = Math.min(digits.length, 5);
      inputRefs.current[nextFocus]?.focus();
      return;
    }

    if (!val && value !== '') return;

    const newDigits = [...otpDigits];
    newDigits[index] = val.slice(-1);
    setOtpDigits(newDigits);
    setError('');

    if (val && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!otpDigits[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').trim().replace(/[^0-9]/g, '').slice(0, 6);
    if (pasteData) {
      const digits = pasteData.split('');
      const newDigits = [...otpDigits];
      digits.forEach((d, i) => {
        if (i < 6) newDigits[i] = d;
      });
      setOtpDigits(newDigits);
      if (digits.length === 6) {
        inputRefs.current[5]?.focus();
      } else {
        inputRefs.current[digits.length]?.focus();
      }
    }
  };

  const resetForm = () => {
    setStep(1);
    setEmail('');
    setOtpDigits(['', '', '', '', '', '']);
    setError('');
    setSuccessMsg('');
    setTimer(0);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/70 backdrop-blur-md p-4 transition-all duration-300">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transition-all transform scale-100">
        
        {/* Top Header Card */}
        <div className="bg-gradient-to-br from-[#f6f9f7] via-white to-[#edf6f1] px-6 pt-8 pb-7 text-gray-900 relative overflow-hidden border-b border-gray-100">
          {/* Subtle Decorative Glow Circle */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#134e35]/15 rounded-full blur-2xl z-2"></div>
          
          <button
            onClick={() => { onClose(); resetForm(); }}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 p-2 rounded-full hover:bg-gray-200/50 transition-all cursor-pointer z-2"
            aria-label="Close"
          >
            <FaTimes className="text-base" />
          </button>

          {step === 2 && (
            <button
              onClick={() => { setStep(1); setError(''); setSuccessMsg(''); }}
              className="absolute top-4 left-4 text-gray-500 hover:text-gray-900 p-2 rounded-full hover:bg-gray-200/50 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-medium"
            >
              <FaArrowLeft className="text-xs" />
              <span>Back</span>
            </button>
          )}
          <div className="flex flex-col items-center text-center relative z-10">
            <div className="flex items-center justify-center mb-3">
              {step === 3 ? (
                <div className="w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaCheckCircle className="text-3xl text-green-400" />
                </div>
              ) : (
                <img src={resolveImgSrc(Logo)} alt="Eacyclic Logo" className="h-9 object-contain drop-shadow-md" />
              )}
            </div>

            <h3 className="text-2xl font-black tracking-tight text-gray-900">
              {step === 1 && 'Welcome Back'}
              {step === 2 && 'Enter Verification Code'}
              {step === 3 && 'Access Granted'}
            </h3>

            <p className="text-xs text-gray-600 mt-1.5 max-w-xs font-normal leading-relaxed">
              {step === 1 && 'Enter your email address to receive a secure login code.'}
              {step === 2 && `We sent a 6-digit code to ${email}`}
              {step === 3 && 'Logged in successfully! Redirecting...'}
            </p>

            {/* Step Progress Dots */}
            {step !== 3 && (
              <div className="flex items-center gap-1.5 mt-4">
                <span className={`h-1.5 rounded-full transition-all duration-300 ${step === 1 ? 'w-6 bg-[#134e35]' : 'w-1.5 bg-gray-300'}`}></span>
                <span className={`h-1.5 rounded-full transition-all duration-300 ${step === 2 ? 'w-6 bg-[#134e35]' : 'w-1.5 bg-gray-300'}`}></span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 md:p-7 bg-white">
          
          {/* Notification Alert Banners */}
          {error && (
            <div className="mb-5 bg-red-50 border border-red-200/80 text-red-700 px-4 py-3 rounded-2xl flex items-center gap-3 text-xs font-medium animate-fadeIn">
              <FaExclamationCircle className="text-red-500 shrink-0 text-base" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && step === 2 && (
            <div className="mb-5 bg-emerald-50 border border-emerald-200/80 text-emerald-900 px-4 py-3 rounded-2xl flex items-center gap-3 text-xs font-medium animate-fadeIn">
              <FaCheckCircle className="text-[#134e35] shrink-0 text-base" />
              <span>{successMsg}</span>
            </div>
          )}

          {step === 1 && (
            /* STEP 1: Enter Email */
            <form onSubmit={handleSendOTP} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                    <FaEnvelope className="text-sm" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder="john@example.com"
                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl focus:bg-white focus:border-[#134e35] focus:ring-2 focus:ring-[#134e35]/10 outline-none transition-all text-sm font-semibold text-gray-900 placeholder-gray-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#134e35] hover:bg-[#0e3a27] text-white font-bold py-3.5 px-4 rounded-2xl transition-all duration-200 shadow-md active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin text-base" />
                    <span>{slowNotice ? 'Waking secure server, almost ready...' : 'Sending Code...'}</span>
                  </>
                ) : (
                  <>
                    <span>Continue with OTP</span>
                    <FaKey className="text-xs" />
                  </>
                )}
              </button>
            </form>
          )}

          {step === 2 && (
            /* STEP 2: Enter Telegram-style OTP */
            <form onSubmit={handleVerifyOTP} className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Enter Verification Code
                  </label>
                  <span className="text-[11px] font-semibold text-gray-400">6 digits</span>
                </div>

                <div className="flex justify-between gap-2" onPaste={handlePaste}>
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => (inputRefs.current[idx] = el)}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      className="w-10 h-12 md:w-11 md:h-12 text-center text-lg font-bold border border-gray-300 rounded-xl focus:border-[#134e35] focus:ring-2 focus:ring-[#134e35]/20 outline-none transition-all bg-white text-gray-900 shadow-none"
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || otpDigits.join('').length !== 6}
                className="w-full bg-[#134e35] hover:bg-[#0e3a27] text-white font-bold py-3.5 px-4 rounded-2xl transition-all duration-200 shadow-lg shadow-emerald-900/15 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin text-base" />
                    <span>Verifying Code...</span>
                  </>
                ) : (
                  <span>Verify & Login</span>
                )}
              </button>

              {/* Resend Timer */}
              <div className="text-center space-y-1.5 pt-1">
                <div className="text-xs text-gray-500">
                  Didn&apos;t receive the latest code?{' '}
                  {timer > 0 ? (
                    <span className="font-bold text-[#134e35] tabular-nums">
                      Resend in {timer}s
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOTP}
                      disabled={loading || resending}
                      className="inline-flex items-center gap-1.5 font-bold text-[#134e35] hover:underline cursor-pointer disabled:opacity-50"
                    >
                      <FaRedo className={`text-[10px] ${resending ? 'animate-spin' : ''}`} />
                      <span>{resending ? 'Sending new code...' : 'Resend New Code'}</span>
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-gray-400">
                  Check Spam or Promotions if you don&apos;t see the email in Primary.
                </p>
              </div>
            </form>
          )}

          {step === 3 && (
            /* STEP 3: Success State */
            <div className="py-6 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600 shadow-inner">
                <FaCheckCircle className="text-3xl" />
              </div>
              <h4 className="text-lg font-bold text-gray-900">Successfully Authenticated!</h4>
              <p className="text-xs text-gray-500 mt-1">Welcome back to Eacyclic Marketplace.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default OTPLoginModal;
