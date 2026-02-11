import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [showBrandForm, setShowBrandForm] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [testUrl, setTestUrl] = useState('');
  const [testResult, setTestResult] = useState(null);
  const [isTesting, setIsTesting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [brandForm, setBrandForm] = useState({
    name: '',
    slug: '',
    baseUrl: '',
    logo: '',
    isActive: true,
    scrapeRules: {
      titleSelector: '',
      descriptionSelector: '',
      priceSelector: '',
      imageSelector: '',
      skuSelector: '',
      specsSelector: '',
      selectorType: 'css'
    },
    rateLimit: {
      requestsPerMinute: 30,
      delayBetweenRequests: 2000,
      respectRobotsTxt: true,
      maxConcurrency: 3
    }
  });

  const mockBrands = [
    {
      id: 'BRD-001',
      name: 'Kohler',
      slug: 'kohler',
      baseUrl: 'https://www.kohler.com',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop&auto=format',
      isActive: true,
      productsCount: 1247,
      lastJobStatus: 'completed',
      lastJobDate: '2024-01-15T10:30:00Z',
      scrapeRules: {
        titleSelector: 'h1.product-title',
        descriptionSelector: '.product-description p',
        priceSelector: '.price-value',
        imageSelector: '.product-gallery img',
        skuSelector: '.product-sku',
        specsSelector: '.specifications-table tr',
        selectorType: 'css'
      },
      rateLimit: {
        requestsPerMinute: 30,
        delayBetweenRequests: 2000,
        respectRobotsTxt: true,
        maxConcurrency: 3
      }
    },
    {
      id: 'BRD-002',
      name: 'Parryware',
      slug: 'parryware',
      baseUrl: 'https://www.parryware.co.in',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop&auto=format',
      isActive: true,
      productsCount: 856,
      lastJobStatus: 'running',
      lastJobDate: '2024-01-15T14:00:00Z',
      scrapeRules: {
        titleSelector: '.pdp-title h1',
        descriptionSelector: '#description-content',
        priceSelector: '.product-price .amount',
        imageSelector: '.product-image-gallery img[data-src]',
        skuSelector: '.product-code span',
        specsSelector: '.spec-list li',
        selectorType: 'css'
      },
      rateLimit: {
        requestsPerMinute: 20,
        delayBetweenRequests: 3000,
        respectRobotsTxt: true,
        maxConcurrency: 2
      }
    },
    {
      id: 'BRD-003',
      name: 'Delta Faucet',
      slug: 'delta',
      baseUrl: 'https://www.deltafaucet.com',
      logo: 'https://images.unsplash.com/photo-1572021335469-31706a17ber?w=100&h=100&fit=crop&auto=format',
      isActive: false,
      productsCount: 432,
      lastJobStatus: 'failed',
      lastJobDate: '2024-01-14T09:00:00Z',
      scrapeRules: {
        titleSelector: '//h1[@class="product-name"]',
        descriptionSelector: '//div[@id="product-description"]//p',
        priceSelector: '//span[@class="price"]',
        imageSelector: '//div[@class="gallery"]//img/@src',
        skuSelector: '//span[@class="sku-value"]',
        specsSelector: '//table[@class="specs"]//tr',
        selectorType: 'xpath'
      },
      rateLimit: {
        requestsPerMinute: 15,
        delayBetweenRequests: 4000,
        respectRobotsTxt: true,
        maxConcurrency: 2
      }
    },
    {
      id: 'BRD-004',
      name: 'Moen',
      slug: 'moen',
      baseUrl: 'https://www.moen.com',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&auto=format',
      isActive: true,
      productsCount: 678,
      lastJobStatus: 'completed',
      lastJobDate: '2024-01-13T16:45:00Z',
      scrapeRules: {
        titleSelector: '[data-testid="product-title"]',
        descriptionSelector: '.product-info__description',
        priceSelector: '.price__regular',
        imageSelector: '.product-media img',
        skuSelector: '.product-sku__value',
        specsSelector: '.product-specs__row',
        selectorType: 'css'
      },
      rateLimit: {
        requestsPerMinute: 25,
        delayBetweenRequests: 2500,
        respectRobotsTxt: true,
        maxConcurrency: 4
      }
    },
    {
      id: 'BRD-005',
      name: 'American Standard',
      slug: 'american-standard',
      baseUrl: 'https://www.americanstandard-us.com',
      logo: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=100&h=100&fit=crop&auto=format',
      isActive: true,
      productsCount: 521,
      lastJobStatus: 'completed',
      lastJobDate: '2024-01-12T11:20:00Z',
      scrapeRules: {
        titleSelector: 'h1.pdp-name',
        descriptionSelector: '.pdp-description__content',
        priceSelector: '.pdp-price__value',
        imageSelector: '.pdp-gallery__image',
        skuSelector: '.pdp-sku',
        specsSelector: '.pdp-specs__item',
        selectorType: 'css'
      },
      rateLimit: {
        requestsPerMinute: 30,
        delayBetweenRequests: 2000,
        respectRobotsTxt: true,
        maxConcurrency: 3
      }
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint - fetch brands
    setBrands(mockBrands);
  }, []);

  const getStatusConfig = (status) => {
    const configs = {
      completed: { color: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30', icon: 'CheckCircle' },
      running: { color: 'bg-[#22D3EE]/20 text-[#22D3EE] border-[#22D3EE]/30', icon: 'Loader2', animate: true },
      failed: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: 'XCircle' },
      pending: { color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', icon: 'Clock' }
    };
    return configs[status] || configs.pending;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const handleToggleActive = (brandId) => {
    setBrands(prev => prev.map(brand =>
      brand.id === brandId ? { ...brand, isActive: !brand.isActive } : brand
    ));
    // TODO: connect API endpoint - toggle brand active status
  };

  const handleEditBrand = (brand) => {
    setSelectedBrand(brand);
    setBrandForm({
      name: brand.name,
      slug: brand.slug,
      baseUrl: brand.baseUrl,
      logo: brand.logo,
      isActive: brand.isActive,
      scrapeRules: { ...brand.scrapeRules },
      rateLimit: { ...brand.rateLimit }
    });
    setShowBrandForm(true);
    setActiveTab('details');
  };

  const handleNewBrand = () => {
    setSelectedBrand(null);
    setBrandForm({
      name: '',
      slug: '',
      baseUrl: '',
      logo: '',
      isActive: true,
      scrapeRules: {
        titleSelector: '',
        descriptionSelector: '',
        priceSelector: '',
        imageSelector: '',
        skuSelector: '',
        specsSelector: '',
        selectorType: 'css'
      },
      rateLimit: {
        requestsPerMinute: 30,
        delayBetweenRequests: 2000,
        respectRobotsTxt: true,
        maxConcurrency: 3
      }
    });
    setShowBrandForm(true);
    setActiveTab('details');
  };

  const handleSaveBrand = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    // TODO: connect API endpoint - save brand
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (selectedBrand) {
      setBrands(prev => prev.map(brand =>
        brand.id === selectedBrand.id
          ? { ...brand, ...brandForm }
          : brand
      ));
    } else {
      const newBrand = {
        id: `BRD-${String(brands.length + 1).padStart(3, '0')}`,
        ...brandForm,
        productsCount: 0,
        lastJobStatus: null,
        lastJobDate: null
      };
      setBrands(prev => [...prev, newBrand]);
    }

    setIsSaving(false);
    setShowBrandForm(false);
  };

  const handleTestSelector = async () => {
    if (!testUrl) return;
    setIsTesting(true);
    setTestResult(null);

    // TODO: connect API endpoint - test selector
    await new Promise(resolve => setTimeout(resolve, 2000));

    setTestResult({
      success: true,
      data: {
        title: 'Kohler Composed Single-Handle Kitchen Faucet',
        description: 'Premium faucet with pull-down spray and DockNetik magnetic docking...',
        price: '$589.99',
        image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=400&h=400&fit=crop&auto=format',
        sku: 'K-73050-4-CP',
        specs: ['Height: 15.75"', 'Spout Reach: 9.125"', 'Flow Rate: 1.5 GPM']
      }
    });
    setIsTesting(false);
  };

  const handleDeleteBrand = (brandId) => {
    setBrands(prev => prev.filter(brand => brand.id !== brandId));
    // TODO: connect API endpoint - delete brand
  };

  const generateSlug = (name) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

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
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Brands</h1>
              <p className="text-white/60">Manage partnered brands and scraping configurations</p>
            </div>
            <button
              onClick={handleNewBrand}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium shadow-lg shadow-[#5E6AD2]/30 hover:shadow-[#5E6AD2]/50 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Icon name="Plus" className="w-5 h-5" />
              <span>Add Brand</span>
            </button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Brands', value: brands.length, icon: 'Building2', color: 'from-[#5E6AD2] to-[#7C3AED]' },
              { label: 'Active', value: brands.filter(b => b.isActive).length, icon: 'CheckCircle', color: 'from-[#10B981] to-[#22D3EE]' },
              { label: 'Total Products', value: brands.reduce((sum, b) => sum + b.productsCount, 0).toLocaleString(), icon: 'Package', color: 'from-[#22D3EE] to-[#5E6AD2]' },
              { label: 'Running Jobs', value: brands.filter(b => b.lastJobStatus === 'running').length, icon: 'Loader2', color: 'from-amber-500 to-orange-500' }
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

          {/* Brand List */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-white/10">
              <h2 className="font-semibold flex items-center gap-2">
                <Icon name="Building2" className="w-5 h-5 text-[#5E6AD2]" />
                Brand Partners ({brands.length})
              </h2>
            </div>
            <div className="divide-y divide-white/5">
              {brands.map((brand) => {
                const statusConfig = brand.lastJobStatus ? getStatusConfig(brand.lastJobStatus) : null;
                return (
                  <div
                    key={brand.id}
                    className="p-4 md:p-6 hover:bg-white/5 transition-colors duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-white/10 flex-shrink-0">
                          <img
                            src={brand.logo}
                            alt={brand.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=' + brand.name.charAt(0);
                            }}
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-semibold text-lg">{brand.name}</h3>
                            <span className={`w-2 h-2 rounded-full ${brand.isActive ? 'bg-[#10B981]' : 'bg-white/30'}`} />
                          </div>
                          <div className="flex items-center gap-3 text-sm text-white/50">
                            <span className="flex items-center gap-1">
                              <Icon name="Globe" className="w-3.5 h-3.5" />
                              {brand.baseUrl}
                            </span>
                            <span className="flex items-center gap-1">
                              <Icon name="Package" className="w-3.5 h-3.5" />
                              {brand.productsCount.toLocaleString()} products
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {statusConfig && (
                          <div className="text-right">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${statusConfig.color}`}>
                              <Icon name={statusConfig.icon} className={`w-3.5 h-3.5 ${statusConfig.animate ? 'animate-spin' : ''}`} />
                              {brand.lastJobStatus}
                            </span>
                            <div className="text-xs text-white/40 mt-1">
                              {formatDate(brand.lastJobDate)}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleActive(brand.id)}
                            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${brand.isActive ? 'bg-[#10B981]' : 'bg-white/20'}`}
                          >
                            <span
                              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${brand.isActive ? 'left-7' : 'left-1'}`}
                            />
                          </button>
                          <button
                            onClick={() => handleEditBrand(brand)}
                            className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
                            title="Edit"
                          >
                            <Icon name="Pencil" className="w-4 h-4 text-white/60" />
                          </button>
                          <button
                            onClick={() => handleDeleteBrand(brand.id)}
                            className="p-2 rounded-lg hover:bg-red-500/20 transition-colors duration-300"
                            title="Delete"
                          >
                            <Icon name="Trash2" className="w-4 h-4 text-red-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {brands.length === 0 && (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                    <Icon name="Building2" className="w-8 h-8 text-white/40" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">No brands configured</h3>
                  <p className="text-white/60 mb-4">Add your first brand partner to get started</p>
                  <button
                    onClick={handleNewBrand}
                    className="px-4 py-2 rounded-xl bg-[#5E6AD2]/20 text-[#5E6AD2] hover:bg-[#5E6AD2]/30 transition-colors duration-300"
                  >
                    Add Brand
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Brand Form Modal */}
      {showBrandForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowBrandForm(false)} />
          <div className="relative backdrop-blur-xl bg-[#0a0a0b] border border-white/10 rounded-2xl w-full max-w-3xl my-8">
            <div className="sticky top-0 bg-[#0a0a0b]/95 backdrop-blur-xl border-b border-white/10 p-4 rounded-t-2xl flex items-center justify-between z-10">
              <h3 className="text-xl font-semibold">
                {selectedBrand ? 'Edit Brand' : 'Add New Brand'}
              </h3>
              <button
                onClick={() => setShowBrandForm(false)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Icon name="X" className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-white/10">
              <div className="flex">
                {[
                  { id: 'details', label: 'Brand Details', icon: 'Building2' },
                  { id: 'scrape', label: 'Scrape Rules', icon: 'Code' },
                  { id: 'rate', label: 'Rate Limits', icon: 'Gauge' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'text-white border-b-2 border-[#5E6AD2] bg-white/5'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon name={tab.icon} className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSaveBrand}>
              <div className="p-6">
                {/* Brand Details Tab */}
                {activeTab === 'details' && (
                  <div className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Brand Name *</label>
                        <input
                          type="text"
                          value={brandForm.name}
                          onChange={(e) => setBrandForm(prev => ({
                            ...prev,
                            name: e.target.value,
                            slug: prev.slug || generateSlug(e.target.value)
                          }))}
                          placeholder="e.g., Kohler"
                          required
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Slug *</label>
                        <input
                          type="text"
                          value={brandForm.slug}
                          onChange={(e) => setBrandForm(prev => ({ ...prev, slug: e.target.value }))}
                          placeholder="e.g., kohler"
                          required
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Base URL *</label>
                      <input
                        type="url"
                        value={brandForm.baseUrl}
                        onChange={(e) => setBrandForm(prev => ({ ...prev, baseUrl: e.target.value }))}
                        placeholder="https://www.example.com"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Logo URL</label>
                      <input
                        type="url"
                        value={brandForm.logo}
                        onChange={(e) => setBrandForm(prev => ({ ...prev, logo: e.target.value }))}
                        placeholder="https://example.com/logo.png"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                      <div>
                        <div className="font-medium">Active Status</div>
                        <div className="text-sm text-white/60">Enable scraping for this brand</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setBrandForm(prev => ({ ...prev, isActive: !prev.isActive }))}
                        className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${brandForm.isActive ? 'bg-[#10B981]' : 'bg-white/20'}`}
                      >
                        <span
                          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${brandForm.isActive ? 'left-7' : 'left-1'}`}
                        />
                      </button>
                    </div>
                  </div>
                )}

                {/* Scrape Rules Tab */}
                {activeTab === 'scrape' && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-[#5E6AD2]/10 border border-[#5E6AD2]/30">
                      <Icon name="Info" className="w-5 h-5 text-[#5E6AD2]" />
                      <p className="text-sm text-white/80">Configure CSS selectors or XPath expressions to extract product data</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Selector Type</label>
                      <div className="flex gap-3">
                        {['css', 'xpath'].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setBrandForm(prev => ({
                              ...prev,
                              scrapeRules: { ...prev.scrapeRules, selectorType: type }
                            }))}
                            className={`flex-1 px-4 py-3 rounded-xl border transition-all duration-300 ${brandForm.scrapeRules.selectorType === type ? 'bg-[#5E6AD2]/20 border-[#5E6AD2]/50 text-white' : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}
                          >
                            {type.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        { key: 'titleSelector', label: 'Title Selector', placeholder: brandForm.scrapeRules.selectorType === 'css' ? 'h1.product-title' : '//h1[@class="product-title"]' },
                        { key: 'priceSelector', label: 'Price Selector', placeholder: brandForm.scrapeRules.selectorType === 'css' ? '.price-value' : '//span[@class="price"]' },
                        { key: 'imageSelector', label: 'Image Selector', placeholder: brandForm.scrapeRules.selectorType === 'css' ? '.gallery img' : '//div[@class="gallery"]//img/@src' },
                        { key: 'skuSelector', label: 'SKU Selector', placeholder: brandForm.scrapeRules.selectorType === 'css' ? '.product-sku' : '//span[@class="sku"]' }
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-sm font-medium text-white/80 mb-2">{field.label}</label>
                          <input
                            type="text"
                            value={brandForm.scrapeRules[field.key]}
                            onChange={(e) => setBrandForm(prev => ({
                              ...prev,
                              scrapeRules: { ...prev.scrapeRules, [field.key]: e.target.value }
                            }))}
                            placeholder={field.placeholder}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 font-mono text-sm"
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Description Selector</label>
                      <input
                        type="text"
                        value={brandForm.scrapeRules.descriptionSelector}
                        onChange={(e) => setBrandForm(prev => ({
                          ...prev,
                          scrapeRules: { ...prev.scrapeRules, descriptionSelector: e.target.value }
                        }))}
                        placeholder={brandForm.scrapeRules.selectorType === 'css' ? '.product-description' : '//div[@id="description"]'}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 font-mono text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Specifications Selector</label>
                      <input
                        type="text"
                        value={brandForm.scrapeRules.specsSelector}
                        onChange={(e) => setBrandForm(prev => ({
                          ...prev,
                          scrapeRules: { ...prev.scrapeRules, specsSelector: e.target.value }
                        }))}
                        placeholder={brandForm.scrapeRules.selectorType === 'css' ? '.specs-table tr' : '//table[@class="specs"]//tr'}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 font-mono text-sm"
                      />
                    </div>

                    {/* Test Area */}
                    <div className="border-t border-white/10 pt-5">
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Icon name="FlaskConical" className="w-4 h-4 text-[#22D3EE]" />
                        Test Selectors
                      </h4>
                      <div className="flex gap-3">
                        <input
                          type="url"
                          value={testUrl}
                          onChange={(e) => setTestUrl(e.target.value)}
                          placeholder="Enter a product URL to test..."
                          className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                        <button
                          type="button"
                          onClick={handleTestSelector}
                          disabled={!testUrl || isTesting}
                          className="px-5 py-3 rounded-xl bg-[#22D3EE]/20 border border-[#22D3EE]/30 text-[#22D3EE] hover:bg-[#22D3EE]/30 transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
                        >
                          {isTesting ? (
                            <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                          ) : (
                            <Icon name="Play" className="w-4 h-4" />
                          )}
                          Test
                        </button>
                      </div>

                      {testResult && (
                        <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10">
                          <h5 className="font-medium mb-3 text-[#10B981] flex items-center gap-2">
                            <Icon name="CheckCircle" className="w-4 h-4" />
                            Test Results
                          </h5>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Title</div>
                              <div className="text-sm">{testResult.data.title}</div>
                            </div>
                            <div>
                              <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Price</div>
                              <div className="text-sm">{testResult.data.price}</div>
                            </div>
                            <div>
                              <div className="text-xs text-white/40 uppercase tracking-wider mb-1">SKU</div>
                              <div className="text-sm">{testResult.data.sku}</div>
                            </div>
                            <div>
                              <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Image</div>
                              <img
                                src={testResult.data.image}
                                alt="Preview"
                                className="w-16 h-16 rounded-lg object-cover"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=Img';
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Rate Limits Tab */}
                {activeTab === 'rate' && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                      <Icon name="AlertTriangle" className="w-5 h-5 text-amber-400" />
                      <p className="text-sm text-white/80">Configure rate limits to avoid being blocked by the source website</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Requests Per Minute</label>
                        <input
                          type="number"
                          min="1"
                          max="60"
                          value={brandForm.rateLimit.requestsPerMinute}
                          onChange={(e) => setBrandForm(prev => ({
                            ...prev,
                            rateLimit: { ...prev.rateLimit, requestsPerMinute: parseInt(e.target.value) || 30 }
                          }))}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Delay Between Requests (ms)</label>
                        <input
                          type="number"
                          min="500"
                          max="10000"
                          step="500"
                          value={brandForm.rateLimit.delayBetweenRequests}
                          onChange={(e) => setBrandForm(prev => ({
                            ...prev,
                            rateLimit: { ...prev.rateLimit, delayBetweenRequests: parseInt(e.target.value) || 2000 }
                          }))}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Max Concurrency</label>
                        <select
                          value={brandForm.rateLimit.maxConcurrency}
                          onChange={(e) => setBrandForm(prev => ({
                            ...prev,
                            rateLimit: { ...prev.rateLimit, maxConcurrency: parseInt(e.target.value) }
                          }))}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10].map(n => (
                            <option key={n} value={n} className="bg-[#0a0a0b]">{n} concurrent request{n > 1 ? 's' : ''}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          <Icon name="Bot" className="w-4 h-4 text-white/60" />
                          Respect robots.txt
                        </div>
                        <div className="text-sm text-white/60">Follow website crawling rules</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setBrandForm(prev => ({
                          ...prev,
                          rateLimit: { ...prev.rateLimit, respectRobotsTxt: !prev.rateLimit.respectRobotsTxt }
                        }))}
                        className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${brandForm.rateLimit.respectRobotsTxt ? 'bg-[#10B981]' : 'bg-white/20'}`}
                      >
                        <span
                          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${brandForm.rateLimit.respectRobotsTxt ? 'left-7' : 'left-1'}`}
                        />
                      </button>
                    </div>

                    {/* Rate Limit Preview */}
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <h4 className="font-medium mb-3">Estimated Throughput</h4>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-[#5E6AD2]">
                            {Math.min(brandForm.rateLimit.requestsPerMinute, Math.floor(60000 / brandForm.rateLimit.delayBetweenRequests) * brandForm.rateLimit.maxConcurrency)}
                          </div>
                          <div className="text-xs text-white/50">requests/min</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#22D3EE]">
                            {Math.min(brandForm.rateLimit.requestsPerMinute * 60, Math.floor(3600000 / brandForm.rateLimit.delayBetweenRequests) * brandForm.rateLimit.maxConcurrency)}
                          </div>
                          <div className="text-xs text-white/50">requests/hour</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#10B981]">
                            {(brandForm.rateLimit.delayBetweenRequests / 1000).toFixed(1)}s
                          </div>
                          <div className="text-xs text-white/50">avg delay</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Form Actions */}
              <div className="sticky bottom-0 bg-[#0a0a0b]/95 backdrop-blur-xl border-t border-white/10 p-4 rounded-b-2xl flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowBrandForm(false)}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving || !brandForm.name || !brandForm.baseUrl}
                  className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Icon name="Save" className="w-5 h-5" />
                      {selectedBrand ? 'Update Brand' : 'Create Brand'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Brands;