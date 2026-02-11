import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Settings = () => {
  const [activeSection, setActiveSection] = useState('shopify');
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [showApiKey, setShowApiKey] = useState({});
  const [confirmAction, setConfirmAction] = useState(null);

  const [shopifyConfig, setShopifyConfig] = useState({
    storeName: 'modern-bath-co',
    apiKey: 'shpat_xxxxxxxxxxxxxxxxxxxx',
    apiSecret: 'shpss_xxxxxxxxxxxxxxxxxxxx',
    accessToken: 'shpat_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
    apiVersion: '2024-01',
    webhookSecret: 'whsec_xxxxxxxxxxxxxxxxxxxx',
    isConnected: true,
    lastSync: '2024-01-15T10:30:00Z'
  });

  const [rewriterConfig, setRewriterConfig] = useState({
    provider: 'openai',
    apiKey: 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
    model: 'gpt-4-turbo',
    tone: 'professional',
    maxTokens: 2000,
    temperature: 0.7,
    includeSpecs: true,
    includeBenefits: true,
    seoOptimize: true
  });

  const [appPreferences, setAppPreferences] = useState({
    defaultCurrency: 'USD',
    autoPublish: false,
    publishStatus: 'draft',
    notifyOnComplete: true,
    notifyOnError: true,
    emailNotifications: 'admin@modernbath.co',
    webhookEndpoint: 'https://api.modernbath.co/webhooks/syncflow',
    webhookVerified: true,
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY'
  });

  const aiModels = [
    { value: 'gpt-4-turbo', label: 'GPT-4 Turbo', description: 'Most capable, best for complex descriptions' },
    { value: 'gpt-4', label: 'GPT-4', description: 'High quality, slower processing' },
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo', description: 'Fast and cost-effective' },
    { value: 'claude-3-opus', label: 'Claude 3 Opus', description: 'Excellent for nuanced writing' },
    { value: 'claude-3-sonnet', label: 'Claude 3 Sonnet', description: 'Balanced performance' }
  ];

  const toneOptions = [
    { value: 'professional', label: 'Professional', description: 'Formal and authoritative' },
    { value: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
    { value: 'luxury', label: 'Luxury', description: 'Premium and sophisticated' },
    { value: 'technical', label: 'Technical', description: 'Detailed specifications focus' },
    { value: 'casual', label: 'Casual', description: 'Relaxed and conversational' }
  ];

  const currencies = [
    { value: 'USD', label: 'US Dollar ($)', symbol: '$' },
    { value: 'EUR', label: 'Euro (€)', symbol: '€' },
    { value: 'GBP', label: 'British Pound (£)', symbol: '£' },
    { value: 'INR', label: 'Indian Rupee (₹)', symbol: '₹' },
    { value: 'CAD', label: 'Canadian Dollar (C$)', symbol: 'C$' }
  ];

  const timezones = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'London (GMT)' },
    { value: 'Europe/Paris', label: 'Paris (CET)' },
    { value: 'Asia/Kolkata', label: 'India (IST)' }
  ];

  const handleTestShopifyConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    // TODO: connect API endpoint - test Shopify connection
    await new Promise(resolve => setTimeout(resolve, 2000));
    setTestResult({ success: true, message: 'Connection successful! Store: Modern Bath Co' });
    setIsTesting(false);
  };

  const handleTestWebhook = async () => {
    setIsTesting(true);
    // TODO: connect API endpoint - verify webhook
    await new Promise(resolve => setTimeout(resolve, 1500));
    setAppPreferences(prev => ({ ...prev, webhookVerified: true }));
    setIsTesting(false);
  };

  const handleSaveSettings = async (section) => {
    setIsSaving(true);
    // TODO: connect API endpoint - save settings
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const handleRotateKeys = async () => {
    // TODO: connect API endpoint - rotate API keys
    await new Promise(resolve => setTimeout(resolve, 1500));
    setConfirmAction(null);
  };

  const handleClearCache = async () => {
    // TODO: connect API endpoint - clear cache
    await new Promise(resolve => setTimeout(resolve, 1000));
    setConfirmAction(null);
  };

  const maskApiKey = (key) => {
    if (!key) return '';
    return key.substring(0, 8) + '•'.repeat(24) + key.substring(key.length - 4);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const sections = [
    { id: 'shopify', label: 'Shopify', icon: 'ShoppingBag' },
    { id: 'rewriter', label: 'AI Rewriter', icon: 'Sparkles' },
    { id: 'preferences', label: 'Preferences', icon: 'Settings' },
    { id: 'danger', label: 'Danger Zone', icon: 'AlertTriangle' }
  ];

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
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Settings</h1>
            <p className="text-white/60">Configure integrations and app preferences</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:w-64 flex-shrink-0">
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-2 lg:sticky lg:top-32">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 ${activeSection === section.id ? 'bg-[#5E6AD2]/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                  >
                    <Icon name={section.icon} className={`w-5 h-5 ${section.id === 'danger' ? 'text-red-400' : ''}`} />
                    <span className="font-medium">{section.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 space-y-6">
              {/* Shopify Configuration */}
              {activeSection === 'shopify' && (
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <div className="p-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#96BF48] to-[#5E8E3E] flex items-center justify-center">
                        <Icon name="ShoppingBag" className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold">Shopify Configuration</h2>
                        <p className="text-sm text-white/60">Connect your Shopify store for product publishing</p>
                      </div>
                      {shopifyConfig.isConnected && (
                        <span className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#10B981]/20 text-[#10B981] text-sm">
                          <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                          Connected
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Store Name</label>
                        <div className="relative">
                          <input
                            type="text"
                            value={shopifyConfig.storeName}
                            onChange={(e) => setShopifyConfig(prev => ({ ...prev, storeName: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40">.myshopify.com</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">API Version</label>
                        <select
                          value={shopifyConfig.apiVersion}
                          onChange={(e) => setShopifyConfig(prev => ({ ...prev, apiVersion: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                        >
                          <option value="2024-01" className="bg-[#0a0a0b]">2024-01 (Latest)</option>
                          <option value="2023-10" className="bg-[#0a0a0b]">2023-10</option>
                          <option value="2023-07" className="bg-[#0a0a0b]">2023-07</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Admin API Access Token</label>
                      <div className="relative">
                        <input
                          type={showApiKey.shopifyToken ? 'text' : 'password'}
                          value={shopifyConfig.accessToken}
                          onChange={(e) => setShopifyConfig(prev => ({ ...prev, accessToken: e.target.value }))}
                          className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                        <button
                          type="button"
                          onClick={() => setShowApiKey(prev => ({ ...prev, shopifyToken: !prev.shopifyToken }))}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                        >
                          <Icon name={showApiKey.shopifyToken ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Webhook Secret</label>
                      <div className="relative">
                        <input
                          type={showApiKey.webhookSecret ? 'text' : 'password'}
                          value={shopifyConfig.webhookSecret}
                          onChange={(e) => setShopifyConfig(prev => ({ ...prev, webhookSecret: e.target.value }))}
                          className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                        <button
                          type="button"
                          onClick={() => setShowApiKey(prev => ({ ...prev, webhookSecret: !prev.webhookSecret }))}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                        >
                          <Icon name={showApiKey.webhookSecret ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {testResult && (
                      <div className={`p-4 rounded-xl border ${testResult.success ? 'bg-[#10B981]/10 border-[#10B981]/30 text-[#10B981]' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
                        <div className="flex items-center gap-2">
                          <Icon name={testResult.success ? 'CheckCircle' : 'XCircle'} className="w-5 h-5" />
                          <span>{testResult.message}</span>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="text-sm text-white/50">
                        Last synced: {formatDate(shopifyConfig.lastSync)}
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={handleTestShopifyConnection}
                          disabled={isTesting}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 disabled:opacity-50"
                        >
                          {isTesting ? (
                            <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                          ) : (
                            <Icon name="Wifi" className="w-4 h-4" />
                          )}
                          Test Connection
                        </button>
                        <button
                          onClick={() => handleSaveSettings('shopify')}
                          disabled={isSaving}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 disabled:opacity-50"
                        >
                          {isSaving ? (
                            <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                          ) : (
                            <Icon name="Save" className="w-4 h-4" />
                          )}
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Rewriter Configuration */}
              {activeSection === 'rewriter' && (
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <div className="p-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#22D3EE] flex items-center justify-center">
                        <Icon name="Sparkles" className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold">AI Rewriter Configuration</h2>
                        <p className="text-sm text-white/60">Configure AI model and content generation settings</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">OpenAI API Key</label>
                      <div className="relative">
                        <input
                          type={showApiKey.openai ? 'text' : 'password'}
                          value={rewriterConfig.apiKey}
                          onChange={(e) => setRewriterConfig(prev => ({ ...prev, apiKey: e.target.value }))}
                          placeholder="sk-..."
                          className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                        <button
                          type="button"
                          onClick={() => setShowApiKey(prev => ({ ...prev, openai: !prev.openai }))}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                        >
                          <Icon name={showApiKey.openai ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-3">AI Model</label>
                      <div className="grid md:grid-cols-2 gap-3">
                        {aiModels.map((model) => (
                          <button
                            key={model.value}
                            type="button"
                            onClick={() => setRewriterConfig(prev => ({ ...prev, model: model.value }))}
                            className={`p-4 rounded-xl border text-left transition-all duration-300 ${rewriterConfig.model === model.value ? 'bg-[#5E6AD2]/20 border-[#5E6AD2]/50' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium">{model.label}</span>
                              {rewriterConfig.model === model.value && (
                                <Icon name="Check" className="w-4 h-4 text-[#5E6AD2]" />
                              )}
                            </div>
                            <p className="text-sm text-white/50">{model.description}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-3">Writing Tone</label>
                      <div className="flex flex-wrap gap-2">
                        {toneOptions.map((tone) => (
                          <button
                            key={tone.value}
                            type="button"
                            onClick={() => setRewriterConfig(prev => ({ ...prev, tone: tone.value }))}
                            className={`px-4 py-2 rounded-xl border transition-all duration-300 ${rewriterConfig.tone === tone.value ? 'bg-[#5E6AD2]/20 border-[#5E6AD2]/50 text-white' : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'}`}
                          >
                            {tone.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Max Tokens</label>
                        <input
                          type="number"
                          value={rewriterConfig.maxTokens}
                          onChange={(e) => setRewriterConfig(prev => ({ ...prev, maxTokens: parseInt(e.target.value) }))}
                          min="500"
                          max="4000"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Temperature: {rewriterConfig.temperature}</label>
                        <input
                          type="range"
                          value={rewriterConfig.temperature}
                          onChange={(e) => setRewriterConfig(prev => ({ ...prev, temperature: parseFloat(e.target.value) }))}
                          min="0"
                          max="1"
                          step="0.1"
                          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#5E6AD2]"
                        />
                        <div className="flex justify-between text-xs text-white/40 mt-1">
                          <span>Precise</span>
                          <span>Creative</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-white/80">Content Options</label>
                      {[
                        { key: 'includeSpecs', label: 'Include Technical Specifications', description: 'Add detailed product specs to descriptions' },
                        { key: 'includeBenefits', label: 'Include Benefits Section', description: 'Highlight key product benefits' },
                        { key: 'seoOptimize', label: 'SEO Optimization', description: 'Optimize content for search engines' }
                      ].map((option) => (
                        <div key={option.key} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                          <div>
                            <div className="font-medium">{option.label}</div>
                            <div className="text-sm text-white/50">{option.description}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setRewriterConfig(prev => ({ ...prev, [option.key]: !prev[option.key] }))}
                            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${rewriterConfig[option.key] ? 'bg-[#10B981]' : 'bg-white/20'}`}
                          >
                            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${rewriterConfig[option.key] ? 'left-7' : 'left-1'}`} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end pt-4 border-t border-white/10">
                      <button
                        onClick={() => handleSaveSettings('rewriter')}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 disabled:opacity-50"
                      >
                        {isSaving ? (
                          <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                        ) : (
                          <Icon name="Save" className="w-4 h-4" />
                        )}
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* App Preferences */}
              {activeSection === 'preferences' && (
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <div className="p-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10B981] to-[#22D3EE] flex items-center justify-center">
                        <Icon name="Settings" className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold">App Preferences</h2>
                        <p className="text-sm text-white/60">General application settings and defaults</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Default Currency</label>
                        <select
                          value={appPreferences.defaultCurrency}
                          onChange={(e) => setAppPreferences(prev => ({ ...prev, defaultCurrency: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                        >
                          {currencies.map((currency) => (
                            <option key={currency.value} value={currency.value} className="bg-[#0a0a0b]">
                              {currency.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Default Publish Status</label>
                        <select
                          value={appPreferences.publishStatus}
                          onChange={(e) => setAppPreferences(prev => ({ ...prev, publishStatus: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                        >
                          <option value="draft" className="bg-[#0a0a0b]">Draft</option>
                          <option value="active" className="bg-[#0a0a0b]">Active (Published)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Timezone</label>
                        <select
                          value={appPreferences.timezone}
                          onChange={(e) => setAppPreferences(prev => ({ ...prev, timezone: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300 appearance-none cursor-pointer"
                        >
                          {timezones.map((tz) => (
                            <option key={tz.value} value={tz.value} className="bg-[#0a0a0b]">
                              {tz.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Notification Email</label>
                        <input
                          type="email"
                          value={appPreferences.emailNotifications}
                          onChange={(e) => setAppPreferences(prev => ({ ...prev, emailNotifications: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Webhook Endpoint</label>
                      <div className="flex gap-3">
                        <div className="flex-1 relative">
                          <input
                            type="url"
                            value={appPreferences.webhookEndpoint}
                            onChange={(e) => setAppPreferences(prev => ({ ...prev, webhookEndpoint: e.target.value, webhookVerified: false }))}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-300"
                          />
                          {appPreferences.webhookVerified && (
                            <Icon name="CheckCircle" className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#10B981]" />
                          )}
                        </div>
                        <button
                          onClick={handleTestWebhook}
                          disabled={isTesting}
                          className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 disabled:opacity-50"
                        >
                          {isTesting ? (
                            <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                          ) : (
                            <Icon name="Send" className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-white/80">Notifications</label>
                      {[
                        { key: 'autoPublish', label: 'Auto-publish Products', description: 'Automatically publish products after rewrite' },
                        { key: 'notifyOnComplete', label: 'Job Completion Alerts', description: 'Email when scrape jobs complete' },
                        { key: 'notifyOnError', label: 'Error Alerts', description: 'Email when errors occur' }
                      ].map((option) => (
                        <div key={option.key} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                          <div>
                            <div className="font-medium">{option.label}</div>
                            <div className="text-sm text-white/50">{option.description}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setAppPreferences(prev => ({ ...prev, [option.key]: !prev[option.key] }))}
                            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${appPreferences[option.key] ? 'bg-[#10B981]' : 'bg-white/20'}`}
                          >
                            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${appPreferences[option.key] ? 'left-7' : 'left-1'}`} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end pt-4 border-t border-white/10">
                      <button
                        onClick={() => handleSaveSettings('preferences')}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5E6AD2] to-[#22D3EE] text-white font-medium hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 disabled:opacity-50"
                      >
                        {isSaving ? (
                          <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                        ) : (
                          <Icon name="Save" className="w-4 h-4" />
                        )}
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Danger Zone */}
              {activeSection === 'danger' && (
                <div className="backdrop-blur-xl bg-red-500/5 border border-red-500/20 rounded-2xl overflow-hidden">
                  <div className="p-6 border-b border-red-500/20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                        <Icon name="AlertTriangle" className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-red-400">Danger Zone</h2>
                        <p className="text-sm text-white/60">Irreversible actions - proceed with caution</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                      <div>
                        <div className="font-medium">Rotate API Keys</div>
                        <div className="text-sm text-white/50">Generate new API keys and invalidate existing ones</div>
                      </div>
                      <button
                        onClick={() => setConfirmAction('rotate')}
                        className="px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 transition-all duration-300"
                      >
                        Rotate Keys
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                      <div>
                        <div className="font-medium">Clear Application Cache</div>
                        <div className="text-sm text-white/50">Remove all cached data and temporary files</div>
                      </div>
                      <button
                        onClick={() => setConfirmAction('cache')}
                        className="px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 transition-all duration-300"
                      >
                        Clear Cache
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                      <div>
                        <div className="font-medium">Reset All Settings</div>
                        <div className="text-sm text-white/50">Restore all settings to default values</div>
                      </div>
                      <button
                        onClick={() => setConfirmAction('reset')}
                        className="px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 transition-all duration-300"
                      >
                        Reset Settings
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-red-500/10 border border-red-500/30">
                      <div>
                        <div className="font-medium text-red-400">Delete All Data</div>
                        <div className="text-sm text-white/50">Permanently delete all products, jobs, and logs</div>
                      </div>
                      <button
                        onClick={() => setConfirmAction('delete')}
                        className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-all duration-300"
                      >
                        Delete All
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Confirmation Modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setConfirmAction(null)} />
          <div className="relative backdrop-blur-xl bg-[#0a0a0b] border border-white/10 rounded-2xl w-full max-w-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                <Icon name="AlertTriangle" className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Confirm Action</h3>
                <p className="text-sm text-white/60">This action cannot be undone</p>
              </div>
            </div>

            <p className="text-white/80 mb-6">
              {confirmAction === 'rotate' && 'Are you sure you want to rotate all API keys? Existing integrations will stop working until updated.'}
              {confirmAction === 'cache' && 'Are you sure you want to clear the application cache? This may temporarily slow down the application.'}
              {confirmAction === 'reset' && 'Are you sure you want to reset all settings to their default values?'}
              {confirmAction === 'delete' && 'Are you sure you want to permanently delete all data? This includes all products, jobs, and logs.'}
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (confirmAction === 'rotate') handleRotateKeys();
                  else if (confirmAction === 'cache') handleClearCache();
                  else setConfirmAction(null);
                }}
                className="flex-1 px-4 py-3 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-all duration-300"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Settings;