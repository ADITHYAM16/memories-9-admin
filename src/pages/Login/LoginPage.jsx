import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import introVideo from '../../assets/intro .mp4';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(from, { replace: true });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#efe8dc] px-4 py-10">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src={introVideo} type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-black/5" />

      <div className="relative z-10 w-full max-w-sm rounded-2xl border border-white/50 bg-white/35 p-7 shadow-2xl backdrop-blur-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-gold text-sm font-semibold text-white shadow">
            M9
          </span>
          <h1 className="text-xl font-semibold text-ink">Memories 9 Admin</h1>
          <p className="mt-1 text-xs text-ink/75">Sign in to access the admin dashboard</p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-danger/30 bg-white/80 px-3.5 py-2 text-xs font-medium text-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-xs font-medium text-ink/80">
            Email Address
            <div className="relative mt-1.5">
              <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@memories9.com"
                className="input border-white/60 bg-white/65 pl-10 backdrop-blur-sm placeholder:text-muted/80"
              />
            </div>
          </label>

          <label className="block text-xs font-medium text-ink/80">
            Password
            <div className="relative mt-1.5">
              <Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input border-white/60 bg-white/65 pl-10 pr-10 backdrop-blur-sm placeholder:text-muted/80"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:text-ink"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          <button type="submit" className="btn btn-primary w-full justify-center py-2.5 font-medium shadow">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
