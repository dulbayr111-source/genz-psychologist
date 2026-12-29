import { ArrowUpRight, ChevronDown } from "lucide-react";
import { countTheories } from "../data/theories";
import type { TheorySet } from "../data/theories/types";

export function Theories({ set }: { set: TheorySet }) {
  return <section className="theories" aria-labelledby="theories-title">
    <h3 id="theories-title">{set.heading} ({countTheories(set)})</h3>
    <p>{set.intro}</p>
    {set.groups.map((group, i) => <div className="theory-group" key={i}>
      {group.title && <h4>{group.title}</h4>}
      {group.question && <p>{group.question}</p>}
      {group.theories.map(theory => <details className="theory" open key={theory.name}>
        <summary><span><strong>{theory.name}</strong><small>{theory.author}</small></span><ChevronDown size={18} aria-hidden="true"/></summary>
        <div className="theory-body">
          <p className="theory-idea">{theory.idea}</p>
          {theory.full.map(text => <p key={text}>{text}</p>)}
          <h5>Үндсэн ойлголт</h5>
          <ul>{theory.points.map(point => <li key={point}>{point}</li>)}</ul>
          <p><b>Оюутны жишээ:</b> {theory.example}</p>
          <p><b>Яаж ашиглах вэ:</b> {theory.apply}</p>
          <p><b>Хязгаарлалт:</b> {theory.limit}</p>
          <p className="theory-source">{theory.source}{theory.url && <> <a href={theory.url} target="_blank" rel="noreferrer">Эх сурвалж <ArrowUpRight size={12} aria-hidden="true"/></a></>}</p>
        </div>
      </details>)}
    </div>)}
  </section>;
}
