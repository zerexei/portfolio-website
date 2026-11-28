import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  SERVICES,
  SERVICE_TIERS,
  ServiceItem,
  ServiceTier,
} from '../data/services';
import { resumeData } from '../data/resume';
import { ServiceDrawer } from '../components/services/ServiceDrawer';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  X,
  Search,
  Filter,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { Section } from '@/components/common/Section';

export const ServicesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const calendlyUrl = resumeData.calendly || 'https://calendly.com/angeloarcillas64';
  const [selectedTier, setSelectedTier] = useState<ServiceTier | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTabByCard, setActiveTabByCard] = useState<Record<string, 'deliverables' | 'warningSigns'>>({});
  const [activeDrawerService, setActiveDrawerService] = useState<ServiceItem | null>(null);

  // Sync with searchParams on mount or query change
  useEffect(() => {
    const q = searchParams.get('q');
    const slug = searchParams.get('slug');
    if (q) {
      setSearchQuery(q);
    }
    if (slug) {
      const match = SERVICES.find((s) => s.slug === slug || s.id === slug);
      if (match) {
        setActiveDrawerService(match);
      }
    }
  }, [searchParams]);

  // Filtered Services
  const filteredServices = SERVICES.filter((service) => {
    const matchesTier = selectedTier === 'all' || service.tier === selectedTier;
    const matchesQuery =
      searchQuery === '' ||
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.idealFor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.deliverables.some((d) => d.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (service.warningSigns &&
        service.warningSigns.some(
          (w) =>
            w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            w.description.toLowerCase().includes(searchQuery.toLowerCase())
        ));
    return matchesTier && matchesQuery;
  });

  const toggleCardTab = (serviceId: string, tab: 'deliverables' | 'warningSigns') => {
    setActiveTabByCard((prev) => ({
      ...prev,
      [serviceId]: tab,
    }));
  };

  return (
    <Section>
      <div className="space-y-12 pt-20">
          {/* Page Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-primary-tint border border-primary-border text-primary">
              <Layers size={13} /> High-Reliability Engineering Scopes
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
              Services & Scoped Solutions
            </h1>
            <p className="text-neutral-foreground text-base md:text-lg leading-relaxed">
              Predictable, milestone-based backend and software engineering services. Transparent starting rates, bounded scopes, and a battle-tested 5-step delivery process with zero surprises.
            </p>
          </div>
          {/* Control Bar: Tier Navigation & Search */}
          <div className="space-y-4 pb-6 border-b border-border">
            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
              {/* Responsive Segmented Tier Navigation */}
              <div
                role="tablist"
                aria-label="Filter by Tier"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-card border border-border"
              >
                <button
                  role="tab"
                  aria-selected={selectedTier === 'all'}
                  onClick={() => setSelectedTier('all')}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-center flex items-center justify-center gap-1.5 focus-visible:outline-primary cursor-pointer ${
                    selectedTier === 'all'
                      ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                      : 'text-neutral-foreground hover:text-foreground hover:bg-neutral'
                  }`}
                >
                  <span>All Scopes</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    selectedTier === 'all'
                      ? 'bg-primary-foreground/20 text-primary-foreground'
                      : 'bg-neutral text-neutral-foreground'
                  }`}>
                    {SERVICES.length}
                  </span>
                </button>
                {SERVICE_TIERS.map((tier) => {
                  const count = SERVICES.filter((s) => s.tier === tier.id).length;
                  const isSelected = selectedTier === tier.id;
                  
                  // Clean, high-density short labels for tight viewports
                  const shortLabel =
                    tier.id === 'quick-fix'
                      ? 'Quick Fixes'
                      : tier.id === 'connected-health'
                      ? 'Connected Health'
                      : 'Full Builds';

                  return (
                    <button
                      key={tier.id}
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedTier(tier.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-center flex items-center justify-center gap-1.5 focus-visible:outline-primary cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                          : 'text-neutral-foreground hover:text-foreground hover:bg-neutral'
                      }`}
                    >
                      <span className="truncate">{shortLabel}</span>
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full shrink-0 ${
                        isSelected
                          ? 'bg-primary-foreground/20 text-primary-foreground'
                          : 'bg-neutral text-neutral-foreground'
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-foreground pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search symptoms, tools, scope..."
                  className="w-full bg-card border border-border rounded-lg pl-9 pr-8 py-2 text-xs text-foreground placeholder:text-neutral-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-foreground hover:text-foreground p-0.5"
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Contextual Tier Subtitle / Micro-Guide */}
            {selectedTier !== 'all' && (
              <div className="flex items-center gap-2 text-xs text-neutral-foreground bg-card p-2.5 rounded-lg border border-border/60 animate-fade-in">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>
                  {SERVICE_TIERS.find((t) => t.id === selectedTier)?.subtitle}
                </span>
              </div>
            )}
          </div>
          {/* Services Grid */}
          {filteredServices.length === 0 ? (
            <div className="card p-12 text-center space-y-3">
              <Filter className="mx-auto text-neutral-foreground opacity-50" size={32} />
              <h3 className="font-bold text-foreground text-base">No services match your criteria</h3>
              <p className="text-xs text-neutral-foreground max-w-sm mx-auto">
                Try adjusting your search query or selecting a different service tier tab.
              </p>
              <button
                onClick={() => {
                  setSelectedTier('all');
                  setSearchQuery('');
                }}
                className="button button-outline text-xs mt-2"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredServices.map((service) => {
                const activeTab = activeTabByCard[service.id] || 'deliverables';
                const hasWarningSigns = Boolean(service.warningSigns && service.warningSigns.length > 0);
                return (
                  <article
                    key={service.id}
                    className="card p-6 flex flex-col justify-between group transition-all duration-300 hover:border-primary/40 relative"
                  >
                    <div className="space-y-4">
                      {/* Top Bar: Service ID, Tier & Price */}
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
                        <div className="flex items-center gap-2">
                          <span className="badge badge-mono text-[10px] py-0.5 px-2">
                            {service.turnaround}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-mono font-bold text-primary">
                            From ${service.startingPrice.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      {/* Title & Ideal For */}
                      <div className="space-y-2">
                        <h2 className="text-lg font-bold text-foreground tracking-tight group-hover:text-primary transition-colors leading-snug">
                          {service.title}
                        </h2>
                        <p className="text-xs text-neutral-foreground leading-relaxed min-h-[34px]">
                          {service.idealFor}
                        </p>
                      </div>
                      {/* Progressive Disclosure Switcher (Deliverables vs Warning Signs) */}
                      <div className="pt-2">
                        <div className="flex items-center justify-between border-b border-border pb-1.5 mb-3">
                          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider">
                            <button
                              type="button"
                              onClick={() => toggleCardTab(service.id, 'deliverables')}
                              className={`transition-colors font-semibold flex items-center gap-1 focus-visible:outline-none focus-visible:underline ${
                                activeTab === 'deliverables'
                                  ? 'text-primary'
                                  : 'text-neutral-foreground hover:text-foreground'
                              }`}
                            >
                              Deliverables ({service.deliverables.length})
                            </button>
                            {hasWarningSigns && (
                              <>
                                <span className="text-border">|</span>
                                <button
                                  type="button"
                                  onClick={() => toggleCardTab(service.id, 'warningSigns')}
                                  className={`transition-colors font-semibold flex items-center gap-1 focus-visible:outline-none focus-visible:underline ${
                                    activeTab === 'warningSigns'
                                      ? 'text-amber-400'
                                      : 'text-neutral-foreground hover:text-foreground'
                                  }`}
                                >
                                  <AlertTriangle size={11} className="text-amber-400" />
                                  Symptoms ({service.warningSigns?.length})
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                        {/* Tab Content 1: Deliverables */}
                        {activeTab === 'deliverables' ? (
                          <ul className="space-y-2 min-h-[148px]">
                            {service.deliverables.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs text-neutral-foreground leading-snug"
                              >
                                <CheckCircle2
                                  size={13}
                                  className="text-primary shrink-0 mt-0.5"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          /* Tab Content 2: Warning Signs / Symptoms */
                          <ul className="space-y-2.5 min-h-[148px]">
                            {service.warningSigns?.map((warn, idx) => (
                              <li key={idx} className="space-y-0.5 text-left">
                                <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                                  {warn.title}
                                </span>
                                <p className="text-[11px] text-neutral-foreground leading-snug pl-3">
                                  {warn.description}
                                </p>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                    {/* Card Footer: Action Links */}
                    <div className="pt-4 mt-4 border-t border-border flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveDrawerService(service)}
                        className="text-xs font-semibold text-neutral-foreground hover:text-primary transition-colors flex items-center gap-1 focus-visible:outline-primary cursor-pointer"
                      >
                        5-Step Process <ChevronRight size={13} />
                      </button>
                      <a
                        href={calendlyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button button-primary text-xs py-1.5 px-3 gap-1 shrink-0"
                      >
                        Book Scope <ArrowRight size={12} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          {/* Accessible Detail Slide-Over Drawer for 5-Step Execution Spec */}
          <ServiceDrawer
            service={activeDrawerService}
            onClose={() => setActiveDrawerService(null)}
          />
      </div>
    </Section>
  );
};
