import React, { useState, useRef, useEffect } from 'react';
import { SERVICES, ServiceItem } from '../../data/services';
import {
  ArrowRight,
  Loader2,
  MessageSquare,
  ChevronRight,
  X,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// Scoring — pure client-side keyword matching across all service text fields
// ---------------------------------------------------------------------------

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'shall', 'can', 'to', 'of', 'in', 'on',
  'at', 'by', 'for', 'with', 'from', 'up', 'about', 'and', 'but',
  'or', 'nor', 'so', 'yet', 'both', 'that', 'this', 'it', 'its',
  'my', 'our', 'your', 'their', 'we', 'i', 'he', 'she', 'they',
  'not', 'no', 'very', 'just', 'too', 'also', 'how', 'what', 'when',
  'where', 'why', 'who', 'which', 'get', 'got', 'keep', 'make',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOP_WORDS.has(t));
}

interface ScoredService {
  service: ServiceItem;
  score: number;
  matchedOn: string; // the sentence that best explains the match
}

function scoreServices(query: string): ScoredService[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  return SERVICES.map((s) => {
    // Build a corpus of all searchable text with weights
    const corpus: { text: string; weight: number }[] = [
      { text: s.title, weight: 4 },
      { text: s.idealFor, weight: 3 },
      ...s.deliverables.map((d) => ({ text: d, weight: 2 })),
      ...(s.warningSigns ?? []).flatMap((w) => [
        { text: w.title, weight: 2.5 },
        { text: w.description, weight: 1.5 },
      ]),
    ];

    let score = 0;
    let bestMatch = s.idealFor;
    let bestMatchScore = 0;

    for (const { text, weight } of corpus) {
      const bodyTokens = tokenize(text);
      const matches = tokens.filter((t) => bodyTokens.some((b) => b.includes(t) || t.includes(b)));
      const hit = matches.length * weight;
      score += hit;
      if (hit > bestMatchScore) {
        bestMatchScore = hit;
        bestMatch = text;
      }
    }

    return { service: s, score, matchedOn: bestMatch };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
interface ServiceFinderProps {
  onOpenDrawer: (service: ServiceItem) => void;
  calendlyUrl: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export const ServiceFinder: React.FC<ServiceFinderProps> = ({ onOpenDrawer, calendlyUrl }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ScoredService[] | null>(null);
  const [thinking, setThinking] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || thinking) return;

    setThinking(true);
    setResults(null);

    // Simulate a brief "thinking" delay so it feels deliberate
    setTimeout(() => {
      const scored = scoreServices(query.trim());
      setResults(scored);
      setThinking(false);
    }, 600);
  };

  const handleClear = () => {
    setQuery('');
    setResults(null);
    textareaRef.current?.focus();
  };

  const examplePrompts = [
    'My API keeps sending duplicate webhooks',
    'Users are getting charged but losing access',
    'My site is slow and I don\'t know why',
    'Need a client portal with login',
  ];

  return (
    <div className="card p-6 space-y-5 border-border">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
          <MessageSquare size={15} className="text-primary" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-foreground">Describe your problem</h2>
          <p className="text-[11px] text-neutral-foreground mt-0.5">
            Tell me what's broken or slowing you down — I'll point you to the right scope.
          </p>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="e.g. My Stripe webhooks are firing twice on every payment, causing duplicate orders in the database..."
            rows={2}
            className="w-full resize-none bg-card-nested border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-neutral-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors leading-relaxed"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute top-2.5 right-2.5 text-neutral-foreground hover:text-foreground transition-colors p-1 rounded cursor-pointer"
              aria-label="Clear"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Example Prompts */}
        {!query && !results && (
          <div className="flex flex-wrap gap-1.5">
            {examplePrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => setQuery(prompt)}
                className="text-[11px] text-neutral-foreground hover:text-foreground border border-border hover:border-primary/40 bg-card-nested hover:bg-card px-2.5 py-1 rounded-md transition-all cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] text-neutral-foreground">
            Press <kbd className="font-mono bg-card-nested border border-border px-1 py-0.5 rounded text-[9px]">↵ Enter</kbd> to match
          </p>
          <button
            type="submit"
            disabled={!query.trim() || thinking}
            className="button button-primary text-xs py-1.5 px-4 gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            {thinking ? (
              <>
                <Loader2 size={12} className="animate-spin" />
                Matching…
              </>
            ) : (
              <>
                Find Service <ArrowRight size={12} />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Results */}
      {results !== null && (
        <div className="pt-1 space-y-3 border-t border-border">
          {results.length === 0 ? (
            <p className="text-xs text-neutral-foreground py-2">
              No clear match found. Try describing a specific symptom — like "slow API" or "duplicate webhooks".
            </p>
          ) : (
            <>
              <p className="text-[11px] text-neutral-foreground font-medium">
                {results.length === 1 ? '1 scope matched' : `Top ${results.length} scopes matched`} · ordered by relevance
              </p>
              <div className="space-y-2.5">
                {results.map(({ service, matchedOn }, idx) => (
                  <div
                    key={service.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-card-nested border border-border hover:border-primary/30 transition-colors group"
                  >
                    {/* Info */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-xs font-bold text-foreground leading-snug">
                          {service.title}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-primary shrink-0">
                          From ${service.startingPrice.toLocaleString()}
                          {service.isRecurring && <span className="font-normal text-neutral-foreground">/mo</span>}
                        </span>
                      </div>
                      {/* Matched reason — quoted from the service data */}
                      <blockquote className="text-[11px] text-neutral-foreground italic border-l-2 border-primary/30 pl-2 leading-snug">
                        "{matchedOn}"
                      </blockquote>
                      <span className="badge badge-mono text-[9px] py-0.5">{service.turnaround}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <a
                        href={calendlyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button button-primary text-[11px] py-1 px-2.5 gap-1"
                      >
                        Book Scope <ArrowRight size={10} />
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenDrawer(service)}
                        className="text-[10px] text-neutral-foreground hover:text-primary transition-colors flex items-center gap-0.5 cursor-pointer"
                      >
                        5-Step Process <ChevronRight size={10} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
