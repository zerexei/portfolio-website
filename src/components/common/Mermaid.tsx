import { lazy, Suspense } from "react";

const Diagram = lazy(() => import("./Diagram"));

export function Mermaid({ chart }: { chart: string }) {
  return (
    <Suspense fallback={<p role="status">Loading diagram…</p>}>
      <Diagram key={chart} chart={chart} />
    </Suspense>
  );
}
