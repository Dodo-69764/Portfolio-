import type { Panel } from "../content";
import { RoofView } from "./RoofView";

export function PanelView({ panel }: { panel: Panel }) {
  switch (panel.kind) {
    case "request":
      return (
        <div className="p-card">
          <div className="p-req-line"><b>{panel.method}</b>{panel.path}</div>
          <dl className="p-fields">
            {panel.fields.map((field) => (
              <div key={field.label} style={{ display: "contents" }}>
                <dt>{field.label}</dt>
                <dd>{field.value}</dd>
              </div>
            ))}
          </dl>
          {panel.files ? (
            <ul className="p-files" aria-label="Attached files">
              {panel.files.map((file) => <li key={file}>{file}</li>)}
            </ul>
          ) : null}
        </div>
      );
    case "json":
      return (
        <div className="p-card">
          <div className="p-json-title">{panel.title}</div>
          <pre className="p-pre">{panel.body}</pre>
        </div>
      );
    case "log":
      return (
        <div className="p-card">
          <ul className="p-log">
            {panel.lines.map((line, index) => <li key={index} className={line.tone ?? ""}>{line.text}</li>)}
          </ul>
        </div>
      );
    case "ranked":
      return (
        <div className="p-card">
          <div className="p-query">Ranked for: {panel.query}</div>
          <ol className="p-ranked">
            {panel.items.map((item) => (
              <li key={item.title}>
                <div>
                  <div className="t">{item.title}</div>
                  <div className="s">{item.source}, match {item.score.toFixed(2)}</div>
                </div>
                <div className="price">{item.price}</div>
                <div className="bar" aria-hidden="true"><span style={{ width: `${item.score * 100}%` }} /></div>
              </li>
            ))}
          </ol>
        </div>
      );
    case "transcript":
      return (
        <div className="p-card p-transcript">
          {panel.turns.map((turn, index) => (
            <div key={index} className={`bubble ${turn.who}`}>
              {turn.text}
              {turn.gloss ? <small>{turn.gloss}</small> : null}
            </div>
          ))}
        </div>
      );
    case "verdict":
      return (
        <div className="p-card">
          <div className="p-verdict-top">
            <div className={`p-grade ${panel.tone}`}>{panel.grade}</div>
            <div className="p-conf">Confidence {panel.confidence}%</div>
          </div>
          <div className="p-meter" aria-hidden="true"><span style={{ width: `${panel.confidence}%` }} /></div>
          <div className="p-points">
            {panel.points.map((group) => (
              <div key={group.heading}>
                <h5>{group.heading}</h5>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
          {panel.footnote ? <p className="p-foot">{panel.footnote}</p> : null}
        </div>
      );
    case "stages":
      return (
        <div className="p-card">
          <ol className="p-stages">
            {panel.items.map((item) => (
              <li key={item.label} className={item.state}>
                <span className="dot" aria-hidden="true" />
                <span className="lbl">{item.label}</span>
                <span className="det">{item.id ? <b>{item.id}</b> : null}{item.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case "roof":
      return (
        <div className="p-roof">
          <RoofView layer={panel.layer} />
          <dl>
            {panel.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case "clauses":
      return (
        <ul className="p-clauses">
          {panel.items.map((item) => (
            <li key={item.clause} className={item.risk}>
              <div className="head"><b>Clause {item.clause}</b><span>{item.risk} risk</span></div>
              <q>{item.text}</q>
              <p>{item.why}</p>
            </li>
          ))}
        </ul>
      );
  }
}
