import { useState, useEffect, useMemo } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const [selectedLog, setSelectedLog] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiveMode, setIsLiveMode] = useState(false);
  const [filters, setFilters] = useState({
    level: 'all',
    source: 'all',
    timeRange: '1h',
    search: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const logsPerPage = 20;

  const mockLogs = [
    {
      id: 'log-001',
      timestamp: '2024-01-15T14:32:45.123Z',
      level: 'info',
      source: 'scraper',
      message: 'Started scraping job JOB-042 for Kohler kitchen faucets',
      context: {
        jobId: 'JOB-042',
        brand: 'Kohler',
        category: 'Kitchen Faucets',
        sourceUrl: 'https://www.kohler.com/en/products/kitchen-faucets',
        requestId: 'req-abc123',
        userId: 'user-001'
      }
    },
    {
      id: 'log-002',
      timestamp: '2024-01-15T14:32:46.456Z',
      level: 'info',
      source: 'scraper',
      message: 'Found 234 product URLs in sitemap',
      context: {
        jobId: 'JOB-042',
        urlCount: 234,
        parseTime: '1.2s'
      }
    },
    {
      id: 'log-003',
      timestamp: '2024-01-15T14:33:12.789Z',
      level: 'warn',
      source: 'scraper',
      message: 'Rate limit detected, implementing backoff strategy',
      context: {
        jobId: 'JOB-042',
        httpStatus: 429,
        retryAfter: 30,
        attemptNumber: 1
      }
    },
    {
      id: 'log-004',
      timestamp: '2024-01-15T14:35:22.321Z',
      level: 'info',
      source: 'rewriter',
      message: 'AI rewrite batch started for 50 products',
      context: {
        batchId: 'batch-789',
        productCount: 50,
        model: 'gpt-4-turbo',
        estimatedTime: '120s'
      }
    },
    {
      id: 'log-005',
      timestamp: '2024-01-15T14:36:45.654Z',
      level: 'error',
      source: 'rewriter',
      message: 'Failed to rewrite product K-73050: Token limit exceeded',
      context: {
        productId: 'PRD-001',
        sku: 'K-73050',
        errorCode: 'TOKEN_LIMIT_EXCEEDED',
        inputTokens: 8500,
        maxTokens: 8000,
        stackTrace: 'Error: Token limit exceeded\n    at RewriteService.process (/app/services/rewrite.js:142)\n    at async BatchProcessor.run (/app/processors/batch.js:89)'
      }
    },
    {
      id: 'log-006',
      timestamp: '2024-01-15T14:38:12.987Z',
      level: 'info',
      source: 'shopify',
      message: 'Successfully published 45 products to Shopify store',
      context: {
        storeId: 'store-001',
        storeName: 'Modern Bath Co',
        publishedCount: 45,
        collectionId: 'col-007',
        syncDuration: '32s'
      }
    },
    {
      id: 'log-007',
      timestamp: '2024-01-15T14:39:05.111Z',
      level: 'warn',
      source: 'shopify',
      message: 'Product variant sync partially failed - 3 variants skipped',
      context: {
        productId: 'PRD-015',
        totalVariants: 8,
        skippedVariants: 3,
        reason: 'Duplicate SKU detected',
        skippedSkus: ['K-73050-VS-DUP1', 'K-73050-VS-DUP2', 'K-73050-VS-DUP3']
      }
    },
    {
      id: 'log-008',
      timestamp: '2024-01-15T14:40:22.444Z',
      level: 'error',
      source: 'api',
      message: 'Authentication failed for API request to /api/v1/products',
      context: {
        endpoint: '/api/v1/products',
        method: 'POST',
        statusCode: 401,
        clientIp: '192.168.1.100',
        userAgent: 'Mozilla/5.0',
        errorMessage: 'Invalid or expired token'
      }
    },
    {
      id: 'log-009',
      timestamp: '2024-01-15T14:41:33.777Z',
      level: 'info',
      source: 'api',
      message: 'Webhook received from Shopify for order fulfillment',
      context: {
        webhookId: 'wh-12345',
        topic: 'orders/fulfilled',
        shopDomain: 'modern-bath-co.myshopify.com',
        orderId: 'order-67890'
      }
    },
    {
      id: 'log-010',
      timestamp: '2024-01-15T14:42:55.999Z',
      level: 'info',
      source: 'scraper',
      message: 'Scraping job JOB-042 completed successfully',
      context: {
        jobId: 'JOB-042',
        duration: '10m 10s',
        productsScraped: 228,
        productsFailed: 6,
        successRate: '97.4%'
      }
    },
    {
      id: 'log-011',
      timestamp: '2024-01-15T14:43:12.123Z',
      level: 'error',
      source: 'scraper',
      message: 'Connection timeout while fetching product page',
      context: {
        jobId: 'JOB-043',
        url: 'https://www.parryware.co.in/product/c0465',
        timeout: 30000,
        attempt: 3,
        maxAttempts: 3
      }
    },
    {
      id: 'log-012',
      timestamp: '2024-01-15T14:44:45.456Z',
      level: 'warn',
      source: 'rewriter',
      message: 'AI response quality below threshold, requesting regeneration',
      context: {
        productId: 'PRD-089',
        qualityScore: 0.65,
        threshold: 0.75,
        regenerationCount: 1
      }
    },
    {
      id: 'log-013',
      timestamp: '2024-01-15T14:45:30.789Z',
      level: 'info',
      source: 'shopify',
      message: 'Inventory sync completed for 156 variants',
      context: {
        syncId: 'sync-456',
        variantsUpdated: 156,
        inventoryLocationId: 'loc-001',
        totalQuantityUpdated: 4523
      }
    },
    {
      id: 'log-014',
      timestamp: '2024-01-15T14:46:15.012Z',
      level: 'error',
      source: 'api',
      message: 'Database connection pool exhausted',
      context: {
        poolSize: 20,
        activeConnections: 20,
        waitingRequests: 15,
        errorCode: 'POOL_EXHAUSTED',
        stackTrace: 'Error: Connection pool exhausted\n    at Pool.acquire (/app/db/pool.js:78)\n    at QueryExecutor.execute (/app/db/executor.js:34)'
      }
    },
    {
      id: 'log-015',
      timestamp: '2024-01-15T14:47:00.345Z',
      level: 'info',
      source: 'api',
      message: 'Scheduled maintenance job started: cleanup old logs',
      context: {
        jobType: 'log_cleanup',
        retentionDays: 30,
        estimatedRecords: 150000
      }
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint - fetch logs
    const timer = setTimeout(() => {
      setLogs(mockLogs);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLiveMode) {
      const interval = setInterval(() => {
        const newLog = {
          id: `log-live-${Date.now()}`,
          timestamp: new Date().toISOString(),
          level: ['info', 'warn', 'error'][Math.floor(Math.random() * 3)],
          source: ['scraper', 'rewriter', 'shopify', 'api'][Math.floor(Math.random() * 4)],
          message: 'Live log entry - system monitoring active',
          context: { generated: true, timestamp: Date.now() }
        };
        setLogs(prev => [newLog, ...prev].slice(0, 100));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isLiveMode]);

  const filteredLogs = useMemo(() => {
    let result = [...logs];

    if (filters.level !== 'all') {
      result = result.filter(log => log.level === filters.level);
    }

    if (filters.source !== 'all') {
      result = result.filter(log => log.source === filters.source);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(log =>
        log.message.toLowerCase().includes(searchLower) ||
        log.id.toLowerCase().includes(searchLower) ||
        JSON.stringify(log.context).toLowerCase().includes(searchLower)
      );
    }

    if (filters.timeRange !== 'all') {
      const now = new Date();
      const ranges = {
        '15m': 15 * 60 * 1000,
        '1h': 60 * 60 * 1000,
        '6h': 6 * 60 * 60 * 1000,
        '24h': 24 * 60 * 60 * 1000,
        '7d': 7 * 24 * 60 * 60 * 1000
      };
      const cutoff = new Date(now.getTime() - ranges[filters.timeRange]);
      result = result.filter(log => new Date(log.timestamp) >= cutoff);
    }

    return result;
  }, [logs, filters]);

  const paginatedLogs = useMemo(() => {
    const start = (currentPage - 1) * logsPerPage;
    return filteredLogs.slice(start, start + logsPerPage);
  }, [filteredLogs, currentPage]);

  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);

  const logCounts = useMemo(() => ({
    total: logs.length,
    info: logs.filter(l => l.level === 'info').length,
    warn: logs.filter(l => l.level === 'warn').length,
    error: logs.filter(l => l.level === 'error').length
  }), [logs]);

  const getLevelConfig = (level) => {
    const configs = {
      info: { color: 'bg-[#5E6AD2]/20 text-[#5E6AD2] border-[#5E6AD2]/30', icon: 'Info', dotColor: 'bg-[#5E6AD2]' },
      warn: { color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', icon: 'AlertTriangle', dotColor: 'bg-amber-500' },
      error: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: 'XCircle', dotColor: 'bg-red-500' }
    };
    return configs[level] || configs.info;
  };

  const getSourceConfig = (source) => {
    const configs = {
      scraper: { color: 'text-[#5E6AD2]', icon: 'Search', label: 'Scraper' },
      rewriter: { color: 'text-[#22D3EE]', icon: 'Sparkles', label: 'Rewriter' },
      shopify: { color: 'text-[#10B981]', icon: 'ShoppingBag', label: 'Shopify' },
      api: { color: 'text-amber-400', icon: 'Globe', label: 'API' }
    };
    return configs[source] || { color: 'text-white/60', icon: 'Circle', label: source };
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatFullTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3
    });
  };

  const clearFilters = () => {
    setFilters({
      level: 'all',
      source: 'all',
      timeRange: '1h',
      search: ''
    });
    setCurrentPage(1);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050506] text-white flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Icon name="Loader2" className="w-6 h-6 animate-spin text-[#5E6AD2]" />
          <span>Loading logs...</span>
        </div>
      </div>
    );
  }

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
              <h1 className="text-3xl md:text-4xl font-bold mb-2">System Logs</h1>
              <p className="text-white/60">Monitor and debug system events</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsLiveMode(!isLiveMode)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-300 ${isLiveMode ? 'bg-[#10B981]/20 border-[#10B981]/50 text-[#10B981]' : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}
              >
                <div className={`w-2 h-2 rounded-full ${isLiveMode ? 'bg-[#10B981] animate-pulse' : 'bg-white/40'}`} />
                <span>{isLiveMode ? 'Live' : 'Paused'}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <Icon name="Download" className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>

          {/* Log Count Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Logs', value: logCounts.total, color: 'from-[#5E6AD2] to-[#7C3AED]', icon: 'FileText' },
              { label: 'Info', value: logCounts.info, color: 'from-[#5E6AD2] to-[#5E6AD2]', icon: 'Info' },
              { label: 'Warnings', value: logCounts.warn, color: 'from-amber-500 to-orange-500', icon: 'AlertTriangle' },
              { label: 'Errors', value: logCounts.error, color: 'from-red-500 to-red-600', icon: 'XCircle' }
            ].map((stat, index) => (
              <div key={index} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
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
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Icon name="Search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => {
                    setFilters(prev => ({ ...prev, search: e.target.value }));
                    setCurrentPage(1);
                  }}
                  placeholder="Search logs..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <select
                  value={filters.level}
                  onChange={(e) => {
                    setFilters(prev => ({ ...prev, level: e.target.value }));
                    setCurrentPage(1);
                  }}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer min-w-[130px]"
                >
                  <option value="all" className="bg-[#0a0a0b]">All Levels</option>
                  <option value="info" className="bg-[#0a0a0b]">Info</option>
                  <option value="warn" className="bg-[#0a0a0b]">Warning</option>
                  <option value="error" className="bg-[#0a0a0b]">Error</option>
                </select>

                <select
                  value={filters.source}
                  onChange={(e) => {
                    setFilters(prev => ({ ...prev, source: e.target.value }));
                    setCurrentPage(1);
                  }}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer min-w-[130px]"
                >
                  <option value="all" className="bg-[#0a0a0b]">All Sources</option>
                  <option value="scraper" className="bg-[#0a0a0b]">Scraper</option>
                  <option value="rewriter" className="bg-[#0a0a0b]">Rewriter</option>
                  <option value="shopify" className="bg-[#0a0a0b]">Shopify</option>
                  <option value="api" className="bg-[#0a0a0b]">API</option>
                </select>

                <select
                  value={filters.timeRange}
                  onChange={(e) => {
                    setFilters(prev => ({ ...prev, timeRange: e.target.value }));
                    setCurrentPage(1);
                  }}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer min-w-[130px]"
                >
                  <option value="15m" className="bg-[#0a0a0b]">Last 15 min</option>
                  <option value="1h" className="bg-[#0a0a0b]">Last 1 hour</option>
                  <option value="6h" className="bg-[#0a0a0b]">Last 6 hours</option>
                  <option value="24h" className="bg-[#0a0a0b]">Last 24 hours</option>
                  <option value="7d" className="bg-[#0a0a0b]">Last 7 days</option>
                  <option value="all" className="bg-[#0a0a0b]">All time</option>
                </select>

                {(filters.level !== 'all' || filters.source !== 'all' || filters.search) && (
                  <button
                    onClick={clearFilters}
                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
                  >
                    <Icon name="X" className="w-4 h-4" />
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3 text-sm text-white/50">
              Showing {filteredLogs.length} of {logs.length} logs
            </div>
          </div>

          {/* Log Table */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-4 text-left text-sm font-medium text-white/60 w-[180px]">Timestamp</th>
                    <th className="p-4 text-left text-sm font-medium text-white/60 w-[100px]">Level</th>
                    <th className="p-4 text-left text-sm font-medium text-white/60 w-[120px]">Source</th>
                    <th className="p-4 text-left text-sm font-medium text-white/60">Message</th>
                    <th className="p-4 text-right text-sm font-medium text-white/60 w-[80px]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {paginatedLogs.map((log) => {
                    const levelConfig = getLevelConfig(log.level);
                    const sourceConfig = getSourceConfig(log.source);
                    return (
                      <tr
                        key={log.id}
                        className="hover:bg-white/5 transition-colors duration-300 cursor-pointer"
                        onClick={() => setSelectedLog(log)}
                      >
                        <td className="p-4">
                          <div className="text-sm font-mono text-white/70">
                            {formatTimestamp(log.timestamp)}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${levelConfig.color}`}>
                            <Icon name={levelConfig.icon} className="w-3 h-3" />
                            {log.level.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className={`flex items-center gap-2 ${sourceConfig.color}`}>
                            <Icon name={sourceConfig.icon} className="w-4 h-4" />
                            <span className="text-sm font-medium">{sourceConfig.label}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="text-sm text-white/80 truncate max-w-md" title={log.message}>
                            {log.message}
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedLog(log);
                            }}
                            className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
                          >
                            <Icon name="ChevronRight" className="w-4 h-4 text-white/60" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {filteredLogs.length === 0 && (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                    <Icon name="FileText" className="w-8 h-8 text-white/40" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">No logs found</h3>
                  <p className="text-white/60 mb-4">Try adjusting your filters</p>
                  <button
                    onClick={clearFilters}
                    className="px-4 py-2 rounded-xl bg-[#5E6AD2]/20 text-[#5E6AD2] hover:bg-[#5E6AD2]/30 transition-colors duration-300"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="p-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-white/60">
                  Page {currentPage} of {totalPages}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    <Icon name="ChevronsLeft" className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    <Icon name="ChevronLeft" className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 text-sm">
                    {currentPage} / {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    <Icon name="ChevronRight" className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    <Icon name="ChevronsRight" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Log Detail Drawer */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedLog(null)} />
          <div className="relative w-full max-w-xl bg-[#0a0a0b] border-l border-white/10 h-full overflow-y-auto">
            <div className="sticky top-0 bg-[#0a0a0b]/95 backdrop-blur-xl border-b border-white/10 p-4 flex items-center justify-between z-10">
              <h3 className="font-semibold text-lg">Log Details</h3>
              <button
                onClick={() => setSelectedLog(null)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Icon name="X" className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Log Header */}
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border ${getLevelConfig(selectedLog.level).color}`}>
                  <Icon name={getLevelConfig(selectedLog.level).icon} className="w-4 h-4" />
                  {selectedLog.level.toUpperCase()}
                </span>
                <div className={`flex items-center gap-2 ${getSourceConfig(selectedLog.source).color}`}>
                  <Icon name={getSourceConfig(selectedLog.source).icon} className="w-4 h-4" />
                  <span className="text-sm font-medium">{getSourceConfig(selectedLog.source).label}</span>
                </div>
              </div>

              {/* Timestamp */}
              <div>
                <label className="text-xs text-white/50 uppercase tracking-wider">Timestamp</label>
                <div className="mt-1 font-mono text-sm">{formatFullTimestamp(selectedLog.timestamp)}</div>
              </div>

              {/* Log ID */}
              <div>
                <label className="text-xs text-white/50 uppercase tracking-wider">Log ID</label>
                <div className="mt-1 font-mono text-sm text-white/80">{selectedLog.id}</div>
              </div>

              {/* Message */}
              <div>
                <label className="text-xs text-white/50 uppercase tracking-wider">Message</label>
                <div className="mt-2 p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-sm leading-relaxed">{selectedLog.message}</p>
                </div>
              </div>

              {/* Context JSON */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-white/50 uppercase tracking-wider">Context</label>
                  <button
                    onClick={() => navigator.clipboard.writeText(JSON.stringify(selectedLog.context, null, 2))}
                    className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
                  >
                    <Icon name="Copy" className="w-3 h-3" />
                    Copy
                  </button>
                </div>
                <div className="p-4 rounded-xl bg-[#0d0d0e] border border-white/10 overflow-x-auto">
                  <pre className="text-sm font-mono text-[#22D3EE] whitespace-pre-wrap">
                    {JSON.stringify(selectedLog.context, null, 2)}
                  </pre>
                </div>
              </div>

              {/* Stack Trace (if error) */}
              {selectedLog.context.stackTrace && (
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-wider">Stack Trace</label>
                  <div className="mt-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 overflow-x-auto">
                    <pre className="text-xs font-mono text-red-400 whitespace-pre-wrap">
                      {selectedLog.context.stackTrace}
                    </pre>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <Icon name="Search" className="w-4 h-4" />
                  Find Similar
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#5E6AD2]/20 border border-[#5E6AD2]/30 text-[#5E6AD2] hover:bg-[#5E6AD2]/30 transition-all duration-300">
                  <Icon name="ExternalLink" className="w-4 h-4" />
                  View in Context
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Logs;