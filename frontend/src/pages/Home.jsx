import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Home = () => {
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (id) => (el) => {
    if (el) sectionRefs.current[id] = el;
  };

  const howItWorksSteps = [
    {
      icon: 'Search',
      title: 'Scrape',
      description: 'Automatically extract product data from any source. Our intelligent scrapers handle complex websites with ease.',
      gradient: 'from-[#5E6AD2] to-[#7C3AED]'
    },
    {
      icon: 'Sparkles',
      title: 'Rewrite',
      description: 'AI-powered content transformation. Generate unique, SEO-optimized descriptions tailored to your brand voice.',
      gradient: 'from-[#22D3EE] to-[#5E6AD2]'
    },
    {
      icon: 'Upload',
      title: 'Publish',
      description: 'One-click deployment to your storefront. Seamless integration with Shopify and major e-commerce platforms.',
      gradient: 'from-[#10B981] to-[#22D3EE]'
    }
  ];

  const integrations = [
    { name: 'Shopify', logo: 'ShoppingBag', featured: true },
    { name: 'Kohler', logo: 'Droplets', featured: true },
    { name: 'Parryware', logo: 'Bath', featured: true },
    { name: 'WooCommerce', logo: 'Store', featured: false },
    { name: 'BigCommerce', logo: 'Building2', featured: false },
    { name: 'Magento', logo: 'Layers', featured: false }
  ];

  const publicStats = [
    { label: 'Brands Connected', value: '150+', icon: 'Link2' },
    { label: 'Products Processed', value: '2.4M', icon: 'Package' },
    { label: 'Last Sync', value: '2 min ago', icon: 'Clock' },
    { label: 'Uptime', value: '99.9%', icon: 'Activity' }
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#5E6AD2]/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#22D3EE]/15 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#10B981]/10 rounded-full blur-[180px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <Header />

      <main className="relative z-10">
        <section
          id="hero"
          ref={addToRefs('hero')}
          className="min-h-screen flex items-center justify-center pt-32 pb-24"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-5xl mx-auto text-center">
              <div
                className={`transition-all duration-1000 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-8">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-sm text-white/70">Now processing 10,000+ products daily</span>
                </div>
              </div>

              <h1
                className={`text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 transition-all duration-1000 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                  Scrape. Rewrite.
                </span>
                <br />
                <span className="bg-gradient-to-r from-[#5E6AD2] via-[#22D3EE] to-[#10B981] bg-clip-text text-transparent">
                  Publish.
                </span>
              </h1>

              <p
                className={`text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-12 transition-all duration-1000 delay-400 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                Transform your product content pipeline with AI-powered automation. 
                From data extraction to storefront publishing in minutes.
              </p>

              <div
                className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-600 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <Link
                  to="/login"
                  className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-semibold text-lg shadow-2xl shadow-[#5E6AD2]/30 hover:shadow-[#5E6AD2]/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3"
                >
                  Start Free Trial
                  <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <button className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-white font-semibold text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-3">
                  <Icon name="Play" className="w-5 h-5" />
                  Watch Demo
                </button>
              </div>
            </div>

            <div
              className={`mt-20 transition-all duration-1000 delay-800 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <div className="relative max-w-5xl mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-[#5E6AD2]/50 via-[#22D3EE]/50 to-[#10B981]/50 rounded-3xl blur-2xl opacity-50" />
                <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                  <div className="flex items-center gap-2 px-6 py-4 border-b border-white/10">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-4 text-white/40 text-sm">SyncFlow Dashboard</span>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop&auto=format"
                    alt="SyncFlow Dashboard Preview"
                    className="w-full h-auto"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/1200x600/1a1a2e/eaeaea?text=Dashboard';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          ref={addToRefs('how-it-works')}
          className="py-24 md:py-32"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div
              className={`text-center mb-16 transition-all duration-1000 ${isVisible['how-it-works'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-[#5E6AD2]/20 text-[#5E6AD2] text-sm font-medium mb-4">
                How It Works
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Three Steps to
                <span className="bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] bg-clip-text text-transparent"> Automation</span>
              </h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto">
                Our streamlined workflow transforms manual product management into an automated powerhouse.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {howItWorksSteps.map((step, index) => (
                <div
                  key={step.title}
                  className={`group relative transition-all duration-1000 ${isVisible['how-it-works'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 h-full hover:border-white/20 transition-all duration-300">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon name={step.icon} className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute top-8 right-8 text-6xl font-bold text-white/5">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                    <p className="text-white/60 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:flex justify-center mt-12">
              <div className="flex items-center gap-4">
                {[0, 1].map((i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-24 h-px bg-gradient-to-r from-white/20 to-white/5" />
                    <Icon name="ChevronRight" className="w-5 h-5 text-white/30" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="integrations"
          ref={addToRefs('integrations')}
          className="py-24 md:py-32"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div
              className={`text-center mb-16 transition-all duration-1000 ${isVisible.integrations ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-[#22D3EE]/20 text-[#22D3EE] text-sm font-medium mb-4">
                Integrations
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Works With Your
                <span className="bg-gradient-to-r from-[#22D3EE] to-[#10B981] bg-clip-text text-transparent"> Favorite Platforms</span>
              </h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto">
                Seamlessly connect with industry-leading e-commerce platforms and brand catalogs.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
              {integrations.map((integration, index) => (
                <div
                  key={integration.name}
                  className={`group relative transition-all duration-700 ${isVisible.integrations ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`backdrop-blur-xl ${integration.featured ? 'bg-gradient-to-br from-[#5E6AD2]/20 to-[#22D3EE]/10 border-[#5E6AD2]/30' : 'bg-white/5 border-white/10'} border rounded-2xl p-6 text-center hover:bg-white/10 hover:border-white/20 hover:scale-105 transition-all duration-300`}>
                    <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                      <Icon name={integration.logo} className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-sm font-medium text-white/80">{integration.name}</span>
                    {integration.featured && (
                      <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#10B981] flex items-center justify-center">
                        <Icon name="Check" className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`mt-16 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 transition-all duration-1000 delay-300 ${isVisible.integrations ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    Featured Partners
                  </h3>
                  <p className="text-white/60 mb-6">
                    We've partnered with leading brands like Kohler and Parryware to provide seamless product data synchronization. Access millions of SKUs with verified specifications.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                      <Icon name="Droplets" className="w-5 h-5 text-[#22D3EE]" />
                      <span className="font-medium">Kohler</span>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                      <Icon name="Bath" className="w-5 h-5 text-[#5E6AD2]" />
                      <span className="font-medium">Parryware</span>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/3">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&auto=format"
                    alt="Integration Dashboard"
                    className="w-full h-auto rounded-2xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Integrations';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="stats"
          ref={addToRefs('stats')}
          className="py-24 md:py-32"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div
              className={`text-center mb-16 transition-all duration-1000 ${isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-[#10B981]/20 text-[#10B981] text-sm font-medium mb-4">
                Platform Stats
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Trusted by
                <span className="bg-gradient-to-r from-[#10B981] to-[#22D3EE] bg-clip-text text-transparent"> Leading Brands</span>
              </h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto">
                Real-time metrics from our global content automation network.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {publicStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`group transition-all duration-700 ${isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 hover:border-white/20 hover:scale-105 transition-all duration-300 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5E6AD2] via-[#22D3EE] to-[#10B981] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                      <Icon name={stat.icon} className="w-7 h-7 text-[#22D3EE]" />
                    </div>
                    <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-white/60 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`mt-12 grid md:grid-cols-3 gap-6 transition-all duration-1000 delay-500 ${isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-sm text-white/60">System Status</span>
                </div>
                <span className="text-lg font-semibold text-[#10B981]">All Systems Operational</span>
              </div>
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Icon name="Globe" className="w-4 h-4 text-white/60" />
                  <span className="text-sm text-white/60">Data Centers</span>
                </div>
                <span className="text-lg font-semibold">12 Global Locations</span>
              </div>
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Icon name="Shield" className="w-4 h-4 text-white/60" />
                  <span className="text-sm text-white/60">Security</span>
                </div>
                <span className="text-lg font-semibold">SOC 2 Type II Certified</span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="cta"
          ref={addToRefs('cta')}
          className="py-24 md:py-32"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div
              className={`relative transition-all duration-1000 ${isVisible.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#5E6AD2]/30 via-[#22D3EE]/30 to-[#10B981]/30 rounded-[40px] blur-3xl" />
              <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-[40px] p-12 md:p-20 text-center overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
                    <Icon name="Rocket" className="w-4 h-4 text-[#22D3EE]" />
                    <span className="text-sm text-white/80">14-day free trial • No credit card required</span>
                  </div>

                  <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                    Ready to
                    <span className="bg-gradient-to-r from-[#5E6AD2] via-[#22D3EE] to-[#10B981] bg-clip-text text-transparent"> Transform</span>
                    <br />Your Workflow?
                  </h2>

                  <p className="text-xl text-white/60 max-w-2xl mx-auto mb-10">
                    Join 150+ brands automating their product content pipeline. 
                    Start your free trial today and see results in minutes.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                      to="/login"
                      className="group px-10 py-5 rounded-2xl bg-white text-[#050506] font-bold text-lg shadow-2xl shadow-white/20 hover:shadow-white/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3"
                    >
                      Start Free Trial
                      <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                    <a
                      href="#"
                      className="px-10 py-5 rounded-2xl bg-white/5 border border-white/20 backdrop-blur-xl text-white font-semibold text-lg hover:bg-white/10 hover:border-white/30 transition-all duration-300 flex items-center gap-3"
                    >
                      <Icon name="Calendar" className="w-5 h-5" />
                      Schedule Demo
                    </a>
                  </div>

                  <div className="mt-12 flex items-center justify-center gap-8">
                    <div className="flex items-center gap-2">
                      <Icon name="Check" className="w-5 h-5 text-[#10B981]" />
                      <span className="text-white/60">Free 14-day trial</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon name="Check" className="w-5 h-5 text-[#10B981]" />
                      <span className="text-white/60">No setup fees</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon name="Check" className="w-5 h-5 text-[#10B981]" />
                      <span className="text-white/60">Cancel anytime</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;