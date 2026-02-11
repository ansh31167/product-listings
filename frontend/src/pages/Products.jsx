import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [filters, setFilters] = useState({
    brand: '',
    category: '',
    status: '',
    priceMin: '',
    priceMax: '',
    dateFrom: '',
    dateTo: '',
    search: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: 'updated', direction: 'desc' });
  const [bulkActionLoading, setBulkActionLoading] = useState(null);
  const itemsPerPage = 10;

  const mockProducts = [
    {
      id: 'PRD-001',
      image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=100&h=100&fit=crop&auto=format',
      title: 'Kohler Composed Single-Handle Kitchen Faucet with Pull-Down Spray',
      originalTitle: 'K-73050-4-CP Composed Faucet',
      brand: 'Kohler',
      category: 'Kitchen Faucets',
      sku: 'K-73050-4-CP',
      status: 'approved',
      price: 589.99,
      updated: '2024-01-15T10:30:00Z'
    },
    {
      id: 'PRD-002',
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=100&h=100&fit=crop&auto=format',
      title: 'Parryware Verve Wall Mounted Wash Basin - Premium White Finish',
      originalTitle: 'C0465 Verve Basin',
      brand: 'Parryware',
      category: 'Basins',
      sku: 'C0465-WT',
      status: 'review',
      price: 245.00,
      updated: '2024-01-14T15:45:00Z'
    },
    {
      id: 'PRD-003',
      image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=100&h=100&fit=crop&auto=format',
      title: 'Kohler Purist 2.5 GPM Single Function Showerhead with Katalyst Technology',
      originalTitle: 'K-939 Purist Showerhead',
      brand: 'Kohler',
      category: 'Showerheads',
      sku: 'K-939-CP',
      status: 'published',
      price: 329.00,
      updated: '2024-01-13T09:20:00Z'
    },
    {
      id: 'PRD-004',
      image: 'https://images.unsplash.com/photo-1564540586988-aa4e53c3d799?w=100&h=100&fit=crop&auto=format',
      title: 'Parryware Cascade One-Piece Elongated Toilet with Soft Close Seat',
      originalTitle: 'C8851 Cascade Toilet',
      brand: 'Parryware',
      category: 'Toilets',
      sku: 'C8851-WT',
      status: 'draft',
      price: 425.00,
      updated: '2024-01-12T14:10:00Z'
    },
    {
      id: 'PRD-005',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format',
      title: 'Kohler Veil Intelligent Toilet with Bidet Functionality and Heated Seat',
      originalTitle: 'K-5401 Veil Intelligent Toilet',
      brand: 'Kohler',
      category: 'Smart Toilets',
      sku: 'K-5401-0',
      status: 'approved',
      price: 4299.00,
      updated: '2024-01-11T11:55:00Z'
    },
    {
      id: 'PRD-006',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=100&h=100&fit=crop&auto=format',
      title: 'Parryware Desire Wall Mixer with Provision for Overhead Shower',
      originalTitle: 'T3317A1 Desire Mixer',
      brand: 'Parryware',
      category: 'Mixers',
      sku: 'T3317A1',
      status: 'failed',
      price: 189.00,
      updated: '2024-01-10T16:30:00Z'
    },
    {
      id: 'PRD-007',
      image: 'https://images.unsplash.com/photo-1603825491103-bd638b1873b8?w=100&h=100&fit=crop&auto=format',
      title: 'Kohler Artifacts Single-Handle Bridge Kitchen Faucet with Swing Spout',
      originalTitle: 'K-76519 Artifacts Bridge Faucet',
      brand: 'Kohler',
      category: 'Kitchen Faucets',
      sku: 'K-76519-4',
      status: 'review',
      price: 1145.00,
      updated: '2024-01-09T08:45:00Z'
    },
    {
      id: 'PRD-008',
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=100&h=100&fit=crop&auto=format',
      title: 'Parryware Primo Counter Top Basin with Sleek Modern Design',
      originalTitle: 'C0481 Primo Basin',
      brand: 'Parryware',
      category: 'Basins',
      sku: 'C0481-WT',
      status: 'published',
      price: 312.00,
      updated: '2024-01-08T13:20:00Z'
    },
    {
      id: 'PRD-009',
      image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=100&h=100&fit=crop&auto=format',
      title: 'Kohler Moxie Bluetooth Showerhead Speaker with Wireless Audio',
      originalTitle: 'K-28238 Moxie Showerhead',
      brand: 'Kohler',
      category: 'Showerheads',
      sku: 'K-28238-NKE',
      status: 'draft',
      price: 199.00,
      updated: '2024-01-07T10:15:00Z'
    },
    {
      id: 'PRD-010',
      image: 'https://images.unsplash.com/photo-1564540586988-aa4e53c3d799?w=100&h=100&fit=crop&auto=format',
      title: 'Parryware Ebony Two-Piece Close Coupled Toilet with Dual Flush',
      originalTitle: 'C0268 Ebony Toilet',
      brand: 'Parryware',
      category: 'Toilets',
      sku: 'C0268-WT',
      status: 'approved',
      price: 378.00,
      updated: '2024-01-06T17:40:00Z'
    },
    {
      id: 'PRD-011',
      image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=100&h=100&fit=crop&auto=format',
      title: 'Kohler Sensate Touchless Kitchen Faucet with Response Technology',
      originalTitle: 'K-72218 Sensate Faucet',
      brand: 'Kohler',
      category: 'Kitchen Faucets',
      sku: 'K-72218-VS',
      status: 'published',
      price: 679.00,
      updated: '2024-01-05T12:30:00Z'
    },
    {
      id: 'PRD-012',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=100&h=100&fit=crop&auto=format',
      title: 'Parryware Coral Pro Single Lever Basin Mixer with Pop-Up Waste',
      originalTitle: 'T9611A1 Coral Pro Mixer',
      brand: 'Parryware',
      category: 'Mixers',
      sku: 'T9611A1',
      status: 'review',
      price: 156.00,
      updated: '2024-01-04T09:55:00Z'
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint - fetch products
    setProducts(mockProducts);
  }, []);

  const brands = [...new Set(mockProducts.map(p => p.brand))];
  const categories = [...new Set(mockProducts.map(p => p.category))];
  const statuses = ['draft', 'review', 'approved', 'published', 'failed'];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(searchLower) ||
        p.sku.toLowerCase().includes(searchLower) ||
        p.brand.toLowerCase().includes(searchLower)
      );
    }

    if (filters.brand) {
      result = result.filter(p => p.brand === filters.brand);
    }

    if (filters.category) {
      result = result.filter(p => p.category === filters.category);
    }

    if (filters.status) {
      result = result.filter(p => p.status === filters.status);
    }

    if (filters.priceMin) {
      result = result.filter(p => p.price >= parseFloat(filters.priceMin));
    }

    if (filters.priceMax) {
      result = result.filter(p => p.price <= parseFloat(filters.priceMax));
    }

    if (filters.dateFrom) {
      result = result.filter(p => new Date(p.updated) >= new Date(filters.dateFrom));
    }

    if (filters.dateTo) {
      result = result.filter(p => new Date(p.updated) <= new Date(filters.dateTo));
    }

    if (sortConfig.key) {
      result.sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];
        
        if (sortConfig.key === 'updated') {
          aVal = new Date(aVal);
          bVal = new Date(bVal);
        }
        
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [products, filters, sortConfig]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectAll = () => {
    if (selectedProducts.length === paginatedProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(paginatedProducts.map(p => p.id));
    }
  };

  const handleSelectProduct = (productId) => {
    setSelectedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleBulkAction = async (action) => {
    if (selectedProducts.length === 0) return;
    
    setBulkActionLoading(action);
    
    // TODO: connect API endpoint - bulk action
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (action === 'approve') {
      setProducts(prev =>
        prev.map(p =>
          selectedProducts.includes(p.id) ? { ...p, status: 'approved' } : p
        )
      );
    } else if (action === 'publish') {
      setProducts(prev =>
        prev.map(p =>
          selectedProducts.includes(p.id) && p.status === 'approved'
            ? { ...p, status: 'published' }
            : p
        )
      );
    } else if (action === 'rewrite') {
      setProducts(prev =>
        prev.map(p =>
          selectedProducts.includes(p.id) ? { ...p, status: 'review' } : p
        )
      );
    }
    
    setSelectedProducts([]);
    setBulkActionLoading(null);
  };

  const handleStatusChange = (productId, newStatus) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === productId ? { ...p, status: newStatus } : p
      )
    );
    // TODO: connect API endpoint - update status
  };

  const clearFilters = () => {
    setFilters({
      brand: '',
      category: '',
      status: '',
      priceMin: '',
      priceMax: '',
      dateFrom: '',
      dateTo: '',
      search: ''
    });
    setCurrentPage(1);
  };

  const getStatusConfig = (status) => {
    const configs = {
      draft: { color: 'bg-slate-500/20 text-slate-300 border-slate-500/30', icon: 'FileText' },
      review: { color: 'bg-[#5E6AD2]/20 text-[#5E6AD2] border-[#5E6AD2]/30', icon: 'Eye' },
      approved: { color: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30', icon: 'CheckCircle' },
      published: { color: 'bg-[#22D3EE]/20 text-[#22D3EE] border-[#22D3EE]/30', icon: 'Globe' },
      failed: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: 'XCircle' }
    };
    return configs[status] || configs.draft;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
  };

  const activeFiltersCount = Object.values(filters).filter(v => v !== '').length;

  return (
    <div className="min-h-screen bg-[#050506] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#5E6AD2]/15 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#22D3EE]/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <Header />

      <main className="relative z-10 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                  Products <span className="text-white/40">({filteredProducts.length})</span>
                </h1>
                <p className="text-white/60">Browse, filter, and manage your product catalog</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-300 ${
                    showFilters || activeFiltersCount > 0
                      ? 'bg-[#5E6AD2]/20 border-[#5E6AD2]/50 text-[#5E6AD2]'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <Icon name="Filter" className="w-4 h-4" />
                  <span>Filters</span>
                  {activeFiltersCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-[#5E6AD2] text-white text-xs flex items-center justify-center">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
                <Link
                  to="/products/new"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium shadow-lg shadow-[#5E6AD2]/30 hover:shadow-[#5E6AD2]/50 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <Icon name="Plus" className="w-4 h-4" />
                  <span>Add Product</span>
                </Link>
              </div>
            </div>

            <div className="relative mb-6">
              <Icon name="Search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Search products by name, SKU, or brand..."
                value={filters.search}
                onChange={(e) => {
                  setFilters(prev => ({ ...prev, search: e.target.value }));
                  setCurrentPage(1);
                }}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 focus:bg-white/10 transition-all duration-300"
              />
            </div>

            {showFilters && (
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Filter Products</h3>
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-[#5E6AD2] hover:text-[#22D3EE] transition-colors duration-300"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Brand</label>
                    <select
                      value={filters.brand}
                      onChange={(e) => {
                        setFilters(prev => ({ ...prev, brand: e.target.value }));
                        setCurrentPage(1);
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#0a0a0b]">All Brands</option>
                      {brands.map(brand => (
                        <option key={brand} value={brand} className="bg-[#0a0a0b]">{brand}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Category</label>
                    <select
                      value={filters.category}
                      onChange={(e) => {
                        setFilters(prev => ({ ...prev, category: e.target.value }));
                        setCurrentPage(1);
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#0a0a0b]">All Categories</option>
                      {categories.map(category => (
                        <option key={category} value={category} className="bg-[#0a0a0b]">{category}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Status</label>
                    <select
                      value={filters.status}
                      onChange={(e) => {
                        setFilters(prev => ({ ...prev, status: e.target.value }));
                        setCurrentPage(1);
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#0a0a0b]">All Statuses</option>
                      {statuses.map(status => (
                        <option key={status} value={status} className="bg-[#0a0a0b] capitalize">{status}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Price Range</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.priceMin}
                        onChange={(e) => {
                          setFilters(prev => ({ ...prev, priceMin: e.target.value }));
                          setCurrentPage(1);
                        }}
                        className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                      />
                      <span className="text-white/40">-</span>
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.priceMax}
                        onChange={(e) => {
                          setFilters(prev => ({ ...prev, priceMax: e.target.value }));
                          setCurrentPage(1);
                        }}
                        className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Date From</label>
                    <input
                      type="date"
                      value={filters.dateFrom}
                      onChange={(e) => {
                        setFilters(prev => ({ ...prev, dateFrom: e.target.value }));
                        setCurrentPage(1);
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Date To</label>
                    <input
                      type="date"
                      value={filters.dateTo}
                      onChange={(e) => {
                        setFilters(prev => ({ ...prev, dateTo: e.target.value }));
                        setCurrentPage(1);
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedProducts.length > 0 && (
              <div className="backdrop-blur-xl bg-[#5E6AD2]/10 border border-[#5E6AD2]/30 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#5E6AD2]/20 flex items-center justify-center">
                    <Icon name="CheckSquare" className="w-5 h-5 text-[#5E6AD2]" />
                  </div>
                  <span className="font-medium">{selectedProducts.length} product{selectedProducts.length > 1 ? 's' : ''} selected</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => handleBulkAction('rewrite')}
                    disabled={bulkActionLoading !== null}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 disabled:opacity-50"
                  >
                    {bulkActionLoading === 'rewrite' ? (
                      <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                    ) : (
                      <Icon name="Sparkles" className="w-4 h-4" />
                    )}
                    <span>Bulk Rewrite</span>
                  </button>
                  <button
                    onClick={() => handleBulkAction('approve')}
                    disabled={bulkActionLoading !== null}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] hover:bg-[#10B981]/30 transition-all duration-300 disabled:opacity-50"
                  >
                    {bulkActionLoading === 'approve' ? (
                      <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                    ) : (
                      <Icon name="CheckCircle" className="w-4 h-4" />
                    )}
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => handleBulkAction('publish')}
                    disabled={bulkActionLoading !== null}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#22D3EE]/20 border border-[#22D3EE]/30 text-[#22D3EE] hover:bg-[#22D3EE]/30 transition-all duration-300 disabled:opacity-50"
                  >
                    {bulkActionLoading === 'publish' ? (
                      <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                    ) : (
                      <Icon name="Upload" className="w-4 h-4" />
                    )}
                    <span>Publish to Shopify</span>
                  </button>
                  <button
                    onClick={() => setSelectedProducts([])}
                    className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                  >
                    <Icon name="X" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-4 text-left">
                      <input
                        type="checkbox"
                        checked={paginatedProducts.length > 0 && selectedProducts.length === paginatedProducts.length}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-white/30 bg-white/5 text-[#5E6AD2] focus:ring-[#5E6AD2]/50"
                      />
                    </th>
                    <th className="p-4 text-left text-sm font-medium text-white/60">Product</th>
                    <th
                      className="p-4 text-left text-sm font-medium text-white/60 cursor-pointer hover:text-white transition-colors duration-300"
                      onClick={() => handleSort('brand')}
                    >
                      <div className="flex items-center gap-2">
                        Brand
                        {sortConfig.key === 'brand' && (
                          <Icon name={sortConfig.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                    <th className="p-4 text-left text-sm font-medium text-white/60">SKU</th>
                    <th className="p-4 text-left text-sm font-medium text-white/60">Status</th>
                    <th
                      className="p-4 text-left text-sm font-medium text-white/60 cursor-pointer hover:text-white transition-colors duration-300"
                      onClick={() => handleSort('price')}
                    >
                      <div className="flex items-center gap-2">
                        Price
                        {sortConfig.key === 'price' && (
                          <Icon name={sortConfig.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                    <th
                      className="p-4 text-left text-sm font-medium text-white/60 cursor-pointer hover:text-white transition-colors duration-300"
                      onClick={() => handleSort('updated')}
                    >
                      <div className="flex items-center gap-2">
                        Updated
                        {sortConfig.key === 'updated' && (
                          <Icon name={sortConfig.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                    <th className="p-4 text-right text-sm font-medium text-white/60">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {paginatedProducts.map((product) => {
                    const statusConfig = getStatusConfig(product.status);
                    return (
                      <tr
                        key={product.id}
                        className={`hover:bg-white/5 transition-colors duration-300 ${selectedProducts.includes(product.id) ? 'bg-[#5E6AD2]/10' : ''}`}
                      >
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product.id)}
                            onChange={() => handleSelectProduct(product.id)}
                            className="w-4 h-4 rounded border-white/30 bg-white/5 text-[#5E6AD2] focus:ring-[#5E6AD2]/50"
                          />
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/10 flex-shrink-0">
                              <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=Product';
                                }}
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium truncate max-w-xs" title={product.title}>
                                {product.title}
                              </div>
                              <div className="text-xs text-white/40 truncate max-w-xs">
                                {product.category}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-sm">{product.brand}</span>
                        </td>
                        <td className="p-4">
                          <code className="text-sm text-white/60 bg-white/5 px-2 py-1 rounded">{product.sku}</code>
                        </td>
                        <td className="p-4">
                          <select
                            value={product.status}
                            onChange={(e) => handleStatusChange(product.id, e.target.value)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${statusConfig.color} bg-transparent cursor-pointer focus:outline-none transition-all duration-300`}
                          >
                            {statuses.map(status => (
                              <option key={status} value={status} className="bg-[#0a0a0b] capitalize">
                                {status}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">{formatPrice(product.price)}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-white/60">{formatDate(product.updated)}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
                              title="Edit"
                            >
                              <Icon name="Pencil" className="w-4 h-4 text-white/60" />
                            </button>
                            <button
                              className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
                              title="View"
                            >
                              <Icon name="Eye" className="w-4 h-4 text-white/60" />
                            </button>
                            <button
                              className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
                              title="More"
                            >
                              <Icon name="MoreVertical" className="w-4 h-4 text-white/60" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredProducts.length === 0 && (
              <div className="p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                  <Icon name="Package" className="w-8 h-8 text-white/40" />
                </div>
                <h3 className="text-lg font-medium mb-2">No products found</h3>
                <p className="text-white/60 mb-4">Try adjusting your filters or search query</p>
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 rounded-xl bg-[#5E6AD2]/20 text-[#5E6AD2] hover:bg-[#5E6AD2]/30 transition-colors duration-300"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <div className="p-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-white/60">
                  Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredProducts.length)} of {filteredProducts.length} products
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
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-10 h-10 rounded-lg font-medium transition-all duration-300 ${
                            currentPage === pageNum
                              ? 'bg-[#5E6AD2] text-white'
                              : 'bg-white/5 border border-white/10 hover:bg-white/10'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>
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

      <Footer />
    </div>
  );
};

export default Products;