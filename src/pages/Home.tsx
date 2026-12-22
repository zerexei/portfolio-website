import { projectEmail } from "../utils/brief";
import React from 'react';
import { Hero } from '../components/layout/Hero';
import { PortfolioHub } from '../components/projects/PortfolioHub';
import { Services } from '../components/layout/Services';
import { Workflow } from '../components/layout/Workflow';
import { Section } from '../components/common/Section';
import { resumeData } from '../data/resume';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Mail } from 'lucide-react';

const problems = [
  {
    title: "Messages arrive twice or out of order",
    approach: "Filter out duplicates and use timestamps to keep conversations in sequence.",
    action: "Read case study",
    path: "/articles/solving-out-of-order-webhooks-smicos",
  },
  {
    title: "Queries slow down as traffic grows",
    approach: "Find where MySQL scans too many rows and tune indexes for frequent queries.",
    action: "Read article",
    path: "/articles/optimizing-mysql-indexing",
  },
  {
    title: "A third-party outage stalls customer requests",
    approach: "Save pending requests in a queue and retry them when the service recovers.",
    action: "Explore architecture",
    path: "/system-design/external-api-integration-layers",
  },
  {
    title: "Two customers book the same slot",
    approach: "Lock the slot during confirmation so only one booking can go through.",
    action: "Explore architecture",
    path: "/system-design/concurrency-safe-booking-locking",
  },
];

export const Home: React.FC = () => {
  const calendlyUrl = resumeData.calendly;

  return (
    <div className="flex flex-col [&>section:nth-of-type(odd)]:bg-card [&>section:nth-of-type(even)]:bg-background">
      <Section id="hero" className="border-b border-border">
        <Hero />
      </Section>

      <Section id="services"><Services /></Section>
      <Section id="case-studies"><PortfolioHub /></Section>
      <Section id="workflow"><Workflow /></Section>

      <Section id="insights" className="border-t border-border">
        <h2 className="text-3xl font-bold mb-6">Problems I solve</h2>
        <div className="divide-y divide-border border-y border-border">
          {problems.map(({ title, approach, action, path }) => (
            <Link key={path} to={path} className="group grid gap-2 py-5 md:grid-cols-[1fr_auto] md:items-center md:gap-6">
              <div className="space-y-1">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-neutral-foreground">{approach}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 group-hover:underline group-focus-visible:underline">
                {action}
                <ArrowUpRight size={16} aria-hidden />
              </span>
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-5 mt-5 text-sm font-semibold text-primary">
          <Link to="/articles">All articles →</Link>
          <Link to="/system-design">All system designs →</Link>
        </div>
      </Section>

      <Section id="contact" className="text-center">
        <div className="max-w-xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Tell me what you’re working on.
          </h2>
          <p className="text-(--neutral-foreground) text-base md:text-lg leading-relaxed">
            A rough idea is enough to start. Tell me what you want to change, and we can work out a first step together.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary button-lg"
            >
              <Calendar size={18} className="mr-1.5" /> Schedule a call
            </a>
            <a
              href={projectEmail()}
              className="button button-secondary button-lg"
            >
              <Mail size={18} className="mr-1.5" /> Email me
            </a>
          </div>
          <a className="inline-block text-primary underline" href={`mailto:${resumeData.email}`}>{resumeData.email}</a>
          <p className="text-sm text-neutral-foreground">Zamboanga City, Philippines · UTC+8 · Remote</p>
        </div>
      </Section>
    </div>
  );
};
