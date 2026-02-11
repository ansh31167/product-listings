import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [showNewJobForm, setShowNewJobForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [filters, setFilters] = useState({ status: '', brand: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newJob, setNewJob] = useState({
    brand: '',
    sourceUrl: '',
    sourceType: 'url',
    depth: 2,
    concurrency: 5,
    name: ''
  });

  const brands = ['Kohler', 'Parryware', 'Delta', 'Moen', 'American Standard'];

  const mockJobs = [
    {
      id: 'JOB-001',
      name: 'Kohler Kitchen Faucets Import',
      brand: 'Kohler',
      sourceUrl: 'https://www.kohler.com/en/products/kitchen-faucets',
      sourceType: 'url',
      status: 'completed',
      depth: 3,
      concurrency: 5,
      createdAt: '2024-01-15T10:30:00Z',
      startedAt: '2024-01-15T10:30:05Z',
      completedAt: '2024-01-15T10:42:34Z',
      duration: '12m 29s',
      productsFound: 234,
      productsCreated: 228,
      productsFailed: 6,
      progress: 100,
      logs: [
        { timestamp: '2024-01-15T10:30:05Z', level: 'info', message: 'Job started' },
        { timestamp: '2024-01-15T10:30:10Z', level: 'info', message: 'Crawling source URL...' },
        { timestamp: '2024-01-15T10:31:45Z', level: 'info', message: 'Found 234 product pages' },
        { timestamp: '2024-01-15T10:32:00Z', level: 'info', message: 'Starting product extraction...' },
        { timestamp: '2024-01-15T10:40:12Z', level: 'warning', message: '6 products failed validation' },
        { timestamp: '2024-01-15T10:42:34Z', level: 'success', message: 'Job completed successfully' }
      ],
      errors: [
        { productUrl: 'https://www.kohler.com/en/products/k-12345', error: 'Missing required field: price' },
        { productUrl: 'https://www.kohler.com/en/products/k-12346', error: 'Image download failed' }
      ]
    },
    {
      id: 'JOB-002',
      name: 'Parryware Sanitaryware Sync',
      brand: 'Parryware',
      sourceUrl: 'https://www.parryware.co.in/sitemap.xml',
      sourceType: 'sitemap',
      status: 'running',
      depth: 2,
      concurrency: 3,
      createdAt: '2024-01-15T14:00:00Z',
      startedAt: '2024-01-15T14:00:03Z',
      completedAt: null,
      duration: '8m 12s',
      productsFound: 156,
      productsCreated: 89,
      productsFailed: 2,
      progress: 58,
      logs: [
        { timestamp: '2024-01-15T14:00:03Z', level: 'info', message: 'Job started' },
        { timestamp: '2024-01-15T14:00:15Z', level: 'info', message: 'Parsing sitemap...' },
        { timestamp: '2024-01-15T14:01:30Z', level: 'info', message: 'Found 156 product URLs in sitemap' },
        { timestamp: '2024-01-15T14:02:00Z', level: 'info', message: 'Extracting products (89/156)...' }
      ],
      errors: []
    },
    {
      id: 'JOB-003',
      name: 'Delta Bathroom Collection',
      brand: 'Delta',
      sourceUrl: 'https://www.deltafaucet.com/bathroom',
      sourceType: 'url',
      status: 'failed',
      depth: 2,
      concurrency: 5,
      createdAt: '2024-01-15T09:00:00Z',
      startedAt: '2024-01-15T09:00:02Z',
      completedAt: '2024-01-15T09:05:45Z',
      duration: '5m 43s',
      productsFound: 0,
      productsCreated: 0,
      productsFailed: 0,
      progress: 15,
      logs: [
        { timestamp: '2024-01-15T09:00:02Z', level: 'info', message: 'Job started' },
        { timestamp: '2024-01-15T09:00:10Z', level: 'info', message: 'Crawling source URL...' },
        { timestamp: '2024-01-15T09:02:30Z', level: 'warning', message: 'Rate limit detected, retrying...' },
        { timestamp: '2024-01-15T09:05:45Z', level: 'error', message: 'Max retries exceeded. Job failed.' }
      ],
      errors: [
        { productUrl: 'https://www.deltafaucet.com/bathroom', error: 'HTTP 429: Too Many Requests' }
      ]
    },
    {
      id: 'JOB-004',
      name: 'Moen Kitchen Products',
      brand: 'Moen',
      sourceUrl: 'https://www.moen.com/products/kitchen',
      sourceType: 'url',
      status: 'pending',
      depth: 2,
      concurrency: 4,
      createdAt: '2024-01-15T15:30:00Z',
      startedAt: null,
      completedAt: null,
      duration: '-',
      productsFound: 0,
      productsCreated: 0,
      productsFailed: 0,
      progress: 0,
      logs: [],
      errors: []
    },
    {
      id: 'JOB-005',
      name: 'American Standard Full Catalog',
      brand: 'American Standard',
      sourceUrl: 'https://www.americanstandard-us.com/sitemap.xml',
      sourceType: 'sitemap',
      status: 'completed',
      depth: 3,
      concurrency: 6,
      createdAt: '2024-01-14T08:00:00Z',
      startedAt: '2024-01-14T08:00:04Z',
      completedAt: '2024-01-14T08:45:22Z',
      duration: '45m 18s',
      productsFound: 512,
      productsCreated: 498,
      productsFailed: 14,
      progress: 100,
      logs: [
        { timestamp: '2024-01-14T08:00:04Z', level: 'info', message: 'Job started' },
        { timestamp: '2024-01-14T08:00:30Z', level: 'info', message: 'Parsing sitemap...' },
        { timestamp: '2024-01-14T08:02:15Z', level: 'info', message: 'Found 512 product URLs' },
        { timestamp: '2024-01-14T08:45:22Z', level: 'success', message: 'Job completed with 14 failures' }
      ],
      errors: []
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint - fetch jobs
    setJobs(mockJobs);
  }, []);

  const filteredJobs = jobs.filter(job => {
    if (filters.status && job.status !== filters.status) return false;
    if (filters.brand && job.brand !== filters.brand) return false;
    return true;
  });

  const getStatusConfig = (status) => {
    const configs = {
      pending: { color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', icon: 'Clock', label: 'Pending' },
      running: { color: 'bg-[#22D3EE]/20 text-[#22D3EE] border-[#22D3EE]/30', icon: 'Loader2', label: 'Running', animate: true },
      completed: { color: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30', icon: 'CheckCircle', label: 'Completed' },
      failed: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: 'XCircle', label: 'Failed' },
      cancelled: { color: 'bg-slate-500/20 text-slate-400 border-slate-500/30', icon: 'Ban', label: 'Cancelled' }
    };
    return configs[status] || configs.pending;
  };

  const getLogLevelConfig = (level) => {
    const configs = {
      info: { color: 'text-white/70', icon: 'Info' },
      warning: { color: 'text-amber-400', icon: 'AlertTriangle' },
      error: { color: 'text-red-400', icon: 'XCircle' },
      success: { color: 'text-[#10B981]', icon: 'CheckCircle' }
    };
    return configs[level] || configs.info;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: connect API endpoint - create job
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newJobData = {
      id: `JOB-${String(jobs.length + 1).padStart(3, '0')}`,
      name: newJob.name || `${newJob.brand} Import`,
      brand: newJob.brand,
      sourceUrl: newJob.sourceUrl,
      sourceType: newJob.sourceType,
      status: 'pending',
      depth: newJob.depth,
      concurrency: newJob.concurrency,
      createdAt: new Date().toISOString(),
      startedAt: null,
      completedAt: null,
      duration: '-',
      productsFound: 0,
      productsCreated: 0,
      productsFailed: 0,
      progress: 0,
      logs: [],
      errors: []
    };

    setJobs(prev => [newJobData, ...prev]);
    setNewJob({ brand: '', sourceUrl: '', sourceType: 'url', depth: 2, concurrency: 5, name: '' });
    setShowNewJobForm(false);
    setIsSubmitting(false);
  };

  const handleRetryJob = (jobId) => {
    setJobs(prev => prev.map(job =>
      job.id === jobId
        ? { ...job, status: 'pending', progress: 0, logs: [...job.logs, { timestamp: new Date().toISOString(), level: 'info', message: 'Job queued for retry' }] }
        : job
    ));
    // TODO: connect API endpoint - retry job
  };

  const handleCancelJob = (jobId) => {
    setJobs(prev => prev.map(job =>
      job.id === jobId && (job.status === 'running' || job.status === 'pending')
        ? { ...job, status: 'cancelled', logs: [...job.logs, { timestamp: new Date().toISOString(), level: 'warning', message: 'Job cancelled by user' }] }
        : job
    ));
    setSelectedJob(prev => prev?.id === jobId ? { ...prev, status: 'cancelled' } : prev);
    // TODO: connect API endpoint - cancel job
  };

  const uniqueBrands = [...new Set(jobs.map(j => j.brand))];

  return (
    <div className="min-h-screen bg-[#050506] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#5E6AD2]/15 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#22D3EE]/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <Header />

      <main className="relative z-10 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Scraping Jobs</h1>
              <p className="text-white/60">Create and monitor product scraping jobs</p>
            </div>
            <button
              onClick={() => setShowNewJobForm(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium shadow-lg shadow-[#5E6AD2]/30 hover:shadow-[#5E6AD2]/50 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Icon name="Plus" className="w-5 h-5" />
              <span>New Scrape Job</span>
            </button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Jobs', value: jobs.length, icon: 'Briefcase', color: 'from-[#5E6AD2] to-[#7C3AED]' },
              { label: 'Running', value: jobs.filter(j => j.status === 'running').length, icon: 'Loader2', color: 'from-[#22D3EE] to-[#5E6AD2]' },
              { label: 'Completed', value: jobs.filter(j => j.status === 'completed').length, icon: 'CheckCircle', color: 'from-[#10B981] to-[#22D3EE]' },
              { label: 'Failed', value: jobs.filter(j => j.status === 'failed').length, icon: 'XCircle', color: 'from-red-500 to-orange-500' }
            ].map((stat, index) => (
              <div key={index} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon name={stat.icon} className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
            >
              <option value="" className="bg-[#0a0a0b]">All Statuses</option>
              <option value="pending" className="bg-[#0a0a0b]">Pending</option>
              <option value="running" className="bg-[#0a0a0b]">Running</option>
              <option value="completed" className="bg-[#0a0a0b]">Completed</option>
              <option value="failed" className="bg-[#0a0a0b]">Failed</option>
              <option value="cancelled" className="bg-[#0a0a0b]">Cancelled</option>
            </select>
            <select
              value={filters.brand}
              onChange={(e) => setFilters(prev => ({ ...prev, brand: e.target.value }))}
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
            >
              <option value="" className="bg-[#0a0a0b]">All Brands</option>
              {uniqueBrands.map(brand => (
                <option key={brand} value={brand} className="bg-[#0a0a0b]">{brand}</option>
              ))}
            </select>
            {(filters.status || filters.brand) && (
              <button
                onClick={() => setFilters({ status: '', brand: '' })}
                className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 text-sm flex items-center gap-2"
              >
                <Icon name="X" className="w-4 h-4" />
                Clear Filters
              </button>
            )}
            <div className="ml-auto text-sm text-white/60">
              {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''}
            </div>
          </div>

          {/* Job List */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="divide-y divide-white/5">
              {filteredJobs.map((job) => {
                const statusConfig = getStatusConfig(job.status);
                return (
                  <div
                    key={job.id}
                    className="p-4 md:p-6 hover:bg-white/5 transition-colors duration-300 cursor-pointer"
                    onClick={() => setSelectedJob(job)}
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border flex items-center gap-1.5 ${statusConfig.color}`}>
                            <Icon name={statusConfig.icon} className={`w-3.5 h-3.5 ${statusConfig.animate ? 'animate-spin' : ''}`} />
                            {statusConfig.label}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white/70 text-xs font-medium">
                            {job.brand}
                          </span>
                        </div>
                        <h3 className="font-semibold text-lg mb-1 truncate">{job.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-white/50">
                          <span className="flex items-center gap-1.5">
                            <Icon name="Hash" className="w-4 h-4" />
                            {job.id}
                          </span>
                          <span className="flex items-center gap-1.5 truncate">
                            <Icon name="Link" className="w-4 h-4" />
                            {job.sourceUrl.substring(0, 40)}...
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-lg font-semibold">{job.productsFound}</div>
                            <div className="text-xs text-white/50">Found</div>
                          </div>
                          <div>
                            <div className="text-lg font-semibold text-[#10B981]">{job.productsCreated}</div>
                            <div className="text-xs text-white/50">Created</div>
                          </div>
                          <div>
                            <div className="text-lg font-semibold text-red-400">{job.productsFailed}</div>
                            <div className="text-xs text-white/50">Failed</div>
                          </div>
                        </div>

                        <div className="hidden md:block w-32">
                          {job.status === 'running' ? (
                            <div>
                              <div className="flex items-center justify-between text-xs mb-1">
                                <span className="text-white/60">Progress</span>
                                <span className="font-medium">{job.progress}%</span>
                              </div>
                              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] transition-all duration-500"
                                  style={{ width: `${job.progress}%` }}
                                />
                              </div>
                            </div>
                          ) : (
                            <div className="text-right">
                              <div className="text-sm text-white/60">{job.duration}</div>
                              <div className="text-xs text-white/40">{formatDate(job.createdAt)}</div>
                            </div>
                          )}
                        </div>

                        <Icon name="ChevronRight" className="w-5 h-5 text-white/40" />
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredJobs.length === 0 && (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                    <Icon name="Briefcase" className="w-8 h-8 text-white/40" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">No jobs found</h3>
                  <p className="text-white/60 mb-4">Create a new scrape job to get started</p>
                  <button
                    onClick={() => setShowNewJobForm(true)}
                    className="px-4 py-2 rounded-xl bg-[#5E6AD2]/20 text-[#5E6AD2] hover:bg-[#5E6AD2]/30 transition-colors duration-300"
                  >
                    Create Job
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* New Job Form Modal */}
      {showNewJobForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowNewJobForm(false)} />
          <div className="relative backdrop-blur-xl bg-[#0a0a0b] border border-white/10 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Create New Scrape Job</h3>
              <button
                onClick={() => setShowNewJobForm(false)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Icon name="X" className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Job Name (Optional)</label>
                <input
                  type="text"
                  value={newJob.name}
                  onChange={(e) => setNewJob(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Kohler Kitchen Collection"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Brand *</label>
                <select
                  value={newJob.brand}
                  onChange={(e) => setNewJob(prev => ({ ...prev, brand: e.target.value }))}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#0a0a0b]">Select a brand</option>
                  {brands.map(brand => (
                    <option key={brand} value={brand} className="bg-[#0a0a0b]">{brand}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Source Type</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setNewJob(prev => ({ ...prev, sourceType: 'url' }))}
                    className={`flex-1 px-4 py-3 rounded-xl border transition-all duration-300 ${newJob.sourceType === 'url' ? 'bg-[#5E6AD2]/20 border-[#5E6AD2]/50 text-white' : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}
                  >
                    <Icon name="Link" className="w-5 h-5 mx-auto mb-1" />
                    <div className="text-sm">URL</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewJob(prev => ({ ...prev, sourceType: 'sitemap' }))}
                    className={`flex-1 px-4 py-3 rounded-xl border transition-all duration-300 ${newJob.sourceType === 'sitemap' ? 'bg-[#5E6AD2]/20 border-[#5E6AD2]/50 text-white' : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}
                  >
                    <Icon name="FileCode" className="w-5 h-5 mx-auto mb-1" />
                    <div className="text-sm">Sitemap</div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  {newJob.sourceType === 'sitemap' ? 'Sitemap URL *' : 'Source URL *'}
                </label>
                <input
                  type="url"
                  value={newJob.sourceUrl}
                  onChange={(e) => setNewJob(prev => ({ ...prev, sourceUrl: e.target.value }))}
                  placeholder={newJob.sourceType === 'sitemap' ? 'https://example.com/sitemap.xml' : 'https://example.com/products'}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Crawl Depth</label>
                  <select
                    value={newJob.depth}
                    onChange={(e) => setNewJob(prev => ({ ...prev, depth: parseInt(e.target.value) }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5].map(d => (
                      <option key={d} value={d} className="bg-[#0a0a0b]">{d} level{d > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Concurrency</label>
                  <select
                    value={newJob.concurrency}
                    onChange={(e) => setNewJob(prev => ({ ...prev, concurrency: parseInt(e.target.value) }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                  >
                    {[1, 2, 3, 5, 10].map(c => (
                      <option key={c} value={c} className="bg-[#0a0a0b]">{c} request{c > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewJobForm(false)}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !newJob.brand || !newJob.sourceUrl}
                  className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Icon name="Play" className="w-5 h-5" />
                      Create Job
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Job Detail Drawer */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedJob(null)} />
          <div className="relative w-full max-w-xl bg-[#0a0a0b] border-l border-white/10 h-full overflow-y-auto">
            <div className="sticky top-0 bg-[#0a0a0b]/95 backdrop-blur-xl border-b border-white/10 p-4 flex items-center justify-between z-10">
              <h3 className="font-semibold text-lg">Job Details</h3>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Icon name="X" className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Job Header */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1.5 rounded-lg text-sm font-medium border flex items-center gap-1.5 ${getStatusConfig(selectedJob.status).color}`}>
                    <Icon name={getStatusConfig(selectedJob.status).icon} className={`w-4 h-4 ${getStatusConfig(selectedJob.status).animate ? 'animate-spin' : ''}`} />
                    {getStatusConfig(selectedJob.status).label}
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-white/10 text-white/70 text-sm font-medium">
                    {selectedJob.brand}
                  </span>
                </div>
                <h2 className="text-xl font-bold mb-2">{selectedJob.name}</h2>
                <p className="text-white/60 text-sm break-all">{selectedJob.sourceUrl}</p>
              </div>

              {/* Progress */}
              {selectedJob.status === 'running' && (
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/60">Progress</span>
                    <span className="font-semibold">{selectedJob.progress}%</span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] transition-all duration-500"
                      style={{ width: `${selectedJob.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold">{selectedJob.productsFound}</div>
                  <div className="text-sm text-white/60">Products Found</div>
                </div>
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold text-[#10B981]">{selectedJob.productsCreated}</div>
                  <div className="text-sm text-white/60">Products Created</div>
                </div>
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold text-red-400">{selectedJob.productsFailed}</div>
                  <div className="text-sm text-white/60">Products Failed</div>
                </div>
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold">{selectedJob.duration}</div>
                  <div className="text-sm text-white/60">Duration</div>
                </div>
              </div>

              {/* Timings */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                <h4 className="font-medium mb-3">Timings</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/60">Created</span>
                    <span>{formatDate(selectedJob.createdAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Started</span>
                    <span>{formatDate(selectedJob.startedAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Completed</span>
                    <span>{formatDate(selectedJob.completedAt)}</span>
                  </div>
                </div>
              </div>

              {/* Configuration */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                <h4 className="font-medium mb-3">Configuration</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/60">Source Type</span>
                    <span className="capitalize">{selectedJob.sourceType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Crawl Depth</span>
                    <span>{selectedJob.depth} levels</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Concurrency</span>
                    <span>{selectedJob.concurrency} requests</span>
                  </div>
                </div>
              </div>

              {/* Logs */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <div className="p-4 border-b border-white/10">
                  <h4 className="font-medium flex items-center gap-2">
                    <Icon name="Terminal" className="w-4 h-4" />
                    Logs ({selectedJob.logs.length})
                  </h4>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {selectedJob.logs.length > 0 ? (
                    <div className="divide-y divide-white/5">
                      {selectedJob.logs.map((log, index) => {
                        const logConfig = getLogLevelConfig(log.level);
                        return (
                          <div key={index} className="p-3 text-sm font-mono">
                            <div className="flex items-start gap-2">
                              <Icon name={logConfig.icon} className={`w-4 h-4 mt-0.5 ${logConfig.color}`} />
                              <div className="flex-1 min-w-0">
                                <span className={logConfig.color}>{log.message}</span>
                                <div className="text-xs text-white/40 mt-1">
                                  {formatDate(log.timestamp)}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-6 text-center text-white/40">
                      No logs available
                    </div>
                  )}
                </div>
              </div>

              {/* Errors */}
              {selectedJob.errors.length > 0 && (
                <div className="backdrop-blur-xl bg-red-500/10 border border-red-500/20 rounded-xl overflow-hidden">
                  <div className="p-4 border-b border-red-500/20">
                    <h4 className="font-medium text-red-400 flex items-center gap-2">
                      <Icon name="AlertTriangle" className="w-4 h-4" />
                      Errors ({selectedJob.errors.length})
                    </h4>
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    <div className="divide-y divide-red-500/10">
                      {selectedJob.errors.map((error, index) => (
                        <div key={index} className="p-3 text-sm">
                          <div className="text-red-400 mb-1">{error.error}</div>
                          <div className="text-white/40 text-xs truncate">{error.productUrl}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                {(selectedJob.status === 'failed' || selectedJob.status === 'cancelled') && (
                  <button
                    onClick={() => handleRetryJob(selectedJob.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#5E6AD2]/20 border border-[#5E6AD2]/30 text-[#5E6AD2] hover:bg-[#5E6AD2]/30 transition-all duration-300"
                  >
                    <Icon name="RotateCcw" className="w-5 h-5" />
                    Retry Job
                  </button>
                )}
                {(selectedJob.status === 'running' || selectedJob.status === 'pending') && (
                  <button
                    onClick={() => handleCancelJob(selectedJob.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 transition-all duration-300"
                  >
                    <Icon name="XCircle" className="w-5 h-5" />
                    Cancel Job
                  </button>
                )}
                {selectedJob.status === 'completed' && (
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] hover:bg-[#10B981]/30 transition-all duration-300">
                    <Icon name="Eye" className="w-5 h-5" />
                    View Products
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Jobs;