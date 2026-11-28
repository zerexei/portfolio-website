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
import { ServiceFinder } from '../components/services/ServiceFinder';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  X,
  Search,
  Filter,
  Layers,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { Section } from '@/components/common/Section';

// ---------------------------------------------------------------------------
// Service Card
// ---------------------------------------------------------------------------
interface ServiceCardProps {
  service: ServiceItem;
  onOpenDrawer: (service: ServiceItem) => void;
  calendlyUrl: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onOpenDrawer, calendlyUrl }) => {
  const [showAllDeliverables, setShowAllDeliverables] = useState(false);
  const [activeTab, setActiveTab] = useState<'deliverables' | 'warningSigns'>('deliverables');
  const hasWarningSigns = Boolean(service.warningSigns && service.warningSigns.length > 0);

  const deliverables = showAllDeliverables
    ? service.deliverables
    : service.deliverables.slice(0, 3);

  return (
    <article className="card p-5 flex flex-col justify-between group transition-all duration-200 hover:border-primary/40">
      <div className="space-y-3">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2">
          <span className="badge badge-mono text-[10px] py-0.5 px-2">{service.turnaround}</span>
          <span className="text-xs font-mono font-bold text-primary">
            From ${service.startingPrice.toLocaleString()}
            {service.isRecurring && (
              <span className="text-neutral-foreground font-normal">/mo</span>
            )}
          </span>
        </div>

        {/* Title + ideal for */}
        <div className="space-y-1.5">
          <h3 className="text-sm font-bold text-foreground tracking-tight group-hover:text-primary transition-colors leading-snug">
            {service.title}
          </h3>
          <p className="text-[11px] text-neutral-foreground leading-relaxed">
            {service.idealFor}
          </p>
        </div>

        {/* Deliverables / Warning Signs */}
        <div className="pt-1">
          {hasWarningSigns && (
            <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-wider pb-1.5 mb-2 border-b border-border">
              <button
                type="button"
                onClick={() => setActiveTab('deliverables')}
                className={`font-semibold transition-colors cursor-pointer focus-visible:outline-none ${
                  activeTab === 'deliverables'
                    ? 'text-primary'
                    : 'text-neutral-foreground hover:text-foreground'
                }`}
              >
                Deliverables
              </button>
              <span className="text-border">|</span>
              <button
                type="button"
                onClick={() => setActiveTab('warningSigns')}
                className={`font-semibold flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-none ${
                  activeTab === 'warningSigns'
                    ? 'text-amber-400'
                    : 'text-neutral-foreground hover:text-foreground'
                }`}
              >
                <AlertTriangle size={10} className="text-amber-400" />
                Symptoms
              </button>
            </div>
          )}

          {activeTab === 'deliverables' ? (
            <div className="space-y-1.5">
              <ul className="space-y-1.5">
                {deliverables.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-[11px] text-neutral-foreground leading-snug"
                  >
                    <CheckCircle2 size={12} className="text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {service.deliverables.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAllDeliverables((v) => !v)}
                  className="flex items-center gap-1 text-[10px] text-neutral-foreground hover:text-primary transition-colors mt-1 cursor-pointer"
                >
                  <ChevronDown
                    size={11}
                    className={`transition-transform ${showAllDeliverables ? 'rotate-180' : ''}`}
                  />
                  {showAllDeliverables
                    ? 'Show less'
                    : `+${service.deliverables.length - 3} more`}
                </button>
              )}
            </div>
          ) : (
            <ul className="space-y-2">
              {service.warningSigns?.map((warn, idx) => (
                <li key={idx} className="space-y-0.5">
                  <span className="text-[11px] font-semibold text-foreground flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    {warn.title}
                  </span>
                  <p className="text-[10px] text-neutral-foreground leading-snug pl-3">
                    {warn.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 mt-3 border-t border-border flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpenDrawer(service)}
          className="text-[11px] font-semibold text-neutral-foreground hover:text-primary transition-colors flex items-center gap-1 focus-visible:outline-primary cursor-pointer"
        >
          5-Step Process <ChevronRight size={12} />
        </button>
        <a
          href={calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-primary text-xs py-1.5 px-3 gap-1 shrink-0"
        >
          Book Scope <ArrowRight size={11} />
        </a>
      </div>
    </article>
  );
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export const ServicesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const calendlyUrl = resumeData.calendly || 'https://calendly.com/angeloarcillas64';
  const [selectedTier, setSelectedTier] = useState<ServiceTier | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDrawerService, setActiveDrawerService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const q = searchParams.get('q');
    const slug = searchParams.get('slug');
    if (q) setSearchQuery(q);
    if (slug) {
      const match = SERVICES.find((s) => s.slug === slug || s.id === slug);
      if (match) setActiveDrawerService(match);
    }
  }, [searchParams]);

  const filteredServices = SERVICES.filter((service) => {
    const matchesTier = selectedTier === 'all' || service.tier === selectedTier;
    const matchesQuery =
      searchQuery === '' ||
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.idealFor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.deliverables.some((d) =>
        d.toLowerCase().includes(searchQuery.toLowerCase())
      ) ||
      (service.warningSigns &&
        service.warningSigns.some(
          (w) =>
            w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            w.description.toLowerCase().includes(searchQuery.toLowerCase())
        ));
    return matchesTier && matchesQuery;
  });

  const tiersToShow =
    selectedTier === 'all'
      ? SERVICE_TIERS
      : SERVICE_TIERS.filter((t) => t.id === selectedTier);

  return (
    <Section>
      <div className="space-y-12 pt-20">
        {/* Page Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-primary-tint border border-primary-border text-primary">
            <Layers size={13} /> High-Reliability Engineering Scopes
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Services &amp; Scoped Solutions
          </h1>
          <p className="text-neutral-foreground text-base md:text-lg leading-relaxed">
            Predictable, milestone-based backend and software engineering services. Transparent starting rates, bounded scopes, and a battle-tested 5-step delivery process with zero surprises.
          </p>
        </div>

        {/* AI Service Finder */}
        <ServiceFinder
          onOpenDrawer={setActiveDrawerService}
          calendlyUrl={calendlyUrl}
        />

        {/* Control Bar */}
        <div className="space-y-3 pb-6 border-b border-border">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            {/* Tier Tabs */}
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
                    ? 'bg-primary text-primary-foreground font-semibold shadow-xs'
                    : 'text-neutral-foreground hover:text-foreground hover:bg-neutral'
                }`}
              >
                <span>All Scopes</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                    selectedTier === 'all'
                      ? 'bg-primary-foreground/20 text-primary-foreground'
                      : 'bg-neutral text-neutral-foreground'
                  }`}
                >
                  {SERVICES.length}
                </span>
              </button>
              {SERVICE_TIERS.map((tier) => {
                const count = SERVICES.filter((s) => s.tier === tier.id).length;
                const isSelected = selectedTier === tier.id;
                const shortLabel =
                  tier.id === 'quick-fix'
                    ? 'Quick Fixes'
                    : tier.id === 'connected-health'
                    ? 'Connected'
                    : 'Full Builds';
                return (
                  <button
                    key={tier.id}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTier(tier.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-center flex items-center justify-center gap-1.5 focus-visible:outline-primary cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-primary-foreground font-semibold shadow-xs'
                        : 'text-neutral-foreground hover:text-foreground hover:bg-neutral'
                    }`}
                  >
                    <span className="truncate">{shortLabel}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md shrink-0 ${
                        isSelected
                          ? 'bg-primary-foreground/20 text-primary-foreground'
                          : 'bg-neutral text-neutral-foreground'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                size={14}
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
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-foreground hover:text-foreground p-0.5 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {selectedTier !== 'all' && (
            <p className="text-[11px] text-neutral-foreground">
              {SERVICE_TIERS.find((t) => t.id === selectedTier)?.subtitle}
            </p>
          )}
        </div>

        {/* Services — Grouped by Tier */}
        {filteredServices.length === 0 ? (
          <div className="card p-12 text-center space-y-3">
            <Filter className="mx-auto text-neutral-foreground opacity-40" size={28} />
            <h3 className="font-bold text-foreground text-sm">No services match</h3>
            <p className="text-xs text-neutral-foreground max-w-sm mx-auto">
              Try adjusting your search or selecting a different tier.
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
          <div className="space-y-14">
            {tiersToShow.map((tier) => {
              const tierServices = filteredServices.filter((s) => s.tier === tier.id);
              if (tierServices.length === 0) return null;
              return (
                <section key={tier.id} aria-labelledby={`tier-${tier.id}`}>
                  {/* Tier header */}
                  <div className="flex items-baseline gap-3 mb-6 pb-3 border-b border-border flex-wrap">
                    <h2
                      id={`tier-${tier.id}`}
                      className="text-sm font-bold text-foreground tracking-tight"
                    >
                      {tier.label}
                    </h2>
                    <span className="badge badge-mono text-[10px] py-0.5">
                      {tierServices.length} {tierServices.length === 1 ? 'scope' : 'scopes'}
                    </span>
                    <span className="text-[11px] text-neutral-foreground hidden sm:inline">
                      {tier.subtitle}
                    </span>
                  </div>

                  {/* Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {tierServices.map((service) => (
                      <ServiceCard
                        key={service.id}
                        service={service}
                        onOpenDrawer={setActiveDrawerService}
                        calendlyUrl={calendlyUrl}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* Slide-Over Drawer */}
        <ServiceDrawer
          service={activeDrawerService}
          onClose={() => setActiveDrawerService(null)}
        />
      </div>
    </Section>
  );
};
