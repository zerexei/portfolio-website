import React, { useEffect } from 'react';
import { ServiceItem } from '../../data/services';
import { resumeData } from '../../data/resume';
import { AlertTriangle, ArrowRight, ExternalLink, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import routes from '../../routes';

interface ServiceDrawerProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export const ServiceDrawer: React.FC<ServiceDrawerProps> = ({ service, onClose }) => {
  const calendlyUrl = resumeData.calendly || 'https://calendly.com/angeloarcillas64';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (service) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-card border-l border-border shadow-2xl flex flex-col justify-between overflow-y-auto animate-slide-left p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-8">
          {/* Drawer Header */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="badge badge-mono text-[10px]">
                  {service.tierLabel}
                </span>
                <span className="badge badge-mono text-[10px] text-primary">
                  {service.turnaround}
                </span>
              </div>
              <h2
                id="drawer-title"
                className="text-xl md:text-2xl font-bold text-foreground tracking-tight pt-1"
              >
                {service.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-border text-neutral-foreground hover:text-foreground hover:border-neutral transition-colors focus-visible:outline-primary cursor-pointer shrink-0"
              aria-label="Close details"
            >
              <X size={18} />
            </button>
          </div>

          {/* Target Problem / Ideal For */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-foreground font-semibold">
              Scope Objective
            </span>
            <p className="text-sm text-foreground bg-card-nested border border-border p-3.5 rounded-lg leading-relaxed">
              {service.idealFor}
            </p>
          </div>

          {/* Warning Signs (If Applicable) */}
          {service.warningSigns && service.warningSigns.length > 0 && (
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-foreground font-semibold flex items-center gap-1.5">
                <AlertTriangle size={13} className="text-amber-400" /> Warning Signs in Production
              </span>
              <div className="grid grid-cols-1 gap-2.5">
                {service.warningSigns.map((warn, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5 text-xs space-y-1"
                  >
                    <span className="font-semibold text-foreground flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      {warn.title}
                    </span>
                    <p className="text-neutral-foreground text-[11px] leading-relaxed pl-3">
                      {warn.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5-Step Execution Process */}
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-foreground font-semibold block">
              Standardized 5-Step Execution Process
            </span>
            <div className="space-y-4 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-border">
              {service.process.map((step) => (
                <div key={step.stepNumber} className="relative flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-full bg-card border border-primary text-primary text-xs font-mono font-bold flex items-center justify-center shrink-0 z-10">
                    {step.stepNumber}
                  </div>
                  <div className="space-y-1 pt-0.5">
                    <h4 className="text-xs font-bold text-foreground tracking-tight">
                      {step.title}
                    </h4>
                    <p className="text-xs text-neutral-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Proof / System Design Spec Link */}
          {service.proofId && (
            <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">
                  Verified Architecture Blueprint
                </span>
                <p className="text-xs text-foreground font-medium">
                  See the technical architecture spec for this pattern.
                </p>
              </div>
              <Link
                to={routes.systemDesign.path}
                className="button button-outline text-xs py-1 px-2.5 gap-1 shrink-0"
              >
                View Spec <ExternalLink size={12} />
              </Link>
            </div>
          )}
        </div>

        {/* Drawer Bottom Actions */}
        <div className="pt-6 mt-8 border-t border-border flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-foreground block">
              Starting Rate
            </span>
            <span className="text-lg font-mono font-bold text-primary">
              ${service.startingPrice.toLocaleString()}
            </span>
          </div>
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary text-xs py-2 px-4 gap-1.5 font-bold"
          >
            Book This Scope <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};
