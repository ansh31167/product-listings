import { Link } from 'react-router-dom';
import Icon from './Icon';

const Footer = () => {
  const footerLinks = {
    product: [
      { name: 'Features', path: '#' },
      { name: 'Integrations', path: '#' },
      { name: 'Pricing', path: '#' },
      { name: 'Changelog', path: '#' }
    ],
    company: [
      { name: 'About', path: '#' },
      { name: 'Blog', path: '#' },
      { name: 'Careers', path: '#' },
      { name: 'Contact', path: '#' }
    ],
    legal: [
      { name: 'Privacy', path: '#' },
      { name: 'Terms', path: '#' },
      { name: 'Security', path: '#' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', icon: 'Twitter' },
    { name: 'GitHub', icon: 'Github' },
    { name: 'LinkedIn', icon: 'Linkedin' }
  ];

  return (
    <footer className="relative mt-24">
      <div className="absolute inset-0 bg-gradient-to-t from-[#5E6AD2]/10 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#22D3EE] flex items-center justify-center">
                  <Icon name="Zap" className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">SyncFlow</span>
              </Link>
              <p className="text-white/60 max-w-xs mb-6">
                Automate your product content pipeline. Scrape, rewrite, and publish with AI-powered precision.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <Icon name={social.icon} className="w-5 h-5 text-white/70" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.name}>
                    <a href={link.path} className="text-white/60 hover:text-white transition-colors duration-300">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <a href={link.path} className="text-white/60 hover:text-white transition-colors duration-300">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <a href={link.path} className="text-white/60 hover:text-white transition-colors duration-300">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} SyncFlow. All rights reserved.
            </p>
            <p className="text-white/40 text-sm flex items-center gap-2">
              Made with <Icon name="Heart" className="w-4 h-4 text-[#5E6AD2]" /> for modern commerce
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;