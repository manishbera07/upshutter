import { BarChart3, Building2, PanelsTopLeft, Workflow } from "lucide-react";

const outputs = [
  { className: "workflow-node--channel", title: "Digital channels", detail: "Customer experiences", Icon: PanelsTopLeft },
  { className: "workflow-node--automation", title: "Automated workflows", detail: "Connected operations", Icon: Workflow },
  { className: "workflow-node--insight", title: "Data & insight", detail: "Informed decisions", Icon: BarChart3 },
];

export function BusinessWorkflow() {
  return (
    <figure className="business-workflow" aria-labelledby="workflow-title">
      <figcaption className="business-workflow__header">
        <div>
          <span className="business-workflow__eyebrow">Digital transformation</span>
          <h2 id="workflow-title">Business, connected.</h2>
        </div>
        <span className="business-workflow__status"><i />WORKFLOW MODEL</span>
      </figcaption>
      <div className="business-workflow__canvas">
        <svg className="business-workflow__connectors" viewBox="0 0 500 254" preserveAspectRatio="none" aria-hidden="true">
          <path d="M151 127H164M336 127H342V37H349M342 127H349M342 127V217H349" />
          <circle cx="342" cy="127" r="3" />
        </svg>
        <article className="workflow-node workflow-node--source">
          <span className="workflow-node__icon"><Building2 size={18} strokeWidth={1.6} /></span>
          <span className="workflow-node__label">BUSINESS INPUT</span>
          <h3>Business needs</h3>
        </article>
        <article className="workflow-node workflow-node--core">
          <span className="workflow-node__icon"><PanelsTopLeft size={18} strokeWidth={1.6} /></span>
          <span className="workflow-node__label">CONNECTED CORE</span>
          <h3>People · process · technology</h3>
        </article>
        {outputs.map(({ className, title, detail, Icon }) => (
          <article className={`workflow-node workflow-node--output ${className}`} key={title}>
            <span className="workflow-node__icon"><Icon size={16} strokeWidth={1.6} /></span>
            <div><h3>{title}</h3><p>{detail}</p></div>
          </article>
        ))}
      </div>
      <div className="business-workflow__footer"><span>DISCOVER</span><span>CONNECT</span><span>ORCHESTRATE</span><span>IMPROVE</span></div>
    </figure>
  );
}