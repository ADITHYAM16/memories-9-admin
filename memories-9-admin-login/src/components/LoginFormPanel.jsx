import React, { useState } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Globe,
  ChevronDown,
  HelpCircle,
  KeyRound,
  Share2,
  CheckCircle2,
} from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function LoginFormPanel() {
  const [email, setEmail] = useState('admin@memories9.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);
  const [language, setLanguage] = useState('EN');
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');
    setTimeout(() => {
      setIsSubmitting(false);
      setStatusMessage('Authenticated! Redirecting to Memories 9 Admin Dashboard...');
    }, 650);
  };

  return (
    <section className="flex w-full lg:w-1/2 min-h-screen flex-col justify-between bg-[#FAF8F4] px-6 py-7 sm:px-12">
      {/* Top Utility Bar */}
      <header className="flex items-center justify-between lg:justify-end gap-5 text-[12px] text-[#5E554C]">
        {/* Mobile Brand Header */}
        <div className="flex items-center gap-2 lg:hidden">
          <BrandLogo size="md" />
          <span className="font-serif text-base font-semibold text-[#2B241D]">
            MEMORIES 9
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={() => setLanguage((prev) => (prev === 'EN' ? 'TA' : 'EN'))}
            className="inline-flex items-center gap-1.5 text-[#4E463E] hover:text-[#2B241D] transition-colors"
            title="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 text-[#6E655B]" />
            <span className="font-medium">{language}</span>
            <ChevronDown className="h-3 w-3 text-[#6E655B]" />
          </button>

          {/* Help Link */}
          <button
            type="button"
            onClick={() =>
              setStatusMessage('Support Desk: support@memories9.com (24/7 Admin Priority)')
            }
            className="inline-flex items-center gap-1.5 text-[#4E463E] hover:text-[#2B241D] transition-colors"
          >
            <HelpCircle className="h-3.5 w-3.5 text-[#6E655B]" />
            <span>Help</span>
          </button>

          {/* System Status Pill */}
          <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#E5D7BE] bg-[#F7F2E9] px-3.5 py-1 text-[11px] font-medium text-[#5E554C]">
            <span className="h-2 w-2 rounded-full bg-[#3DA35D]" />
            <span>System Status: All Operational</span>
          </div>
        </div>
      </header>

      {/* Center Elevated White Login Card */}
      <main className="my-auto flex items-center justify-center py-8">
        <div className="w-full max-w-[440px] rounded-[18px] border border-[#ECE4D5] bg-white px-7 py-9 sm:px-10 sm:py-10 shadow-[0_12px_36px_-12px_rgba(43,36,29,0.06)]">
          {/* Monogram & Heading */}
          <div className="flex flex-col items-center text-center">
            <BrandLogo size="lg" />
            <h2 className="mt-3 font-serif text-[28px] font-semibold tracking-[-0.01em] text-[#2B241D]">
              Admin Login
            </h2>
            <p className="mt-1.5 text-[12.5px] text-[#6E655B]">
              Welcome back to Memories 9. Please enter your credentials.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {/* Email Address */}
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[12px] font-medium text-[#2B241D] mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F867B]" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@memories9.com"
                  className="w-full rounded-lg border border-[#D4BA8A] bg-white py-2.5 pl-10 pr-3.5 text-[13px] text-[#2B241D] placeholder-[#A49B90] outline-none transition focus:border-[#C6A368] focus:ring-2 focus:ring-[#C6A368]/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="block text-[12px] font-medium text-[#2B241D] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F867B]" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-[#E2DCD2] bg-white py-2.5 pl-10 pr-10 text-[13px] text-[#2B241D] placeholder-[#A49B90] outline-none transition focus:border-[#C6A368] focus:ring-2 focus:ring-[#C6A368]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7E756B] hover:text-[#2B241D] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Device & Forgot Password */}
            <div className="flex items-center justify-between pt-0.5 text-[12px]">
              <label className="inline-flex items-center gap-2 cursor-pointer text-[#3E3730] select-none">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-[#CFC7BA] accent-[#C6A368]"
                />
                <span>Remember this device</span>
              </label>

              <button
                type="button"
                onClick={() =>
                  setStatusMessage('Password reset instructions sent to ' + email)
                }
                className="font-medium text-[#C6A368] hover:text-[#A98448] transition-colors"
              >
                Forgot password?
              </button>
            </div>

            {/* Primary Champagne Gold CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C6A368] py-2.5 px-4 text-[13.5px] font-medium text-white shadow-xs transition hover:bg-[#B59155] active:scale-[0.995] disabled:opacity-70"
            >
              <span>{isSubmitting ? 'Signing In...' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Feedback Toast */}
          {statusMessage && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#E5D7BE] bg-[#FAF6EE] px-3 py-2 text-[11.5px] text-[#5D544B]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C6A368]" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Secondary Auth Options: SSO & Security Key */}
          <div className="mt-5 flex items-center justify-center gap-4 text-[12px] text-[#4E463E]">
            <button
              type="button"
              onClick={() => setStatusMessage('Initiating Enterprise SSO handshake...')}
              className="inline-flex items-center gap-1.5 hover:text-[#2B241D] transition-colors"
            >
              <Share2 className="h-3.5 w-3.5 text-[#7E756B]" />
              <span>Sign in with SSO</span>
            </button>

            <span className="text-[#DCD4C6]">/</span>

            <button
              type="button"
              onClick={() => setStatusMessage('Insert or tap your WebAuthn Security Key...')}
              className="inline-flex items-center gap-1.5 hover:text-[#2B241D] transition-colors"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#7E756B]" />
              <span>Security Key</span>
            </button>
          </div>

          {/* Security Compliance Badge */}
          <div className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-[#ECE0CA] bg-[#FAF6EE] px-3 py-2 text-[11px] text-[#7D6A4A]">
            <Lock className="h-3 w-3 text-[#B59155]" />
            <span>Secure Admin Portal</span>
            <span>&bull;</span>
            <span>256-Bit Encryption</span>
            <span>&bull;</span>
            <span>Restricted Access</span>
          </div>
        </div>
      </main>

      {/* Bottom Footer */}
      <footer className="text-center text-[11.5px] text-[#7E756B]">
        Need assistance?{' '}
        <a
          href="#contact-admin"
          onClick={(e) => {
            e.preventDefault();
            setStatusMessage('System Administrator desk notified.');
          }}
          className="text-[#5E554C] underline decoration-[#D6C9B4] underline-offset-2 hover:text-[#2B241D]"
        >
          Contact System Admin
        </a>{' '}
        <span className="mx-1.5 text-[#C6A368]">&bull;</span> Memories 9 Platform
        v9.4.2
      </footer>
    </section>
  );
}
