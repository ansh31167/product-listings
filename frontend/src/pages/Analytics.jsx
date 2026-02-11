import { useState, useEffect, useMemo } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Analytics = () => {
  const [dateRange, setDateRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  const kpiData = {
    totalProducts: { value: 12847, change: 12.5, changeType: 'up' },
    last24hProducts: { value: 342, change: 8.2, changeType: 'up' },
    totalRewrites: { value: 9234, change: 15.3, changeType: 'up' },
    last24hRewrites: { value: 287, change: -2.1, changeType: 'down' },
    totalPublished: { value: 7891, change: 18.7, changeType: 'up' },
    last24hPublished: { value: 156, change: 5.4, changeType: 'up' },
    failureRate: { value: 0.8, change: -0.3, changeType: 'down' },
    avgProcessTime: { value: 2.4, change: -12.5, changeType: 'down' }
  };

  const trendData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: {
      scraped: [420, 380, 510, 445, 520, 290, 342],
      rewritten: [380, 350, 470, 410, 480, 260, 287],
      published: [320, 290, 400, 350, 420, 210, 156]
    }
  };

  const brandBreakdown = [
    { name: 'Kohler', products: 3456, percentage: 27, color: '#5E6AD2' },
    { name: 'Parryware', products: 2891, percentage: 22, color: '#22D3EE' },
    { name: 'Delta', products: 2234, percentage: 17, color: '#10B981' },
    { name: 'Moen', products: 1987, percentage: 15, color: '#F59E0B' },
    { name: 'American Standard', products: 1456, percentage: 11, color: '#EF4444' },
    { name: 'Others', products: 823, percentage: 8, color: '#8B5CF6' }
  ];

  const categoryBreakdown = [
    { name: 'Kitchen Faucets', products: 2845, percentage: 22 },
    { name: 'Bathroom Faucets', products: 2456, percentage: 19 },
    { name: 'Showerheads', products: 1987, percentage: 15 },
    { name: 'Toilets', products: 1654, percentage: 13 },
    { name: 'Basins', products: 1432, percentage: 11 },
    { name: 'Accessories', products: 1234, percentage: 10 },
    { name: 'Bathtubs', products: 876, percentage: 7 },
    { name: 'Other', products: 363, percentage: 3 }
  ];

  const errorDistribution = [
    { type: 'Scrape Timeout', count: 45, percentage: 35, icon: 'Clock' },
    { type: 'Missing Data', count: 32, percentage: 25, icon: 'FileX' },
    { type: 'Image Download Failed', count: 28, percentage: 22, icon: 'ImageOff' },
    { type: 'Rate Limited', count: 15, percentage: 12, icon: 'Ban' },
    { type: 'Other', count: 8, percentage: 6, icon: 'AlertCircle' }
  ];

  const recentActivity = [
    { id: 1, type: 'scrape', message: 'Kohler kitchen faucets batch completed', count: 87, timestamp: '5 min ago', status: 'success' },
    { id: 2, type: 'rewrite', message: 'AI rewrite batch processed', count: 156, timestamp: '12 min ago', status: 'success' },
    { id: 3, type: 'publish', message: 'Products published to Shopify', count: 45, timestamp: '18 min ago', status: 'success' },
    { id: 4, type: 'error', message: 'Scrape job failed - Delta', count: 1, timestamp: '25 min ago', status: 'error' },
    { id: 5, type: 'scrape', message: 'Parryware sanitaryware sync', count: 234, timestamp: '32 min ago', status: 'success' }
  ];

  useEffect(() => {
    // TODO: connect API endpoint - fetch analytics data
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [dateRange]);

  const maxTrendValue = useMemo(() => {
    const all = [...trendData.datasets.scraped, ...trendData.datasets.rewritten, ...trendData.datasets.published];
    return Math.max(...all);
  }, []);

  const getActivityIcon = (type) => {
    const icons = {
      scrape: 'Search',
      rewrite: 'Sparkles',
      publish: 'Upload',
      error: 'AlertTriangle'
    };
    return icons[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colors = {
      scrape: 'text-[#5E6AD2] bg-[#5E6AD2]/20',
      rewrite: 'text-[#22D3EE] bg-[#22D3EE]/20',
      publish: 'text-[#10B981] bg-[#10B981]/20',
      error: 'text-red-400 bg-red-500/20'
    };
    return colors[type] || 'text-white/60 bg-white/10';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050506] text-white flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Icon name="Loader2" className="w-6 h-6 animate-spin text-[#5E6AD2]" />
          <span>Loading analytics...</span>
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
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Analytics</h1>
              <p className="text-white/60">Track performance metrics and pipeline health</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
              >
                <option value="24h" className="bg-[#0a0a0b]">Last 24 Hours</option>
                <option value="7d" className="bg-[#0a0a0b]">Last 7 Days</option>
                <option value="30d" className="bg-[#0a0a0b]">Last 30 Days</option>
                <option value="90d" className="bg-[#0a0a0b]">Last 90 Days</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <Icon name="Download" className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>

          {/* KPI Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Products', value: kpiData.totalProducts.value.toLocaleString(), subValue: `+${kpiData.last24hProducts.value} today`, change: kpiData.totalProducts.change, changeType: kpiData.totalProducts.changeType, icon: 'Package', gradient: 'from-[#5E6AD2] to-[#7C3AED]' },
              { label: 'Rewrites Completed', value: kpiData.totalRewrites.value.toLocaleString(), subValue: `+${kpiData.last24hRewrites.value} today`, change: kpiData.totalRewrites.change, changeType: kpiData.totalRewrites.changeType, icon: 'Sparkles', gradient: 'from-[#22D3EE] to-[#5E6AD2]' },
              { label: 'Published to Shopify', value: kpiData.totalPublished.value.toLocaleString(), subValue: `+${kpiData.last24hPublished.value} today`, change: kpiData.totalPublished.change, changeType: kpiData.totalPublished.changeType, icon: 'Upload', gradient: 'from-[#10B981] to-[#22D3EE]' },
              { label: 'Failure Rate', value: `${kpiData.failureRate.value}%`, subValue: `${kpiData.avgProcessTime.value}s avg time`, change: Math.abs(kpiData.failureRate.change), changeType: kpiData.failureRate.changeType, icon: 'AlertTriangle', gradient: 'from-amber-500 to-orange-500', invertChange: true }
            ].map((kpi, index) => (
              <div key={index} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.07] transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${kpi.gradient} flex items-center justify-center shadow-lg`}>
                    <Icon name={kpi.icon} className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${kpi.invertChange ? (kpi.changeType === 'down' ? 'bg-[#10B981]/20 text-[#10B981]' : 'bg-red-500/20 text-red-400') : (kpi.changeType === 'up' ? 'bg-[#10B981]/20 text-[#10B981]' : 'bg-red-500/20 text-red-400')}`}>
                    <Icon name={kpi.changeType === 'up' ? 'TrendingUp' : 'TrendingDown'} className="w-3 h-3" />
                    {kpi.change}%
                  </div>
                </div>
                <div className="text-3xl font-bold mb-1">{kpi.value}</div>
                <div className="text-sm text-white/60">{kpi.label}</div>
                <div className="text-xs text-white/40 mt-1">{kpi.subValue}</div>
              </div>
            ))}
          </div>

          {/* Trends Chart */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-semibold mb-1">Processing Trends</h2>
                <p className="text-sm text-white/60">Products processed over time</p>
              </div>
              <div className="flex items-center gap-4">
                {[
                  { key: 'all', label: 'All', color: 'white' },
                  { key: 'scraped', label: 'Scraped', color: '#5E6AD2' },
                  { key: 'rewritten', label: 'Rewritten', color: '#22D3EE' },
                  { key: 'published', label: 'Published', color: '#10B981' }
                ].map((metric) => (
                  <button
                    key={metric.key}
                    onClick={() => setSelectedMetric(metric.key)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-300 ${selectedMetric === metric.key ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white'}`}
                  >
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: metric.color }} />
                    {metric.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart Area */}
            <div className="h-64 flex items-end justify-between gap-2 md:gap-4">
              {trendData.labels.map((day, dayIndex) => (
                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full h-52 flex items-end justify-center gap-1">
                    {(selectedMetric === 'all' || selectedMetric === 'scraped') && (
                      <div
                        className="w-full max-w-[20px] bg-gradient-to-t from-[#5E6AD2] to-[#5E6AD2]/50 rounded-t-lg transition-all duration-700 hover:from-[#5E6AD2] hover:to-[#7C3AED]"
                        style={{ height: `${(trendData.datasets.scraped[dayIndex] / maxTrendValue) * 100}%` }}
                        title={`Scraped: ${trendData.datasets.scraped[dayIndex]}`}
                      />
                    )}
                    {(selectedMetric === 'all' || selectedMetric === 'rewritten') && (
                      <div
                        className="w-full max-w-[20px] bg-gradient-to-t from-[#22D3EE] to-[#22D3EE]/50 rounded-t-lg transition-all duration-700 hover:from-[#22D3EE] hover:to-[#5E6AD2]"
                        style={{ height: `${(trendData.datasets.rewritten[dayIndex] / maxTrendValue) * 100}%` }}
                        title={`Rewritten: ${trendData.datasets.rewritten[dayIndex]}`}
                      />
                    )}
                    {(selectedMetric === 'all' || selectedMetric === 'published') && (
                      <div
                        className="w-full max-w-[20px] bg-gradient-to-t from-[#10B981] to-[#10B981]/50 rounded-t-lg transition-all duration-700 hover:from-[#10B981] hover:to-[#22D3EE]"
                        style={{ height: `${(trendData.datasets.published[dayIndex] / maxTrendValue) * 100}%` }}
                        title={`Published: ${trendData.datasets.published[dayIndex]}`}
                      />
                    )}
                  </div>
                  <span className="text-xs text-white/50">{day}</span>
                </div>
              ))}
            </div>

            {/* Chart Summary */}
            <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#5E6AD2]">{trendData.datasets.scraped.reduce((a, b) => a + b, 0).toLocaleString()}</div>
                <div className="text-sm text-white/60">Total Scraped</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#22D3EE]">{trendData.datasets.rewritten.reduce((a, b) => a + b, 0).toLocaleString()}</div>
                <div className="text-sm text-white/60">Total Rewritten</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#10B981]">{trendData.datasets.published.reduce((a, b) => a + b, 0).toLocaleString()}</div>
                <div className="text-sm text-white/60">Total Published</div>
              </div>
            </div>
          </div>

          {/* Breakdowns Grid */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Brand Breakdown */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold mb-1">By Brand</h3>
                  <p className="text-sm text-white/60">Product distribution across brands</p>
                </div>
                <Icon name="Building2" className="w-5 h-5 text-white/40" />
              </div>

              <div className="space-y-4">
                {brandBreakdown.map((brand, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: brand.color }} />
                        <span className="font-medium">{brand.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold">{brand.products.toLocaleString()}</span>
                        <span className="text-white/50 text-sm ml-2">({brand.percentage}%)</span>
                      </div>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${brand.percentage}%`, backgroundColor: brand.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold mb-1">By Category</h3>
                  <p className="text-sm text-white/60">Product distribution across categories</p>
                </div>
                <Icon name="FolderTree" className="w-5 h-5 text-white/40" />
              </div>

              <div className="space-y-3">
                {categoryBreakdown.map((category, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/[0.07] transition-colors duration-300">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-white/30 w-6">#{index + 1}</span>
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] rounded-full transition-all duration-700"
                          style={{ width: `${category.percentage}%` }}
                        />
                      </div>
                      <span className="font-semibold w-16 text-right">{category.products.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Error Distribution & Recent Activity */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Error Distribution */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold mb-1">Error Distribution</h3>
                  <p className="text-sm text-white/60">Breakdown of failure types</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 text-sm">
                  <Icon name="AlertTriangle" className="w-4 h-4" />
                  {errorDistribution.reduce((sum, e) => sum + e.count, 0)} total
                </div>
              </div>

              <div className="space-y-4">
                {errorDistribution.map((error, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                      <Icon name={error.icon} className="w-5 h-5 text-red-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{error.type}</span>
                        <span className="text-sm text-white/60">{error.count} ({error.percentage}%)</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full transition-all duration-700"
                          style={{ width: `${error.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all duration-300">
                  <Icon name="FileText" className="w-4 h-4" />
                  View Error Logs
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold mb-1">Recent Activity</h3>
                  <p className="text-sm text-white/60">Latest pipeline events</p>
                </div>
                <button className="text-sm text-[#5E6AD2] hover:text-[#22D3EE] transition-colors duration-300">
                  View All
                </button>
              </div>

              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/[0.07] transition-colors duration-300">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getActivityColor(activity.type)}`}>
                      <Icon name={getActivityIcon(activity.type)} className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium truncate">{activity.message}</span>
                        {activity.status === 'success' && (
                          <span className="px-2 py-0.5 rounded text-xs bg-[#10B981]/20 text-[#10B981]">+{activity.count}</span>
                        )}
                        {activity.status === 'error' && (
                          <span className="px-2 py-0.5 rounded text-xs bg-red-500/20 text-red-400">Failed</span>
                        )}
                      </div>
                      <span className="text-xs text-white/50">{activity.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-center">
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  Live updates enabled
                </div>
              </div>
            </div>
          </div>

          {/* Performance Insights */}
          <div className="mt-8 backdrop-blur-xl bg-gradient-to-br from-[#5E6AD2]/10 to-[#22D3EE]/10 border border-white/10 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#22D3EE] flex items-center justify-center flex-shrink-0">
                <Icon name="Lightbulb" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Performance Insights</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-start gap-2">
                    <Icon name="TrendingUp" className="w-4 h-4 text-[#10B981] mt-0.5" />
                    <span className="text-white/80">Scrape throughput increased by <strong className="text-[#10B981]">18%</strong> this week due to optimized concurrency settings.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Icon name="Zap" className="w-4 h-4 text-[#22D3EE] mt-0.5" />
                    <span className="text-white/80">Average rewrite time reduced to <strong className="text-[#22D3EE]">2.4 seconds</strong> per product with new AI model.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Icon name="AlertCircle" className="w-4 h-4 text-amber-400 mt-0.5" />
                    <span className="text-white/80">Consider increasing rate limits for Delta - <strong className="text-amber-400">35%</strong> of errors are timeouts.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Analytics;