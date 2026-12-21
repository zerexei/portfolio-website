import { projectEmail } from "../utils/brief";
import React from 'react';
import { Hero } from '../components/layout/Hero';
import { PortfolioHub } from '../components/projects/PortfolioHub';
import { Services, Estimator } from '../components/layout/Services';
import { Workflow } from '../components/layout/Workflow';
import { Section } from '../components/common/Section';
import { resumeData } from '../data/resume';
import { Calendar, Mail } from 'lucide-react';

export const Home: React.FC = () => {
  const calendlyUrl = resumeData.calendly;

  return (
    <div className="flex flex-col">
      <Section id="hero" className="border-b border-border">
        <Hero />
      </Section>

      <Section id="services"><Services /></Section>
      <Section id="case-studies" className="bg-card/40"><PortfolioHub /></Section>
      <Section id="workflow"><Workflow /></Section>
      <Section id="estimate"><Estimator /></Section>

      <Section id="contact" className="bg-card text-center pt-16 md:pt-24">
        <div className="max-w-xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Have a project in mind?
          </h2>
          <p className="text-(--neutral-foreground) text-base md:text-lg leading-relaxed">
            Tell me what you’re building, what’s getting in the way and when you’d like to launch. We can start by email or schedule a call.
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
              <Mail size={18} className="mr-1.5" /> Email a project brief
            </a>
          </div>
          <a className="inline-block text-primary underline" href={`mailto:${resumeData.email}`}>{resumeData.email}</a>
        </div>
      </Section>
    </div>
  );
};
