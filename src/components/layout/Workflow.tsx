const steps = [
  ["Project review", "Tell me what you want to achieve, how things work today and what constraints matter."],
  ["Scope and estimate", "We agree on deliverables, timing, cost and how to review the work."],
  ["Development", "I build the agreed changes and share progress at milestones so you can give feedback."],
  ["Testing and review", "We check the agreed workflows, including what should happen when something goes wrong."],
  ["Deployment and handover", "I help release the changes and provide the agreed source code, setup notes and documentation."],
];

export function Workflow() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">How I work</h2>
      <p>You work directly with me, whether I’m building a product from scratch or joining your existing development team.</p>
      <ol className="border-y border-border divide-y divide-border">
        {steps.map(([title, detail], i) => (
          <li key={title} className="grid md:grid-cols-3 gap-2 py-5">
            <h3 className="font-semibold"><span className="font-mono text-primary mr-3">0{i+1}</span>{title}</h3>
            <p className="md:col-span-2">{detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
