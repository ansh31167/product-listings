import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.email) {
      setError('Please enter your email address');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!formData.password) {
      setError('Please enter your password');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    setError('');

    // TODO: connect API endpoint - authenticate user
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulated authentication
      if (formData.email === 'admin@syncflow.io' && formData.password === 'password123') {
        // Store auth token/session
        if (formData.rememberMe) {
          localStorage.setItem('authToken', 'mock-jwt-token');
        } else {
          sessionStorage.setItem('authToken', 'mock-jwt-token');
        }
        navigate('/dashboard');
      } else {
        setError('Invalid email or password. Try admin@syncflow.io / password123');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white flex">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#5E6AD2]/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#22D3EE]/15 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#10B981]/10 rounded-full blur-[180px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=1600&fit=crop&auto=format"
            alt="Dashboard visualization"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1200x1600/1a1a2e/eaeaea?text=SyncFlow';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050506] via-[#050506]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-[#050506]/50" />
        </div>

        {/* Overlay Content */}
        <div className="relative z-10 flex flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#22D3EE] flex items-center justify-center shadow-lg shadow-[#5E6AD2]/30">
              <Icon name="Zap" className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">SyncFlow</span>
          </Link>

          <div className="max-w-md">
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Automate Your Product
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] bg-clip-text text-transparent"> Content Pipeline</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Scrape, rewrite, and publish product content with AI-powered precision. Join 150+ brands already transforming their workflow.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: '2.4M', label: 'Products' },
                { value: '150+', label: 'Brands' },
                { value: '99.9%', label: 'Uptime' }
              ].map((stat, index) => (
                <div key={index}>
                  <div className="text-2xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/50">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format"
                alt="Customer testimonial"
                className="w-12 h-12 rounded-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/80x80/5E6AD2/ffffff?text=JD';
                }}
              />
              <div>
                <p className="text-white/80 italic mb-3">
                  "SyncFlow reduced our product content creation time by 85%. It's been a game-changer for our e-commerce operations."
                </p>
                <div className="font-medium">James Davidson</div>
                <div className="text-sm text-white/50">VP of E-Commerce, Modern Bath Co</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#22D3EE] flex items-center justify-center">
                <Icon name="Zap" className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">SyncFlow</span>
            </Link>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Welcome back
            </h1>
            <p className="text-white/60">
              Sign in to your account to continue
            </p>
          </div>

          {/* Auth Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-start gap-3 animate-in slide-in-from-top-2 duration-300">
                <Icon name="AlertCircle" className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                Email Address
              </label>
              <div className={`relative transition-all duration-300 ${focusedField === 'email' ? 'scale-[1.02]' : ''}`}>
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Icon name="Mail" className={`w-5 h-5 transition-colors duration-300 ${focusedField === 'email' ? 'text-[#5E6AD2]' : 'text-white/40'}`} />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@company.com"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 focus:bg-white/[0.07] transition-all duration-300"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white/80 mb-2">
                Password
              </label>
              <div className={`relative transition-all duration-300 ${focusedField === 'password' ? 'scale-[1.02]' : ''}`}>
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Icon name="Lock" className={`w-5 h-5 transition-colors duration-300 ${focusedField === 'password' ? 'text-[#5E6AD2]' : 'text-white/40'}`} />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 focus:bg-white/[0.07] transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors duration-300"
                >
                  <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded-md border-2 transition-all duration-300 flex items-center justify-center ${formData.rememberMe ? 'bg-[#5E6AD2] border-[#5E6AD2]' : 'border-white/30 group-hover:border-white/50'}`}>
                    {formData.rememberMe && (
                      <Icon name="Check" className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
                <span className="text-sm text-white/70 group-hover:text-white transition-colors duration-300">
                  Remember me
                </span>
              </label>

              <button
                type="button"
                className="text-sm text-[#5E6AD2] hover:text-[#22D3EE] transition-colors duration-300"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-semibold shadow-lg shadow-[#5E6AD2]/30 hover:shadow-[#5E6AD2]/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <Icon name="ArrowRight" className="w-5 h-5" />
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-[#050506] text-white/40">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className="flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                <Icon name="Github" className="w-5 h-5" />
                <span className="font-medium">GitHub</span>
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                <Icon name="Chrome" className="w-5 h-5" />
                <span className="font-medium">Google</span>
              </button>
            </div>
          </form>

          {/* Sign Up Link */}
          <p className="mt-8 text-center text-white/60">
            Don't have an account?{' '}
            <Link
              to="/"
              className="text-[#5E6AD2] hover:text-[#22D3EE] font-medium transition-colors duration-300"
            >
              Start free trial
            </Link>
          </p>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="Info" className="w-4 h-4 text-[#22D3EE]" />
              <span className="text-sm font-medium text-white/80">Demo Credentials</span>
            </div>
            <div className="text-sm text-white/50 space-y-1">
              <p>Email: <code className="text-[#22D3EE]">admin@syncflow.io</code></p>
              <p>Password: <code className="text-[#22D3EE]">password123</code></p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center text-sm text-white/40">
            <p>By signing in, you agree to our</p>
            <p>
              <button className="text-white/60 hover:text-white transition-colors">Terms of Service</button>
              {' & '}
              <button className="text-white/60 hover:text-white transition-colors">Privacy Policy</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;