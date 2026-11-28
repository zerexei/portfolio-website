import React, { useState } from "react";
import { Project } from "../../data/projects";
import { systemDesigns, SystemDesignFrontmatter } from "@/content";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectGrid } from "./ProjectGrid";
import { Mermaid } from "../common/Mermaid";
import {
  Trophy,
  Cpu,
  Code2,
  ExternalLink,
  ShieldCheck,
  Maximize2,
  Minimize2,
  ArrowRight,
  GitBranch,
  Repeat,
  Radio,
  Users,
  Compass,
  Database,
  Lock,
  Server,
  Activity,
  LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import routes from "@/routes";
import { motion, AnimatePresence } from "motion/react";

interface PortfolioHubProps {
  caseStudies: Project[];
  otherProjects: Project[];
}

interface ArchitectureSpecCardProps {
  design: SystemDesignFrontmatter;
}

const SPEC_ICON_MAP: Record<string, LucideIcon> = {
  Server,
  Activity,
  Lock,
  GitBranch,
  Repeat,
  Radio,
  Users,
  Compass,
  Database,
  Cpu,
};

const ArchitectureSpecCard: React.FC<ArchitectureSpecCardProps> = ({ design }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const SpecIcon = SPEC_ICON_MAP[design.icon] || Cpu;

  return (
    <div className="card p-6 md:p-8 space-y-6 relative overflow-hidden border-border transition-all duration-300">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-border relative z-10">
        <div className="flex items-start gap-3.5">
          <div className="icon-box text-primary shrink-0 mt-0.5">
            <SpecIcon size={20} />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="badge badge-mono text-[10px] py-0.5 px-2">
                System Blueprint
              </span>
              <span className="text-[11px] font-mono text-neutral-foreground">
                slug: {design.slug}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground tracking-tight leading-snug">
              {design.title}
            </h3>
            <p className="text-neutral-foreground text-xs md:text-sm leading-relaxed max-w-2xl">
              {design.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="button button-secondary text-xs py-1.5 px-2.5 gap-1.5 cursor-pointer"
            title={isExpanded ? "Collapse Diagram View" : "Expand Diagram View"}
          >
            {isExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span className="hidden sm:inline">
              {isExpanded ? "Standard View" : "Expand Canvas"}
            </span>
          </button>
          <Link
            to={routes.systemDesignDetail.getPath(design.slug)}
            className="button button-primary text-xs py-1.5 px-3 gap-1.5 shrink-0"
          >
            Full Analysis <ExternalLink size={13} />
          </Link>
        </div>
      </div>

      {/* Mermaid Interactive Canvas */}
      <div className="space-y-2 relative z-10">
        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-foreground px-1">
          <span className="uppercase tracking-wider font-semibold flex items-center gap-1.5">
            <GitBranch size={12} className="text-primary" /> Execution Flow & Failure Boundaries
          </span>
          <span className="text-neutral-foreground/60 text-[10px]">
            SVG Render · Scroll to pan
          </span>
        </div>

        <div
          className={`w-full bg-card-nested border border-border rounded-xl p-4 md:p-6 overflow-x-auto transition-all duration-300 relative ${
            isExpanded ? "min-h-[480px]" : "max-h-[380px]"
          }`}
        >
          <Mermaid chart={design.chart} />
        </div>
      </div>

      {/* Trade-offs & Fail-Safe Mechanics */}
      <div className="space-y-3 pt-2 relative z-10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-wider text-neutral-foreground font-semibold flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-400" />
            Key Architectural Trade-offs & Fail-Safes
          </span>
          <span className="text-[10px] font-mono text-neutral-foreground/70">
            {design.tradeoffs.length} Constraints Defined
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {design.tradeoffs.map((item, i) => (
            <div
              key={i}
              className="p-3.5 bg-card/60 hover:bg-card border border-border/70 hover:border-border rounded-lg text-xs text-neutral-foreground leading-relaxed flex items-start gap-2.5 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              <span className="text-foreground/90">{item.replace(/\*\*/g, "")}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PortfolioHub: React.FC<PortfolioHubProps> = ({
  caseStudies,
  otherProjects,
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  // Curate latest architectural specs that are distinct from primary case studies (Smicos / Publish / Sentinel)
  const featuredSpecSlugs = [
    "external-api-integration-layers",
    "concurrency-safe-booking-locking",
    "realtime-chat-state-ownership-handoff",
    "multi-tenant-isolation-async-context",
    "scalable-observability-pipeline",
  ];

  const featuredDesigns = systemDesigns.filter((d) =>
    featuredSpecSlugs.includes(d.slug)
  );

  const [selectedDesignSlug, setSelectedDesignSlug] = useState<string>(
    featuredDesigns[0]?.slug || systemDesigns[0]?.slug
  );

  const tabs = [
    {
      id: "case-studies",
      label: "System Case Studies",
      icon: Trophy,
      badge: `${caseStudies.length} Deep Dives`,
    },
    {
      id: "architecture",
      label: "Latest Architecture Specs",
      icon: Cpu,
      badge: `${featuredDesigns.length} Specs`,
    },
    {
      id: "open-source",
      label: "Other Projects & Repos",
      icon: Code2,
      badge: `${otherProjects.length} Repos`,
    },
  ];

  const currentDesign =
    systemDesigns.find((d) => d.slug === selectedDesignSlug) ||
    featuredDesigns[0] ||
    systemDesigns[0];

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="space-y-2 max-w-2xl">
        <div className="text-primary font-mono text-xs uppercase tracking-widest font-semibold">
          Engineering Proof & Portfolio
        </div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Technical Proof & System Architecture
        </h2>
        <p className="text-neutral-foreground text-sm leading-relaxed">
          Explore production case studies with visual product previews, interactive system blueprints, or other shipped products and tooling.
        </p>
      </div>

      {/* Tab Controls */}
      <div className="flex flex-wrap gap-2 p-1 bg-card-nested border border-border rounded-xl w-fit relative z-10">
        {tabs.map((tab, idx) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === idx;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer z-10 ${
                isActive
                  ? "text-foreground"
                  : "text-neutral-foreground hover:text-foreground hover:bg-neutral"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activePortfolioTab"
                  className="absolute inset-0 bg-card border border-border rounded-lg z-0 shadow-xs"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <TabIcon
                size={13}
                className={`relative z-10 ${isActive ? "text-primary" : "text-neutral-foreground"}`}
              />
              <span className="relative z-10">{tab.label}</span>
              <span
                className={`text-[9px] font-mono px-1.5 py-0.5 rounded relative z-10 transition-colors duration-200 ${
                  isActive
                    ? "bg-primary-tint text-primary border border-primary-border"
                    : "bg-neutral text-neutral-foreground"
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Display */}
      <div className="min-h-80">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {/* Tab 0: System Case Studies */}
            {activeTab === 0 && (
              <div className="space-y-4">
                {caseStudies.map((project) => (
                  <FeaturedProject
                    key={project.id}
                    project={project}
                    defaultExpanded={project.id === "smicos" || project.id === "ad-sentinel"}
                  />
                ))}
              </div>
            )}

            {/* Tab 1: System Architecture Specs */}
            {activeTab === 1 && (
              <div className="space-y-5">
                {/* Horizontal Segmented Spec Switcher & Link Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-1.5 bg-card-nested border border-border rounded-xl">
                  {/* Quick Select Buttons */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5 flex-1">
                    {featuredDesigns.map((design) => {
                      const isSelected = selectedDesignSlug === design.slug;
                      const SpecIcon = SPEC_ICON_MAP[design.icon] || Cpu;

                      // Clean short title
                      const shortTitle = design.title
                        .split(":")[0]
                        .replace("Designing a ", "")
                        .replace("Designing ", "")
                        .replace("Building a ", "");

                      return (
                        <button
                          key={design.slug}
                          onClick={() => setSelectedDesignSlug(design.slug)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 border text-left cursor-pointer ${
                            isSelected
                              ? "bg-card border-border text-foreground shadow-xs font-bold"
                              : "bg-transparent border-transparent text-neutral-foreground hover:text-foreground hover:bg-card/40"
                          }`}
                        >
                          <SpecIcon
                            size={14}
                            className={isSelected ? "text-primary shrink-0" : "text-neutral-foreground shrink-0"}
                          />
                          <span className="truncate">{shortTitle}</span>
                        </button>
                      );
                    })}
                  </div>

                  <Link
                    to={routes.systemDesign.path}
                    className="text-xs font-mono font-semibold text-primary hover:underline flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-primary/20 bg-primary/5 shrink-0 transition-colors hover:bg-primary/10"
                  >
                    <span>All {systemDesigns.length} Specs</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                {/* Active Spec Card with Mermaid Diagram */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDesignSlug}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArchitectureSpecCard design={currentDesign} />
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {/* Tab 2: Other Projects & Repos */}
            {activeTab === 2 && (
              <div>
                <ProjectGrid projects={otherProjects} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
