import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  securityLevel: 'strict',
  themeVariables: {
    background: '#0f172a', // slate-900 / card
    primaryColor: '#1e293b', // slate-800
    primaryTextColor: '#f8fafc', // slate-50
    lineColor: '#1976d2', // primary brand blue
    actorBorder: '#334155', // slate-700
    nodeBorder: '#334155',
    signalColor: '#1976d2',
    signalLineColor: '#1976d2',
  }
});

export default function Diagram({ chart }: { chart: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = React.useState(false);

  useEffect(() => {
    const node = container.current;
    if (!node) return;
    mermaid.run({ nodes: [node] }).catch(() => setFailed(true));
  }, []);

  if (failed) return <pre className="overflow-x-auto">{chart}</pre>;
  return (
    <div className="mermaid overflow-auto bg-card rounded-xl border border-border p-3" ref={container}>
      {chart}
    </div>
  );
}
