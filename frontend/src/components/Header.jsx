import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', navOrder: 1 },
    { name: 'Login', path: '/login', navOrder: 2 },
    { name: 'Profile', path: '/profile', navOrder: 3 }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-4 mt-4">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg shadow-black/5">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#22D3EE] flex items-center justify-center shadow-lg shadow-[#5E6AD2]/30 group-hover:shadow-[#5E6AD2]/50 transition-all duration-300">
                  <Icon name="Zap" className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">SyncFlow</span>
              </Link>

              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="px-4 py-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300 font-medium"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              <div className="hidden md:flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-semibold shadow-lg shadow-[#5E6AD2]/30 hover:shadow-[#5E6AD2]/50 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  Get Started
                </Link>
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-colors duration-300"
              >
                <Icon name={mobileMenuOpen ? 'X' : 'Menu'} className="w-6 h-6 text-white" />
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="md:hidden mt-4 pt-4 border-t border-white/10">
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300 font-medium"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="mt-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-semibold text-center shadow-lg"
                  >
                    Get Started
                  </Link>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;