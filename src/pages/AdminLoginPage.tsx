import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { SafeImage } from '../components/SafeImage.tsx';
import { GENERATED_IMAGES } from '../data/studioContent.ts';
import { signInWithGoogle } from '../lib/firebase.ts';
import type { AdminProfile, RoutePath } from '../types.ts';

interface AdminLoginPageProps {
  onAuthenticated: (profile: AdminProfile) => void;
  onNavigate: (path: RoutePath) => void;
}

const REMEMBERED_EMAIL_KEY = 'arche_admin_email_pref';

export function AdminLoginPage({ onAuthenticated, onNavigate }: AdminLoginPageProps) {
  const [email, setEmail] = useState(() => {
    try {
      return localStorage.getItem(REMEMBERED_EMAIL_KEY) || '';
    } catch {
      return '';
    }
  });
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(() => Boolean(email));
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const [canClaimInitialAdmin, setCanClaimInitialAdmin] = useState(false);
  const [setupMode, setSetupMode] = useState(false);
  const [statusLoading, setStatusLoading] = useState(true);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/auth/status')
      .then((res) => res.json())
      .then((data) => {
        if (data.canClaimInitialAdmin) {
          setCanClaimInitialAdmin(true);
          setSetupMode(true);
        }
      })
      .catch(() => {
        // Fallback to standard login view
      })
      .finally(() => setStatusLoading(false));
  }, []);

  const persistEmailPreference = (val: string) => {
    try {
      if (rememberMe && val.trim()) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, val.trim());
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }
    } catch {
      // Ignore storage restrictions
    }
  };

  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid studio email address.');
      return;
    }
    if (setupMode && password.length < 8) {
      setError('Administrator password must be at least 8 characters long.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      const endpoint = setupMode ? '/api/auth/claim-admin' : '/api/auth/login';
      const body = setupMode
        ? { name: name.trim() || 'Studio Principal', email: cleanEmail, password }
        : { email: cleanEmail, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed.');
      }
      persistEmailPreference(cleanEmail);
      onAuthenticated({
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        role: data.user.role,
        token: data.token,
        source: 'session',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const cred = await signInWithGoogle();
      const idToken = await cred.user.getIdToken();
      const res = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${idToken}` },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Google account is not authorized for admin access.');
      }
      onAuthenticated({
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        role: data.user.role,
        token: idToken,
        source: 'firebase',
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Google sign-in could not be completed. Please try again.',
      );
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Architectural Monograph Visual */}
      <div className="relative hidden lg:flex lg:col-span-6 bg-[#171717] flex-col justify-between p-12 text-[#F4F1EA] overflow-hidden">
        <SafeImage
          src={GENERATED_IMAGES.monographGallery}
          alt="ARCHÉ architectural studio atrium"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/35 to-[#171717]/55"
        />
        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="font-editorial text-3xl tracking-[0.14em] text-[#F4F1EA] cursor-pointer"
          >
            ARCHÉ
          </button>
          <span className="text-xs text-[#A6A49E] tracking-[0.06em]">Studio Portal</span>
        </div>
        <div className="relative z-10 space-y-4 max-w-md">
          <p className="font-editorial text-4xl leading-[1.1]">
            Curate the monograph, review commissions, and manage private consultations.
          </p>
          <p className="text-xs text-[#A6A49E]">
            Restricted to authorized studio partners and project directors.
          </p>
        </div>
      </div>

      {/* Right Login Surface */}
      <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-14">
        <div className="max-w-md w-full mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 text-xs text-[#171717]/70 hover:text-[#171717] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to website
            </button>
            <span className="lg:hidden font-editorial text-xl tracking-[0.14em]">ARCHÉ</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#777C68]">
              <Lock className="w-4 h-4 stroke-[1.5]" />
              <span className="text-xs tracking-[0.08em]">
                {setupMode ? 'Initial Admin Setup' : 'Administrator Sign In'}
              </span>
            </div>
            <h1 className="font-editorial text-4xl md:text-5xl text-[#171717]">
              {setupMode ? 'Claim Studio Access' : 'Studio Dashboard'}
            </h1>
            <p className="text-sm text-[#171717]/65 leading-relaxed">
              {setupMode
                ? 'Set the primary administrator email and password, or sign in immediately with Google.'
                : 'Sign in with your studio credentials or verified Google account.'}
            </p>
          </div>

          {canClaimInitialAdmin && !statusLoading && (
            <div className="flex items-center gap-6 border-b border-[#A6A49E]/40 text-xs">
              <button
                type="button"
                onClick={() => {
                  setSetupMode(true);
                  setError('');
                }}
                className={`pb-2.5 border-b cursor-pointer transition-colors ${
                  setupMode
                    ? 'border-[#171717] text-[#171717] font-medium'
                    : 'border-transparent text-[#171717]/55 hover:text-[#171717]'
                }`}
              >
                Create Admin Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setSetupMode(false);
                  setError('');
                }}
                className={`pb-2.5 border-b cursor-pointer transition-colors ${
                  !setupMode
                    ? 'border-[#171717] text-[#171717] font-medium'
                    : 'border-transparent text-[#171717]/55 hover:text-[#171717]'
                }`}
              >
                Sign In Instead
              </button>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-3.5 bg-[#FDF2F2] border border-[#B91C1C]/30 text-xs text-[#991B1B] leading-relaxed"
            >
              {error}
            </div>
          )}

          {/* Forgot Password Recovery View */}
          {forgotOpen ? (
            <div className="bg-white border border-[#A6A49E]/40 p-7 space-y-5">
              <h2 className="font-editorial text-2xl text-[#171717]">Password Recovery</h2>
              {forgotSent ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-2.5 text-sm text-[#171717]/80">
                    <CheckCircle2 className="w-5 h-5 text-[#777C68] shrink-0 mt-0.5" />
                    <p>
                      For security, password resets for custom studio accounts are managed via the
                      <span className="font-medium"> ADMIN_PASSWORD </span> environment secret in
                      project settings, or by signing in with your verified Google account.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotOpen(false);
                      setForgotSent(false);
                    }}
                    className="text-xs font-medium underline underline-offset-4 cursor-pointer"
                  >
                    Back to sign in
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setForgotSent(true);
                  }}
                  className="space-y-5"
                >
                  <p className="text-xs text-[#171717]/70 leading-relaxed">
                    Enter your studio email address to view recovery instructions.
                  </p>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="studio@arche-architects.com"
                    className="w-full bg-transparent border-b border-[#A6A49E] py-2.5 text-sm focus:outline-none focus:border-[#171717]"
                  />
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setForgotOpen(false)}
                      className="text-xs text-[#171717]/65 hover:text-[#171717] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#171717] text-[#F4F1EA] text-xs font-medium tracking-[0.05em] hover:bg-[#777C68] transition-colors cursor-pointer"
                    >
                      View Instructions
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <form onSubmit={handlePasswordSubmit} className="space-y-6" noValidate>
              {setupMode && (
                <label className="block space-y-2">
                  <span className="text-xs text-[#171717]/75 tracking-[0.03em]">Full Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Elena Lindqvist"
                    autoComplete="name"
                    className="w-full bg-white border border-[#A6A49E]/55 px-4 py-3 text-sm text-[#171717] placeholder:text-[#A6A49E] focus:outline-none focus:border-[#171717] transition-colors"
                  />
                </label>
              )}

              {/* Email / Username Input */}
              <label className="block space-y-2">
                <span className="text-xs text-[#171717]/75 tracking-[0.03em]">
                  Username / Email
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@arche-architects.com"
                  className="w-full bg-white border border-[#A6A49E]/55 px-4 py-3 text-sm text-[#171717] placeholder:text-[#A6A49E] focus:outline-none focus:border-[#171717] transition-colors"
                />
              </label>

              {/* Password Input with Eye / EyeOff Visibility Toggle */}
              <label className="block space-y-2">
                <span className="text-xs text-[#171717]/75 tracking-[0.03em]">Password</span>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete={setupMode ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={setupMode ? 'Minimum 8 characters' : 'Enter your password'}
                    className="w-full bg-white border border-[#A6A49E]/55 pl-4 pr-12 py-3 text-sm text-[#171717] placeholder:text-[#A6A49E] focus:outline-none focus:border-[#171717] transition-colors"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-0 top-0 bottom-0 w-11 flex items-center justify-center text-[#171717]/55 hover:text-[#171717] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777C68]"
                  >
                    <span className="relative w-[18px] h-[18px] inline-flex items-center justify-center">
                      <Eye
                        className={`w-[18px] h-[18px] absolute transition-all duration-200 ${
                          showPassword
                            ? 'opacity-0 scale-75 rotate-12'
                            : 'opacity-100 scale-100 rotate-0'
                        }`}
                      />
                      <EyeOff
                        className={`w-[18px] h-[18px] absolute transition-all duration-200 ${
                          showPassword
                            ? 'opacity-100 scale-100 rotate-0'
                            : 'opacity-0 scale-75 -rotate-12'
                        }`}
                      />
                    </span>
                  </button>
                </div>
              </label>

              {/* Remember Me + Forgot Password */}
              <div className="flex items-center justify-between gap-4 text-xs">
                <label className="inline-flex items-center gap-2 cursor-pointer text-[#171717]/75 select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 accent-[#171717] cursor-pointer"
                  />
                  Remember email
                </label>
                {!setupMode && (
                  <button
                    type="button"
                    onClick={() => {
                      setForgotEmail(email);
                      setForgotOpen(true);
                    }}
                    className="text-[#777C68] hover:text-[#171717] underline underline-offset-4 cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#171717] text-[#F4F1EA] py-3.5 text-xs font-medium tracking-[0.06em] hover:bg-[#777C68] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {loading
                  ? setupMode
                    ? 'Creating Account...'
                    : 'Signing In...'
                  : setupMode
                    ? 'Create Admin & Enter Dashboard'
                    : 'Sign In'}
              </button>

              <div className="relative py-1 flex items-center gap-4">
                <span className="h-[1px] flex-1 bg-[#A6A49E]/35" />
                <span className="text-[11px] text-[#171717]/50">or</span>
                <span className="h-[1px] flex-1 bg-[#A6A49E]/35" />
              </div>

              <button
                type="button"
                disabled={googleLoading}
                onClick={handleGoogleLogin}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-white border border-[#A6A49E]/65 text-[#171717] py-3.5 text-xs font-medium tracking-[0.04em] hover:border-[#171717] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {googleLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                {googleLoading ? 'Verifying Google Account...' : 'Continue with Google'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
