import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Dashboard = () => {
  const [isVisible, setIsVisible] = useState({});
  const [activeQuickAction, setActiveQuickAction] = useState(null);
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

  const [stats] = useState([
    {
      id: 1,
      label: 'Products Ingested',
      value: '12,847',
      change: '+12.5%',
      trend: 'up',
      icon: 'Package',
      gradient: 'from-[#5E6AD2] to-[#7C3AED]'
    },
    {
      id: 2,
      label: 'Rewrites Completed',
      value: '9,234',
      change: '+8.2%',
      trend: 'up',
      icon: 'Sparkles',
      gradient: 'from-[#22D3EE] to-[#5E6AD2]'
    },
    {
      id: 3,
      label: 'Published to Shopify',
      value: '7,891',
      change: '+15.3%',
      trend: 'up',
      icon: 'Upload',
      gradient: 'from-[#10B981] to-[#22D3EE]'
    },
    {
      id: 4,
      label: 'Failure Rate',
      value: '0.8%',
      change: '-0.3%',
      trend: 'down',
      icon: 'AlertTriangle',
      gradient: 'from-[#F59E0B] to-[#EF4444]'
    }
  ]);

  const [recentJobs, setRecentJobs] = useState([
    {
      id: 'JOB-001',
      name: 'Kohler Faucets Import',
      status: 'completed',
      products: 234,
      duration: '12m 34s',
      timestamp: '2 hours ago'
    },
    {
      id: 'JOB-002',
      name: 'Parryware Sanitaryware Sync',
      status: 'running',
      products: 156,
      duration: '8m 12s',
      timestamp: '45 min ago'
    },
    {
      id: 'JOB-003',
      name: 'Bulk Rewrite - Kitchen',
      status: 'completed',
      products: 89,
      duration: '5m 45s',
      timestamp: '3 hours ago'
    },
    {
      id: 'JOB-004',
      name: 'Shopify Publish - Bathroom',
      status: 'failed',
      products: 45,
      duration: '2m 10s',
      timestamp: '5 hours ago'
    },
    {
      id: 'JOB-005',
      name: 'Delta Faucets Import',
      status: 'pending',
      products: 312,
      duration: '-',
      timestamp: '6 hours ago'
    }
  ]);

  const [recentProducts, setRecentProducts] = useState([
    {
      id: 'PRD-001',
      name: 'Kohler Composed Single-Handle Faucet',
      sku: 'K-73050-4-CP',
      brand: 'Kohler',
      status: 'pending_review',
      image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=100&h=100&fit=crop&auto=format'
    },
    {
      id: 'PRD-002',
      name: 'Parryware Verve Wall Mounted Basin',
      sku: 'C0465-WT',
      brand: 'Parryware',
      status: 'pending_review',
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=100&h=100&fit=crop&auto=format'
    },
    {
      id: 'PRD-003',
      name: 'Kohler Purist Showerhead',
      sku: 'K-939-CP',
      brand: 'Kohler',
      status: 'pending_review',
      image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=100&h=100&fit=crop&auto=format'
    },
    {
      id: 'PRD-004',
      name: 'Parryware Cascade Toilet',
      sku: 'C8851-WT',
      brand: 'Parryware',
      status: 'approved',
      image: 'https://images.unsplash.com/photo-1564540586988-aa4e53c3d799?w=100&h=100&fit=crop&auto=format'
    },
    {
      id: 'PRD-005',
      name: 'Kohler Veil Intelligent Toilet',
      sku: 'K-5401-0',
      brand: 'Kohler',
      status: 'pending_review',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format'
    }
  ]);

  const quickActions = [
    {
      id: 'new-scrape',
      title: 'New Scrape Job',
      description: 'Start a new product data extraction',
      icon: 'Search',
      gradient: 'from-[#5E6AD2] to-[#7C3AED]'
    },
    {
      id: 'bulk-rewrite',
      title: 'Bulk Rewrite',
      description: 'AI-powered content transformation',
      icon: 'Sparkles',
      gradient: 'from-[#22D3EE] to-[#5E6AD2]'
    },
    {
      id: 'bulk-publish',
      title: 'Bulk Publish',
      description: 'Deploy products to Shopify',
      icon: 'Upload',
      gradient: 'from-[#10B981] to-[#22D3EE]'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30';
      case 'running':
        return 'bg-[#22D3EE]/20 text-[#22D3EE] border-[#22D3EE]/30';
      case 'failed':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'pending':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'pending_review':
        return 'bg-[#5E6AD2]/20 text-[#5E6AD2] border-[#5E6AD2]/30';
      case 'approved':
        return 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30';
      default:
        return 'bg-white/10 text-white/60 border-white/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'running':
        return 'Loader2';
      case 'failed':
        return 'XCircle';
      case 'pending':
        return 'Clock';
      default:
        return 'Circle';
    }
  };

  const handleQuickAction = (actionId) => {
    setActiveQuickAction(actionId);
    // TODO: connect API endpoint
    setTimeout(() => setActiveQuickAction(null), 2000);
  };

  const handleApproveProduct = (productId) => {
    setRecentProducts(prev =>
      prev.map(product =>
        product.id === productId
          ? { ...product, status: 'approved' }
          : product
      )
    );
    // TODO: connect API endpoint
  };

  const handleRetryJob = (jobId) => {
    setRecentJobs(prev =>
      prev.map(job =>
        job.id === jobId
          ? { ...job, status: 'running' }
          : job
      )
    );
    // TODO: connect API endpoint
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#5E6AD2]/15 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#22D3EE]/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#10B981]/5 rounded-full blur-[180px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <Header />

      <main className="relative z-10 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div
            id="page-header"
            ref={addToRefs('page-header')}
            className={`mb-12 transition-all duration-1000 ${isVisible['page-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">
                  Welcome back, <span className="bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] bg-clip-text text-transparent">Alex</span>
                </h1>
                <p className="text-white/60 text-lg">
                  Here's what's happening with your product pipeline today.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                  <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-sm text-white/70">All systems operational</span>
                </div>
                <button className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <Icon name="RefreshCw" className="w-5 h-5 text-white/70" />
                </button>
              </div>
            </div>
          </div>

          <section
            id="stats-overview"
            ref={addToRefs('stats-overview')}
            className="mb-12"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.id}
                  className={`group relative transition-all duration-700 ${isVisible['stats-overview'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon name={stat.icon} className="w-6 h-6 text-white" />
                      </div>
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${stat.trend === 'up' ? 'bg-[#10B981]/20 text-[#10B981]' : 'bg-red-500/20 text-red-400'}`}>
                        <Icon name={stat.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} className="w-3 h-3" />
                        <span className="text-xs font-medium">{stat.change}</span>
                      </div>
                    </div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-white/60 text-sm">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid lg:grid-cols-2 gap-6 mb-12">
            <section
              id="recent-jobs"
              ref={addToRefs('recent-jobs')}
              className={`transition-all duration-1000 ${isVisible['recent-jobs'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#22D3EE] flex items-center justify-center">
                        <Icon name="Briefcase" className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold">Recent Jobs</h2>
                        <p className="text-white/50 text-sm">Last 5 pipeline jobs</p>
                      </div>
                    </div>
                    <Link
                      to="/jobs"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-sm font-medium"
                    >
                      View All
                      <Icon name="ArrowRight" className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
                <div className="divide-y divide-white/5">
                  {recentJobs.map((job, index) => (
                    <div
                      key={job.id}
                      className="p-4 hover:bg-white/5 transition-colors duration-300"
                      style={{ transitionDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getStatusColor(job.status)}`}>
                            <Icon
                              name={getStatusIcon(job.status)}
                              className={`w-4 h-4 ${job.status === 'running' ? 'animate-spin' : ''}`}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium truncate">{job.name}</div>
                            <div className="text-white/50 text-xs flex items-center gap-2">
                              <span>{job.id}</span>
                              <span>•</span>
                              <span>{job.products} products</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <div className="text-right hidden sm:block">
                            <div className="text-sm text-white/70">{job.duration}</div>
                            <div className="text-xs text-white/40">{job.timestamp}</div>
                          </div>
                          {job.status === 'failed' && (
                            <button
                              onClick={() => handleRetryJob(job.id)}
                              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                            >
                              <Icon name="RotateCcw" className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section
              id="recent-products"
              ref={addToRefs('recent-products')}
              className={`transition-all duration-1000 delay-200 ${isVisible['recent-products'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#22D3EE] to-[#10B981] flex items-center justify-center">
                        <Icon name="Package" className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold">Recent Products</h2>
                        <p className="text-white/50 text-sm">Pending review</p>
                      </div>
                    </div>
                    <Link
                      to="/products"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-sm font-medium"
                    >
                      View All
                      <Icon name="ArrowRight" className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
                <div className="divide-y divide-white/5">
                  {recentProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="p-4 hover:bg-white/5 transition-colors duration-300"
                      style={{ transitionDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/10 flex-shrink-0">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=Product';
                              }}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium truncate">{product.name}</div>
                            <div className="text-white/50 text-xs flex items-center gap-2">
                              <span>{product.sku}</span>
                              <span>•</span>
                              <span>{product.brand}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${getStatusColor(product.status)}`}>
                            {product.status === 'pending_review' ? 'Review' : 'Approved'}
                          </span>
                          {product.status === 'pending_review' && (
                            <button
                              onClick={() => handleApproveProduct(product.id)}
                              className="p-2 rounded-lg bg-[#10B981]/20 border border-[#10B981]/30 hover:bg-[#10B981]/30 transition-all duration-300"
                            >
                              <Icon name="Check" className="w-4 h-4 text-[#10B981]" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <section
            id="quick-actions"
            ref={addToRefs('quick-actions')}
            className={`transition-all duration-1000 ${isVisible['quick-actions'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Quick Actions</h2>
              <p className="text-white/60">Start a new workflow with one click</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickActions.map((action, index) => (
                <button
                  key={action.id}
                  onClick={() => handleQuickAction(action.id)}
                  disabled={activeQuickAction === action.id}
                  className={`group relative text-left transition-all duration-500 ${isVisible['quick-actions'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className={`relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 ${activeQuickAction === action.id ? 'border-[#5E6AD2]/50 bg-[#5E6AD2]/10' : ''}`}>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {activeQuickAction === action.id ? (
                        <Icon name="Loader2" className="w-7 h-7 text-white animate-spin" />
                      ) : (
                        <Icon name={action.icon} className="w-7 h-7 text-white" />
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{action.title}</h3>
                    <p className="text-white/60">{action.description}</p>
                    <div className="mt-4 flex items-center gap-2 text-[#5E6AD2] font-medium">
                      <span>{activeQuickAction === action.id ? 'Starting...' : 'Start Now'}</span>
                      <Icon name="ArrowRight" className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section
            id="activity-chart"
            ref={addToRefs('activity-chart')}
            className={`mt-12 transition-all duration-1000 delay-300 ${isVisible['activity-chart'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold mb-1">Activity Overview</h2>
                  <p className="text-white/50 text-sm">Products processed over the last 7 days</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#5E6AD2]" />
                    <span className="text-sm text-white/60">Ingested</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#22D3EE]" />
                    <span className="text-sm text-white/60">Published</span>
                  </div>
                </div>
              </div>
              <div className="h-48 flex items-end justify-between gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                  const ingestedHeight = [65, 80, 55, 90, 75, 45, 85][index];
                  const publishedHeight = [50, 65, 45, 75, 60, 35, 70][index];
                  return (
                    <div key={day} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex items-end justify-center gap-1 h-40">
                        <div
                          className="w-3 md:w-4 bg-gradient-to-t from-[#5E6AD2] to-[#5E6AD2]/50 rounded-t-lg transition-all duration-700"
                          style={{ height: `${ingestedHeight}%`, transitionDelay: `${index * 100}ms` }}
                        />
                        <div
                          className="w-3 md:w-4 bg-gradient-to-t from-[#22D3EE] to-[#22D3EE]/50 rounded-t-lg transition-all duration-700"
                          style={{ height: `${publishedHeight}%`, transitionDelay: `${index * 100 + 50}ms` }}
                        />
                      </div>
                      <span className="text-xs text-white/40">{day}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;