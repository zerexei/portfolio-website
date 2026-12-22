import React from 'react';
import { Link } from 'react-router-dom';
import { resumeData } from '../../data/resume';
import { Github, Linkedin, Mail, Calendar, ArrowRight } from 'lucide-react';
import routes from '@/routes';

export const Footer: React.FC = () => {
  const calendlyUrl = resumeData.calendly;

  return (
    <footer className="w-full border-t border-border bg-card py-12 md:py-16 [&_a]:rounded-sm [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-primary">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <p className="text-lg font-bold tracking-tighter">
              AD<span className="text-primary">.</span>
            </p>
            <p className="text-[var(--neutral-foreground)] text-sm max-w-sm">
              Angelo Arcillas · Product Engineer based in the Philippines
            </p>
            <div className="pt-1">
              <Link
                to={routes.resume.path}
                className="text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline inline-flex items-center gap-1"
              >
                View resume <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-6">
            <div className="flex items-center gap-5">
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary flex items-center gap-1 text-sm underline-offset-4 hover:underline focus-visible:underline"
              >
                <Calendar size={18} /> Schedule a call
              </a>
              {resumeData.upwork && (
                <a href={resumeData.upwork} target="_blank" rel="noopener noreferrer" className="text-neutral-foreground hover:text-primary focus-visible:text-primary transition-colors" aria-label="Upwork">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M18.561 3.281a3.43 3.43 0 00-3.428 3.428v3.719h-.001c-.968-1.572-2.133-3.606-2.906-5.419H8.56v5.82a2.38 2.38 0 01-2.38 2.38 2.38 2.38 0 01-2.38-2.38V3.282H0v5.82a6.199 6.199 0 006.18 6.18 6.199 6.199 0 006.18-6.18V8.349c.563 1.25 1.488 2.979 2.32 4.195l-1.63 7.625h3.832l1.01-4.718c.203.111.417.211.64.298a6.166 6.166 0 002.329.458 6.199 6.199 0 006.18-6.18v-3.32a3.43 3.43 0 00-3.428-3.429zm-.001 8.761a2.38 2.38 0 01-2.38-2.38V6.708a2.38 2.38 0 014.76 0v2.954a2.38 2.38 0 01-2.38 2.38z" />
                  </svg>
                </a>
              )}
              <a href={resumeData.github} target="_blank" rel="noopener noreferrer" className="text-neutral-foreground hover:text-primary focus-visible:text-primary transition-colors" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={resumeData.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-foreground hover:text-primary focus-visible:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${resumeData.email}`} className="text-neutral-foreground hover:text-primary focus-visible:text-primary transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
            <p className="text-[var(--neutral-foreground)] text-xs font-mono">
              © {new Date().getFullYear()} {resumeData.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
