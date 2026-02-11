import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('comparison');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isRewriting, setIsRewriting] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [editingVariant, setEditingVariant] = useState(null);

  const mockProduct = {
    id: id || 'PRD-001',
    sku: 'K-73050-4-CP',
    brand: 'Kohler',
    category: 'Kitchen Faucets',
    status: 'review',
    price: 589.99,
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
    images: [
      { id: 1, url: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800&h=800&fit=crop&auto=format', alt: 'Main product view', isPrimary: true },
      { id: 2, url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=800&fit=crop&auto=format', alt: 'Side view', isPrimary: false },
      { id: 3, url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&h=800&fit=crop&auto=format', alt: 'Detail view', isPrimary: false },
      { id: 4, url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&h=800&fit=crop&auto=format', alt: 'Installation view', isPrimary: false }
    ],
    rawContent: {
      title: 'K-73050-4-CP Composed Faucet',
      description: 'Composed single-handle kitchen faucet with pull-down spray. Features a high-arch swing spout and a pull-down spray head with two functions. DockNetik magnetic docking system. ProMotion technology. MasterClean sprayface.',
      features: [
        'Single-handle operation',
        'Pull-down spray head',
        'DockNetik magnetic docking',
        'ProMotion technology',
        'MasterClean sprayface'
      ],
      specifications: {
        height: '15.75"',
        spoutReach: '9.125"',
        flowRate: '1.5 GPM',
        finish: 'Polished Chrome'
      }
    },
    rewrittenContent: {
      title: 'Kohler Composed Single-Handle Kitchen Faucet with Pull-Down Spray',
      description: 'Elevate your kitchen with the Kohler Composed faucet, where minimalist design meets exceptional functionality. This premium single-handle faucet features a gracefully arched spout and an innovative pull-down spray head offering versatile water flow options. The revolutionary DockNetik magnetic docking system ensures your spray head returns smoothly and securely every time, while ProMotion technology delivers effortless maneuverability. The MasterClean sprayface resists mineral buildup for easy maintenance and lasting beauty.',
      features: [
        'Intuitive single-handle control for effortless temperature and flow adjustment',
        'Versatile pull-down spray head with multiple flow patterns',
        'DockNetik magnetic docking for secure, hands-free return',
        'ProMotion technology with lightweight, flexible braided hose',
        'MasterClean sprayface with easy-to-clean surface'
      ],
      specifications: {
        height: '15.75 inches',
        spoutReach: '9.125 inches',
        flowRate: '1.5 gallons per minute',
        finish: 'Polished Chrome'
      }
    },
    variants: [
      { id: 'V1', name: 'Polished Chrome', sku: 'K-73050-4-CP', price: 589.99, inventory: 45, color: '#C0C0C0' },
      { id: 'V2', name: 'Vibrant Stainless', sku: 'K-73050-4-VS', price: 649.99, inventory: 32, color: '#808080' },
      { id: 'V3', name: 'Matte Black', sku: 'K-73050-4-BL', price: 699.99, inventory: 18, color: '#1a1a1a' },
      { id: 'V4', name: 'Brushed Gold', sku: 'K-73050-4-2MB', price: 849.99, inventory: 12, color: '#D4AF37' }
    ],
    activityLog: [
      { id: 1, type: 'sync', message: 'Product synced from Kohler catalog', timestamp: '2024-01-15T14:30:00Z', user: 'System' },
      { id: 2, type: 'rewrite', message: 'AI rewrite completed successfully', timestamp: '2024-01-15T12:15:00Z', user: 'AI Engine' },
      { id: 3, type: 'edit', message: 'Images reordered', timestamp: '2024-01-14T16:45:00Z', user: 'John Smith' },
      { id: 4, type: 'status', message: 'Status changed to Review', timestamp: '2024-01-14T10:20:00Z', user: 'System' },
      { id: 5, type: 'create', message: 'Product created from scrape job JOB-042', timestamp: '2024-01-10T08:00:00Z', user: 'System' }
    ]
  };

  useEffect(() => {
    // TODO: connect API endpoint - fetch product by id
    setProduct(mockProduct);
  }, [id]);

  const getStatusConfig = (status) => {
    const configs = {
      draft: { color: 'bg-slate-500/20 text-slate-300 border-slate-500/30', icon: 'FileText', label: 'Draft' },
      review: { color: 'bg-[#5E6AD2]/20 text-[#5E6AD2] border-[#5E6AD2]/30', icon: 'Eye', label: 'In Review' },
      approved: { color: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30', icon: 'CheckCircle', label: 'Approved' },
      published: { color: 'bg-[#22D3EE]/20 text-[#22D3EE] border-[#22D3EE]/30', icon: 'Globe', label: 'Published' },
      failed: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: 'XCircle', label: 'Failed' }
    };
    return configs[status] || configs.draft;
  };

  const getActivityIcon = (type) => {
    const icons = {
      sync: 'RefreshCw',
      rewrite: 'Sparkles',
      edit: 'Pencil',
      status: 'Tag',
      create: 'Plus',
      publish: 'Upload'
    };
    return icons[type] || 'Activity';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const handleTriggerRewrite = async () => {
    setIsRewriting(true);
    // TODO: connect API endpoint - trigger rewrite
    await new Promise(resolve => setTimeout(resolve, 2000));
    setProduct(prev => ({
      ...prev,
      status: 'review',
      activityLog: [
        { id: Date.now(), type: 'rewrite', message: 'AI rewrite triggered', timestamp: new Date().toISOString(), user: 'Current User' },
        ...prev.activityLog
      ]
    }));
    setIsRewriting(false);
  };

  const handleApprove = () => {
    setProduct(prev => ({
      ...prev,
      status: 'approved',
      activityLog: [
        { id: Date.now(), type: 'status', message: 'Product approved for publishing', timestamp: new Date().toISOString(), user: 'Current User' },
        ...prev.activityLog
      ]
    }));
    // TODO: connect API endpoint - approve product
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    // TODO: connect API endpoint - publish to Shopify
    await new Promise(resolve => setTimeout(resolve, 2500));
    setProduct(prev => ({
      ...prev,
      status: 'published',
      activityLog: [
        { id: Date.now(), type: 'publish', message: 'Published to Shopify successfully', timestamp: new Date().toISOString(), user: 'Current User' },
        ...prev.activityLog
      ]
    }));
    setIsPublishing(false);
  };

  const handleRemoveImage = (imageId) => {
    setProduct(prev => ({
      ...prev,
      images: prev.images.filter(img => img.id !== imageId)
    }));
    if (selectedImage >= product.images.length - 1) {
      setSelectedImage(Math.max(0, product.images.length - 2));
    }
    // TODO: connect API endpoint - remove image
  };

  const handleSetPrimaryImage = (imageId) => {
    setProduct(prev => ({
      ...prev,
      images: prev.images.map(img => ({ ...img, isPrimary: img.id === imageId }))
    }));
    // TODO: connect API endpoint - set primary image
  };

  const handleMoveImage = (fromIndex, direction) => {
    const toIndex = direction === 'left' ? fromIndex - 1 : fromIndex + 1;
    if (toIndex < 0 || toIndex >= product.images.length) return;
    
    const newImages = [...product.images];
    [newImages[fromIndex], newImages[toIndex]] = [newImages[toIndex], newImages[fromIndex]];
    setProduct(prev => ({ ...prev, images: newImages }));
    setSelectedImage(toIndex);
    // TODO: connect API endpoint - reorder images
  };

  const handleVariantUpdate = (variantId, field, value) => {
    setProduct(prev => ({
      ...prev,
      variants: prev.variants.map(v =>
        v.id === variantId ? { ...v, [field]: field === 'price' || field === 'inventory' ? parseFloat(value) || 0 : value } : v
      )
    }));
    // TODO: connect API endpoint - update variant
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-[#050506] text-white flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Icon name="Loader2" className="w-6 h-6 animate-spin text-[#5E6AD2]" />
          <span>Loading product...</span>
        </div>
      </div>
    );
  }

  const statusConfig = getStatusConfig(product.status);

  return (
    <div className="min-h-screen bg-[#050506] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#5E6AD2]/15 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#22D3EE]/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <Header />

      <main className="relative z-10 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          {/* Breadcrumb & Header */}
          <div className="mb-8">
            <nav className="flex items-center gap-2 text-sm text-white/60 mb-4">
              <Link to="/dashboard" className="hover:text-white transition-colors duration-300">Dashboard</Link>
              <Icon name="ChevronRight" className="w-4 h-4" />
              <Link to="/products" className="hover:text-white transition-colors duration-300">Products</Link>
              <Icon name="ChevronRight" className="w-4 h-4" />
              <span className="text-white">{product.sku}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-lg bg-white/10 text-white/70 text-sm font-medium">{product.brand}</span>
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium border flex items-center gap-1.5 ${statusConfig.color}`}>
                    <Icon name={statusConfig.icon} className="w-3.5 h-3.5" />
                    {statusConfig.label}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold mb-2">{product.rewrittenContent.title}</h1>
                <div className="flex items-center gap-4 text-sm text-white/60">
                  <span className="flex items-center gap-1.5">
                    <Icon name="Hash" className="w-4 h-4" />
                    {product.sku}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Icon name="Folder" className="w-4 h-4" />
                    {product.category}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Icon name="Clock" className="w-4 h-4" />
                    Updated {formatDate(product.updatedAt)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleTriggerRewrite}
                  disabled={isRewriting}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 disabled:opacity-50"
                >
                  {isRewriting ? (
                    <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                  ) : (
                    <Icon name="Sparkles" className="w-4 h-4" />
                  )}
                  <span>Rewrite</span>
                </button>
                {product.status !== 'approved' && product.status !== 'published' && (
                  <button
                    onClick={handleApprove}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] hover:bg-[#10B981]/30 transition-all duration-300"
                  >
                    <Icon name="CheckCircle" className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                )}
                <button
                  onClick={handlePublish}
                  disabled={isPublishing || product.status === 'published'}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium shadow-lg shadow-[#5E6AD2]/30 hover:shadow-[#5E6AD2]/50 hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
                >
                  {isPublishing ? (
                    <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                  ) : (
                    <Icon name="Upload" className="w-4 h-4" />
                  )}
                  <span>{product.status === 'published' ? 'Published' : 'Publish to Shopify'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Images & Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Gallery */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-white/10 flex items-center justify-between">
                  <h2 className="font-semibold flex items-center gap-2">
                    <Icon name="Image" className="w-5 h-5 text-[#5E6AD2]" />
                    Product Images
                  </h2>
                  <button
                    onClick={() => setShowUploadModal(true)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 text-sm"
                  >
                    <Icon name="Plus" className="w-4 h-4" />
                    Add Image
                  </button>
                </div>
                <div className="p-4">
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-white/5 mb-4">
                    <img
                      src={product.images[selectedImage]?.url}
                      alt={product.images[selectedImage]?.alt}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/800x800/1a1a2e/eaeaea?text=Product';
                      }}
                    />
                    {product.images[selectedImage]?.isPrimary && (
                      <div className="absolute top-4 left-4 px-2 py-1 rounded-lg bg-[#10B981]/90 text-white text-xs font-medium flex items-center gap-1">
                        <Icon name="Star" className="w-3 h-3" />
                        Primary
                      </div>
                    )}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                      <button
                        onClick={() => handleMoveImage(selectedImage, 'left')}
                        disabled={selectedImage === 0}
                        className="p-2 rounded-lg bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-all duration-300 disabled:opacity-30"
                      >
                        <Icon name="ChevronLeft" className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleMoveImage(selectedImage, 'right')}
                        disabled={selectedImage === product.images.length - 1}
                        className="p-2 rounded-lg bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-all duration-300 disabled:opacity-30"
                      >
                        <Icon name="ChevronRight" className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {product.images.map((image, index) => (
                      <div
                        key={image.id}
                        className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
                          selectedImage === index ? 'border-[#5E6AD2]' : 'border-transparent hover:border-white/30'
                        }`}
                        onClick={() => setSelectedImage(index)}
                      >
                        <img
                          src={image.url}
                          alt={image.alt}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=Img';
                          }}
                        />
                        <div className="absolute inset-0 bg-black/0 hover:bg-black/40 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                          <div className="flex gap-1">
                            <button
                              onClick={(e) => { e.stopPropagation(); handleSetPrimaryImage(image.id); }}
                              className="p-1.5 rounded bg-white/20 hover:bg-white/30 transition-colors"
                              title="Set as primary"
                            >
                              <Icon name="Star" className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); handleRemoveImage(image.id); }}
                              className="p-1.5 rounded bg-red-500/50 hover:bg-red-500/70 transition-colors"
                              title="Remove"
                            >
                              <Icon name="Trash2" className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        {image.isPrimary && (
                          <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#10B981] flex items-center justify-center">
                            <Icon name="Star" className="w-2.5 h-2.5" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content Tabs */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="border-b border-white/10">
                  <div className="flex">
                    {['comparison', 'raw', 'rewritten'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 px-4 py-3 text-sm font-medium transition-all duration-300 ${
                          activeTab === tab
                            ? 'text-white border-b-2 border-[#5E6AD2] bg-white/5'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {tab === 'comparison' ? 'Side-by-Side' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  {activeTab === 'comparison' && (
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
                          <Icon name="FileText" className="w-4 h-4" />
                          Raw Content
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <label className="text-xs text-white/40 uppercase tracking-wider">Title</label>
                            <p className="mt-1 text-white/80 bg-white/5 rounded-lg p-3">{product.rawContent.title}</p>
                          </div>
                          <div>
                            <label className="text-xs text-white/40 uppercase tracking-wider">Description</label>
                            <p className="mt-1 text-white/80 bg-white/5 rounded-lg p-3 text-sm leading-relaxed">{product.rawContent.description}</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-[#10B981] mb-3 flex items-center gap-2">
                          <Icon name="Sparkles" className="w-4 h-4" />
                          Rewritten Content
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <label className="text-xs text-white/40 uppercase tracking-wider">Title</label>
                            <p className="mt-1 text-white bg-[#10B981]/10 border border-[#10B981]/20 rounded-lg p-3">{product.rewrittenContent.title}</p>
                          </div>
                          <div>
                            <label className="text-xs text-white/40 uppercase tracking-wider">Description</label>
                            <p className="mt-1 text-white bg-[#10B981]/10 border border-[#10B981]/20 rounded-lg p-3 text-sm leading-relaxed">{product.rewrittenContent.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'raw' && (
                    <div className="space-y-6">
                      <div>
                        <label className="text-xs text-white/40 uppercase tracking-wider">Title</label>
                        <p className="mt-2 text-lg font-medium">{product.rawContent.title}</p>
                      </div>
                      <div>
                        <label className="text-xs text-white/40 uppercase tracking-wider">Description</label>
                        <p className="mt-2 text-white/80 leading-relaxed">{product.rawContent.description}</p>
                      </div>
                      <div>
                        <label className="text-xs text-white/40 uppercase tracking-wider">Features</label>
                        <ul className="mt-2 space-y-2">
                          {product.rawContent.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2 text-white/80">
                              <Icon name="Circle" className="w-2 h-2 mt-2 text-white/40" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <label className="text-xs text-white/40 uppercase tracking-wider">Specifications</label>
                        <div className="mt-2 grid grid-cols-2 gap-3">
                          {Object.entries(product.rawContent.specifications).map(([key, value]) => (
                            <div key={key} className="bg-white/5 rounded-lg p-3">
                              <div className="text-xs text-white/40 capitalize">{key}</div>
                              <div className="text-white/80">{value}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'rewritten' && (
                    <div className="space-y-6">
                      <div>
                        <label className="text-xs text-white/40 uppercase tracking-wider">Title</label>
                        <p className="mt-2 text-lg font-medium">{product.rewrittenContent.title}</p>
                      </div>
                      <div>
                        <label className="text-xs text-white/40 uppercase tracking-wider">Description</label>
                        <p className="mt-2 text-white/80 leading-relaxed">{product.rewrittenContent.description}</p>
                      </div>
                      <div>
                        <label className="text-xs text-white/40 uppercase tracking-wider">Features</label>
                        <ul className="mt-2 space-y-2">
                          {product.rewrittenContent.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2 text-white/80">
                              <Icon name="Check" className="w-4 h-4 mt-0.5 text-[#10B981]" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <label className="text-xs text-white/40 uppercase tracking-wider">Specifications</label>
                        <div className="mt-2 grid grid-cols-2 gap-3">
                          {Object.entries(product.rewrittenContent.specifications).map(([key, value]) => (
                            <div key={key} className="bg-white/5 rounded-lg p-3">
                              <div className="text-xs text-white/40 capitalize">{key}</div>
                              <div className="text-white/80">{value}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Variants */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-white/10 flex items-center justify-between">
                  <h2 className="font-semibold flex items-center gap-2">
                    <Icon name="Layers" className="w-5 h-5 text-[#22D3EE]" />
                    Variants ({product.variants.length})
                  </h2>
                </div>
                <div className="p-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {product.variants.map((variant) => (
                      <div
                        key={variant.id}
                        className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-white/20 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-lg border border-white/20"
                              style={{ backgroundColor: variant.color }}
                            />
                            <div>
                              <div className="font-medium">{variant.name}</div>
                              <div className="text-xs text-white/50">{variant.sku}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => setEditingVariant(editingVariant === variant.id ? null : variant.id)}
                            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                          >
                            <Icon name={editingVariant === variant.id ? 'Check' : 'Pencil'} className="w-4 h-4 text-white/60" />
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs text-white/40">Price</label>
                            {editingVariant === variant.id ? (
                              <input
                                type="number"
                                value={variant.price}
                                onChange={(e) => handleVariantUpdate(variant.id, 'price', e.target.value)}
                                className="w-full mt-1 px-2 py-1 rounded bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:border-[#5E6AD2]"
                              />
                            ) : (
                              <div className="text-lg font-semibold">${variant.price.toFixed(2)}</div>
                            )}
                          </div>
                          <div>
                            <label className="text-xs text-white/40">Inventory</label>
                            {editingVariant === variant.id ? (
                              <input
                                type="number"
                                value={variant.inventory}
                                onChange={(e) => handleVariantUpdate(variant.id, 'inventory', e.target.value)}
                                className="w-full mt-1 px-2 py-1 rounded bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:border-[#5E6AD2]"
                              />
                            ) : (
                              <div className="text-lg font-semibold flex items-center gap-1">
                                {variant.inventory}
                                <span className={`w-2 h-2 rounded-full ${variant.inventory > 20 ? 'bg-[#10B981]' : variant.inventory > 5 ? 'bg-amber-500' : 'bg-red-500'}`} />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Activity & Actions */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4">
                <h3 className="font-semibold mb-4">Product Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Base Price</span>
                    <span className="font-semibold">${product.price.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Variants</span>
                    <span className="font-semibold">{product.variants.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Total Inventory</span>
                    <span className="font-semibold">{product.variants.reduce((sum, v) => sum + v.inventory, 0)} units</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Images</span>
                    <span className="font-semibold">{product.images.length}</span>
                  </div>
                </div>
              </div>

              {/* Activity Log */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-white/10">
                  <h2 className="font-semibold flex items-center gap-2">
                    <Icon name="Activity" className="w-5 h-5 text-[#5E6AD2]" />
                    Activity Log
                  </h2>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <div className="divide-y divide-white/5">
                    {product.activityLog.map((activity) => (
                      <div key={activity.id} className="p-4 hover:bg-white/5 transition-colors duration-300">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                            <Icon name={getActivityIcon(activity.type)} className="w-4 h-4 text-white/70" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm">{activity.message}</p>
                            <div className="flex items-center gap-2 mt-1 text-xs text-white/50">
                              <span>{activity.user}</span>
                              <span>•</span>
                              <span>{formatDate(activity.timestamp)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-left">
                    <Icon name="Copy" className="w-5 h-5 text-white/60" />
                    <span>Duplicate Product</span>
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-left">
                    <Icon name="Download" className="w-5 h-5 text-white/60" />
                    <span>Export Data</span>
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-left">
                    <Icon name="History" className="w-5 h-5 text-white/60" />
                    <span>View History</span>
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 hover:border-red-500/30 transition-all duration-300 text-left text-red-400">
                    <Icon name="Trash2" className="w-5 h-5" />
                    <span>Delete Product</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowUploadModal(false)} />
          <div className="relative backdrop-blur-xl bg-[#0a0a0b] border border-white/10 rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Upload Image</h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Icon name="X" className="w-5 h-5" />
              </button>
            </div>
            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-[#5E6AD2]/50 transition-colors cursor-pointer">
              <Icon name="Upload" className="w-12 h-12 mx-auto mb-4 text-white/40" />
              <p className="text-white/60 mb-2">Drag and drop your image here</p>
              <p className="text-sm text-white/40">or click to browse</p>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#5E6AD2] text-white font-medium hover:bg-[#5E6AD2]/80 transition-all duration-300"
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetail;