import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  flowchart: { useMaxWidth: false },
  securityLevel: 'strict',
  // Mermaid scopes these rules to its SVG. Inherited tokens follow live theme changes.
  themeCSS: `
    .node rect, .node circle, .node ellipse, .node polygon, .node path {
      fill: var(--card);
      stroke: var(--primary);
      stroke-width: 1.5px;
    }
    .node.storage path, .node.storage rect { fill: var(--primary-tint); }
    .cluster rect { fill: var(--background); stroke: var(--border); }
    .label, .label span, .label text, .nodeLabel, .cluster-label span, .edgeLabel, .edgeLabel p {
      color: var(--foreground);
      fill: var(--foreground);
    }
    .edgeLabel, .edgeLabel p { background-color: var(--card); }
    .edgeLabel rect, .labelBkg { fill: var(--card); background-color: var(--card); }
    .flowchart-link { stroke: var(--primary); }
    .marker, .marker path { fill: var(--primary); stroke: var(--primary); }
  `,
});

export default function Diagram({ chart }: { chart: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = React.useState(false);

  useEffect(() => {
    const node = container.current;
    if (!node) return;
    mermaid.run({ nodes: [node] }).then(() => {
      // Wide diagrams can start with empty space to the left of the entry point.
      const first = node.querySelector(".node");
      if (!first || !node.isConnected) return;
      const bounds = first.getBoundingClientRect();
      const frame = node.getBoundingClientRect();
      if (bounds.right > frame.right || bounds.left < frame.left) {
        node.scrollLeft += bounds.left + bounds.width / 2 - frame.left - frame.width / 2;
      }
    }).catch(() => setFailed(true));
  }, []);

  if (failed) return <pre className="overflow-x-auto">{chart}</pre>;
  return (
    <div
      ref={container}
      role="region"
      aria-label="Architecture diagram"
      tabIndex={0}
      className="mermaid max-h-[75dvh] overflow-auto bg-card rounded-xl border border-border p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&>svg]:mx-auto"
    >
      {chart}
    </div>
  );
}
