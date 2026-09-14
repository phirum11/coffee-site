import React, { useState } from 'react';
import { FiX, FiMail, FiCheckCircle, FiArrowRight } from 'react-icons/fi';

const ForgotPasswordModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please provide a valid email address');
      return;
    }
    setError('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
      <div 
        className="relative w-full max-w-md bg-white border border-[#e8dfd8] p-8 md:p-10 shadow-2xl rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-[#2c1e16] transition-colors p-1 cursor-pointer"
          aria-label="Close"
        >
          <FiX size={20} />
        </button>

        {!isSuccess ? (
          <div>
            <div className="w-12 h-12 rounded-full bg-[#f6eee3] text-[#c48b59] flex items-center justify-center mb-6">
              <FiMail size={22} />
            </div>

            <h3 className="font-serif text-[26px] text-[#2c1e16] mb-2 leading-tight">
              Reset Your Password
            </h3>
            <p className="text-[#6b584c] text-[14px] leading-relaxed mb-6">
              Enter the email associated with your roastery account and we'll send you a secure password reset link.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#4a3325] font-semibold mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g. coffee.lover@domain.com"
                    required
                    className="w-full border border-gray-300 px-4 py-3 text-[14px] text-[#2c1e16] placeholder:text-gray-400 focus:border-[#2c1e16] focus:outline-none transition-colors"
                  />
                </div>
                {error && <p className="text-red-600 text-[12px] mt-1.5">{error}</p>}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#2c1e16] text-white py-3.5 px-6 text-[12px] uppercase tracking-widest font-medium hover:bg-[#c48b59] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      Send Instructions <FiArrowRight size={14} />
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="text-[12px] uppercase tracking-wider text-gray-500 hover:text-[#2c1e16] transition-colors font-medium cursor-pointer"
              >
                Back to Sign In
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
              <FiCheckCircle size={30} />
            </div>

            <h3 className="font-serif text-[26px] text-[#2c1e16] mb-2">
              Check Your Inbox
            </h3>
            <p className="text-[#6b584c] text-[14px] leading-relaxed mb-6">
              We've dispatched recovery instructions to <strong className="text-[#2c1e16]">{email}</strong>. Follow the link inside to set a new password.
            </p>

            <button
              onClick={handleResetAndClose}
              className="w-full bg-[#2c1e16] text-white py-3 px-6 text-[12px] uppercase tracking-widest font-medium hover:bg-[#c48b59] transition-colors cursor-pointer"
            >
              Return to Sign In
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordModal;
