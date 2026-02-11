import { useState, useEffect, useMemo } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Mappings = () => {
  const [mappings, setMappings] = useState([]);
  const [shopifyCollections, setShopifyCollections] = useState([]);
  const [showMappingForm, setShowMappingForm] = useState(false);
  const [editingMapping, setEditingMapping] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [collectionSearch, setCollectionSearch] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [filterType, setFilterType] = useState('all');

  const [mappingForm, setMappingForm] = useState({
    sourceType: 'brand',
    sourceName: '',
    shopifyCollectionId: '',
    shopifyCollectionTitle: '',
    isActive: true,
    priority: 1
  });

  const mockShopifyCollections = [
    { id: 'col-001', title: 'Kitchen Faucets', handle: 'kitchen-faucets', productsCount: 234 },
    { id: 'col-002', title: 'Bathroom Faucets', handle: 'bathroom-faucets', productsCount: 189 },
    { id: 'col-003', title: 'Showerheads', handle: 'showerheads', productsCount: 156 },
    { id: 'col-004', title: 'Toilets', handle: 'toilets', productsCount: 98 },
    { id: 'col-005', title: 'Basins & Sinks', handle: 'basins-sinks', productsCount: 145 },
    { id: 'col-006', title: 'Bathtubs', handle: 'bathtubs', productsCount: 67 },
    { id: 'col-007', title: 'Kohler Collection', handle: 'kohler-collection', productsCount: 456 },
    { id: 'col-008', title: 'Parryware Collection', handle: 'parryware-collection', productsCount: 312 },
    { id: 'col-009', title: 'Premium Fixtures', handle: 'premium-fixtures', productsCount: 89 },
    { id: 'col-010', title: 'Smart Bathroom', handle: 'smart-bathroom', productsCount: 45 },
    { id: 'col-011', title: 'Modern Design', handle: 'modern-design', productsCount: 178 },
    { id: 'col-012', title: 'Traditional Style', handle: 'traditional-style', productsCount: 134 }
  ];

  const mockMappings = [
    {
      id: 'map-001',
      sourceType: 'brand',
      sourceName: 'Kohler',
      shopifyCollectionId: 'col-007',
      shopifyCollectionTitle: 'Kohler Collection',
      isActive: true,
      priority: 1,
      productsMatched: 1247,
      lastSynced: '2024-01-15T10:30:00Z'
    },
    {
      id: 'map-002',
      sourceType: 'brand',
      sourceName: 'Parryware',
      shopifyCollectionId: 'col-008',
      shopifyCollectionTitle: 'Parryware Collection',
      isActive: true,
      priority: 1,
      productsMatched: 856,
      lastSynced: '2024-01-15T09:45:00Z'
    },
    {
      id: 'map-003',
      sourceType: 'category',
      sourceName: 'Kitchen Faucets',
      shopifyCollectionId: 'col-001',
      shopifyCollectionTitle: 'Kitchen Faucets',
      isActive: true,
      priority: 2,
      productsMatched: 432,
      lastSynced: '2024-01-15T08:20:00Z'
    },
    {
      id: 'map-004',
      sourceType: 'category',
      sourceName: 'Bathroom Faucets',
      shopifyCollectionId: 'col-002',
      shopifyCollectionTitle: 'Bathroom Faucets',
      isActive: true,
      priority: 2,
      productsMatched: 389,
      lastSynced: '2024-01-14T16:30:00Z'
    },
    {
      id: 'map-005',
      sourceType: 'category',
      sourceName: 'Showerheads',
      shopifyCollectionId: 'col-003',
      shopifyCollectionTitle: 'Showerheads',
      isActive: true,
      priority: 2,
      productsMatched: 267,
      lastSynced: '2024-01-14T14:15:00Z'
    },
    {
      id: 'map-006',
      sourceType: 'category',
      sourceName: 'Toilets',
      shopifyCollectionId: 'col-004',
      shopifyCollectionTitle: 'Toilets',
      isActive: false,
      priority: 2,
      productsMatched: 156,
      lastSynced: '2024-01-13T11:00:00Z'
    },
    {
      id: 'map-007',
      sourceType: 'category',
      sourceName: 'Smart Toilets',
      shopifyCollectionId: 'col-010',
      shopifyCollectionTitle: 'Smart Bathroom',
      isActive: true,
      priority: 3,
      productsMatched: 45,
      lastSynced: '2024-01-12T09:30:00Z'
    },
    {
      id: 'map-008',
      sourceType: 'category',
      sourceName: 'Basins',
      shopifyCollectionId: 'col-005',
      shopifyCollectionTitle: 'Basins & Sinks',
      isActive: true,
      priority: 2,
      productsMatched: 198,
      lastSynced: '2024-01-11T15:45:00Z'
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint - fetch mappings
    setMappings(mockMappings);
    // TODO: connect API endpoint - fetch Shopify collections
    setShopifyCollections(mockShopifyCollections);
  }, []);

  const filteredMappings = useMemo(() => {
    let result = [...mappings];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        m => m.sourceName.toLowerCase().includes(query) ||
             m.shopifyCollectionTitle.toLowerCase().includes(query)
      );
    }

    if (filterType !== 'all') {
      result = result.filter(m => m.sourceType === filterType);
    }

    return result.sort((a, b) => a.priority - b.priority);
  }, [mappings, searchQuery, filterType]);

  const filteredCollections = useMemo(() => {
    if (!collectionSearch) return shopifyCollections;
    const query = collectionSearch.toLowerCase();
    return shopifyCollections.filter(
      c => c.title.toLowerCase().includes(query) ||
           c.handle.toLowerCase().includes(query)
    );
  }, [shopifyCollections, collectionSearch]);

  const syncPreview = useMemo(() => {
    const brandMappings = mappings.filter(m => m.sourceType === 'brand' && m.isActive);
    const categoryMappings = mappings.filter(m => m.sourceType === 'category' && m.isActive);
    const totalProducts = mappings.reduce((sum, m) => sum + (m.isActive ? m.productsMatched : 0), 0);
    const unmappedEstimate = Math.floor(totalProducts * 0.05);

    return {
      brandMappings: brandMappings.length,
      categoryMappings: categoryMappings.length,
      totalProducts,
      unmappedEstimate
    };
  }, [mappings]);

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const handleEditMapping = (mapping) => {
    setEditingMapping(mapping);
    setMappingForm({
      sourceType: mapping.sourceType,
      sourceName: mapping.sourceName,
      shopifyCollectionId: mapping.shopifyCollectionId,
      shopifyCollectionTitle: mapping.shopifyCollectionTitle,
      isActive: mapping.isActive,
      priority: mapping.priority
    });
    setShowMappingForm(true);
  };

  const handleNewMapping = () => {
    setEditingMapping(null);
    setMappingForm({
      sourceType: 'brand',
      sourceName: '',
      shopifyCollectionId: '',
      shopifyCollectionTitle: '',
      isActive: true,
      priority: 1
    });
    setCollectionSearch('');
    setShowMappingForm(true);
  };

  const handleSelectCollection = (collection) => {
    setMappingForm(prev => ({
      ...prev,
      shopifyCollectionId: collection.id,
      shopifyCollectionTitle: collection.title
    }));
    setCollectionSearch('');
  };

  const handleSaveMapping = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    // TODO: connect API endpoint - save mapping
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (editingMapping) {
      setMappings(prev => prev.map(m =>
        m.id === editingMapping.id
          ? { ...m, ...mappingForm, lastSynced: new Date().toISOString() }
          : m
      ));
    } else {
      const newMapping = {
        id: `map-${String(mappings.length + 1).padStart(3, '0')}`,
        ...mappingForm,
        productsMatched: Math.floor(Math.random() * 200) + 50,
        lastSynced: null
      };
      setMappings(prev => [...prev, newMapping]);
    }

    setIsSaving(false);
    setShowMappingForm(false);
  };

  const handleToggleActive = (mappingId) => {
    setMappings(prev => prev.map(m =>
      m.id === mappingId ? { ...m, isActive: !m.isActive } : m
    ));
    // TODO: connect API endpoint - toggle mapping active status
  };

  const handleDeleteMapping = (mappingId) => {
    setMappings(prev => prev.filter(m => m.id !== mappingId));
    // TODO: connect API endpoint - delete mapping
  };

  const handleInlineEdit = (mappingId, field, value) => {
    setMappings(prev => prev.map(m =>
      m.id === mappingId ? { ...m, [field]: value } : m
    ));
    // TODO: connect API endpoint - update mapping field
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
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Collection Mappings</h1>
              <p className="text-white/60">Map brands and categories to Shopify collections</p>
            </div>
            <button
              onClick={handleNewMapping}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium shadow-lg shadow-[#5E6AD2]/30 hover:shadow-[#5E6AD2]/50 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Icon name="Plus" className="w-5 h-5" />
              <span>New Mapping</span>
            </button>
          </div>

          {/* Sync Preview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Brand Mappings', value: syncPreview.brandMappings, icon: 'Building2', color: 'from-[#5E6AD2] to-[#7C3AED]' },
              { label: 'Category Mappings', value: syncPreview.categoryMappings, icon: 'FolderTree', color: 'from-[#22D3EE] to-[#5E6AD2]' },
              { label: 'Total Products', value: syncPreview.totalProducts.toLocaleString(), icon: 'Package', color: 'from-[#10B981] to-[#22D3EE]' },
              { label: 'Unmapped (Est.)', value: syncPreview.unmappedEstimate, icon: 'AlertCircle', color: 'from-amber-500 to-orange-500' }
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
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Icon name="Search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mappings..."
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
              />
            </div>
            <div className="flex gap-2">
              {['all', 'brand', 'category'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-3 rounded-xl border transition-all duration-300 capitalize ${
                    filterType === type
                      ? 'bg-[#5E6AD2]/20 border-[#5E6AD2]/50 text-white'
                      : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  {type === 'all' ? 'All' : type + 's'}
                </button>
              ))}
            </div>
          </div>

          {/* Mapping Table */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-4 text-left text-sm font-medium text-white/60">Source</th>
                    <th className="p-4 text-left text-sm font-medium text-white/60">
                      <div className="flex items-center gap-2">
                        <Icon name="ArrowRight" className="w-4 h-4" />
                        Shopify Collection
                      </div>
                    </th>
                    <th className="p-4 text-left text-sm font-medium text-white/60">Products</th>
                    <th className="p-4 text-left text-sm font-medium text-white/60">Priority</th>
                    <th className="p-4 text-left text-sm font-medium text-white/60">Last Synced</th>
                    <th className="p-4 text-left text-sm font-medium text-white/60">Status</th>
                    <th className="p-4 text-right text-sm font-medium text-white/60">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredMappings.map((mapping) => (
                    <tr key={mapping.id} className="hover:bg-white/5 transition-colors duration-300">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            mapping.sourceType === 'brand'
                              ? 'bg-[#5E6AD2]/20 text-[#5E6AD2]'
                              : 'bg-[#22D3EE]/20 text-[#22D3EE]'
                          }`}>
                            <Icon name={mapping.sourceType === 'brand' ? 'Building2' : 'FolderTree'} className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-medium">{mapping.sourceName}</div>
                            <div className="text-xs text-white/50 capitalize">{mapping.sourceType}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Icon name="ShoppingBag" className="w-4 h-4 text-[#10B981]" />
                          <span>{mapping.shopifyCollectionTitle}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-semibold">{mapping.productsMatched.toLocaleString()}</span>
                      </td>
                      <td className="p-4">
                        <select
                          value={mapping.priority}
                          onChange={(e) => handleInlineEdit(mapping.id, 'priority', parseInt(e.target.value))}
                          className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                        >
                          {[1, 2, 3, 4, 5].map(p => (
                            <option key={p} value={p} className="bg-[#0a0a0b]">{p}</option>
                          ))}
                        </select>
                      </td>
                      <td className="p-4">
                        <span className="text-sm text-white/60">{formatDate(mapping.lastSynced)}</span>
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => handleToggleActive(mapping.id)}
                          className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${mapping.isActive ? 'bg-[#10B981]' : 'bg-white/20'}`}
                        >
                          <span
                            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-300 ${mapping.isActive ? 'left-5' : 'left-0.5'}`}
                          />
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleEditMapping(mapping)}
                            className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
                            title="Edit"
                          >
                            <Icon name="Pencil" className="w-4 h-4 text-white/60" />
                          </button>
                          <button
                            onClick={() => handleDeleteMapping(mapping.id)}
                            className="p-2 rounded-lg hover:bg-red-500/20 transition-colors duration-300"
                            title="Delete"
                          >
                            <Icon name="Trash2" className="w-4 h-4 text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredMappings.length === 0 && (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                    <Icon name="Link2" className="w-8 h-8 text-white/40" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">No mappings found</h3>
                  <p className="text-white/60 mb-4">Create a mapping to link brands or categories to Shopify collections</p>
                  <button
                    onClick={handleNewMapping}
                    className="px-4 py-2 rounded-xl bg-[#5E6AD2]/20 text-[#5E6AD2] hover:bg-[#5E6AD2]/30 transition-colors duration-300"
                  >
                    Create Mapping
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sync Preview Section */}
          <div className="mt-8 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#22D3EE] flex items-center justify-center">
                <Icon name="GitMerge" className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-semibold text-lg">Sync Preview</h2>
                <p className="text-sm text-white/60">Product distribution across collections</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Brand Mappings Preview */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-white/80 flex items-center gap-2">
                  <Icon name="Building2" className="w-4 h-4 text-[#5E6AD2]" />
                  Brand Collections
                </h3>
                {mappings.filter(m => m.sourceType === 'brand' && m.isActive).map((mapping) => {
                  const percentage = Math.round((mapping.productsMatched / syncPreview.totalProducts) * 100);
                  return (
                    <div key={mapping.id} className="bg-white/5 rounded-xl p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{mapping.sourceName}</span>
                        <span className="text-sm text-white/60">{mapping.productsMatched.toLocaleString()} products</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Category Mappings Preview */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-white/80 flex items-center gap-2">
                  <Icon name="FolderTree" className="w-4 h-4 text-[#22D3EE]" />
                  Category Collections
                </h3>
                {mappings.filter(m => m.sourceType === 'category' && m.isActive).slice(0, 5).map((mapping) => {
                  const percentage = Math.round((mapping.productsMatched / syncPreview.totalProducts) * 100);
                  return (
                    <div key={mapping.id} className="bg-white/5 rounded-xl p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{mapping.sourceName}</span>
                        <span className="text-sm text-white/60">{mapping.productsMatched.toLocaleString()} products</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#22D3EE] to-[#10B981] transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
              <div className="text-sm text-white/60">
                <Icon name="Info" className="w-4 h-4 inline mr-2" />
                Products may appear in multiple collections based on priority
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] hover:bg-[#10B981]/30 transition-all duration-300">
                <Icon name="RefreshCw" className="w-4 h-4" />
                Sync All
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mapping Form Modal */}
      {showMappingForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowMappingForm(false)} />
          <div className="relative backdrop-blur-xl bg-[#0a0a0b] border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-[#0a0a0b]/95 backdrop-blur-xl border-b border-white/10 p-4 rounded-t-2xl flex items-center justify-between z-10">
              <h3 className="text-xl font-semibold">
                {editingMapping ? 'Edit Mapping' : 'New Mapping'}
              </h3>
              <button
                onClick={() => setShowMappingForm(false)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Icon name="X" className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMapping} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Source Type</label>
                <div className="flex gap-3">
                  {['brand', 'category'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setMappingForm(prev => ({ ...prev, sourceType: type }))}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-all duration-300 capitalize ${
                        mappingForm.sourceType === type
                          ? 'bg-[#5E6AD2]/20 border-[#5E6AD2]/50 text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                      }`}
                    >
                      <Icon name={type === 'brand' ? 'Building2' : 'FolderTree'} className="w-4 h-4" />
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  {mappingForm.sourceType === 'brand' ? 'Brand Name' : 'Category Name'} *
                </label>
                <input
                  type="text"
                  value={mappingForm.sourceName}
                  onChange={(e) => setMappingForm(prev => ({ ...prev, sourceName: e.target.value }))}
                  placeholder={mappingForm.sourceType === 'brand' ? 'e.g., Kohler' : 'e.g., Kitchen Faucets'}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Shopify Collection *</label>
                {mappingForm.shopifyCollectionId ? (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30">
                    <div className="flex items-center gap-2">
                      <Icon name="CheckCircle" className="w-5 h-5 text-[#10B981]" />
                      <span>{mappingForm.shopifyCollectionTitle}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMappingForm(prev => ({ ...prev, shopifyCollectionId: '', shopifyCollectionTitle: '' }))}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="relative">
                      <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                      <input
                        type="text"
                        value={collectionSearch}
                        onChange={(e) => setCollectionSearch(e.target.value)}
                        placeholder="Search collections..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                      />
                    </div>
                    <div className="max-h-48 overflow-y-auto rounded-xl border border-white/10 divide-y divide-white/5">
                      {filteredCollections.map((collection) => (
                        <button
                          key={collection.id}
                          type="button"
                          onClick={() => handleSelectCollection(collection)}
                          className="w-full flex items-center justify-between p-3 hover:bg-white/5 transition-colors duration-300 text-left"
                        >
                          <div>
                            <div className="font-medium">{collection.title}</div>
                            <div className="text-xs text-white/50">/{collection.handle}</div>
                          </div>
                          <span className="text-sm text-white/60">{collection.productsCount} products</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Priority</label>
                <select
                  value={mappingForm.priority}
                  onChange={(e) => setMappingForm(prev => ({ ...prev, priority: parseInt(e.target.value) }))}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                >
                  <option value={1} className="bg-[#0a0a0b]">1 - Highest</option>
                  <option value={2} className="bg-[#0a0a0b]">2 - High</option>
                  <option value={3} className="bg-[#0a0a0b]">3 - Medium</option>
                  <option value={4} className="bg-[#0a0a0b]">4 - Low</option>
                  <option value={5} className="bg-[#0a0a0b]">5 - Lowest</option>
                </select>
                <p className="mt-2 text-xs text-white/50">Lower number = higher priority when products match multiple rules</p>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                <div>
                  <div className="font-medium">Active</div>
                  <div className="text-sm text-white/60">Enable this mapping rule</div>
                </div>
                <button
                  type="button"
                  onClick={() => setMappingForm(prev => ({ ...prev, isActive: !prev.isActive }))}
                  className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${mappingForm.isActive ? 'bg-[#10B981]' : 'bg-white/20'}`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${mappingForm.isActive ? 'left-7' : 'left-1'}`}
                  />
                </button>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowMappingForm(false)}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving || !mappingForm.sourceName || !mappingForm.shopifyCollectionId}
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
                      {editingMapping ? 'Update Mapping' : 'Create Mapping'}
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

export default Mappings;