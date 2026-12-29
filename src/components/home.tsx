import { ArrowRight, Building2, Check, type LucideIcon } from "lucide-react";
import { InstallApp } from "./install-app";
import { membership, organization as org } from "../data/organization";

type Entry = { id: string; label: string; hint: string; icon: LucideIcon };

export function Home({ entries }: { entries: readonly Entry[] }) {
  const facts = [
    { label: "Байгуулагдсан", value: org.founded }, { label: "Улсын бүртгэл", value: org.registration }, { label: "Хаяг", value: org.address },
    { label: "Утас", value: org.phone, href: `tel:${org.phone.replace(/[^\d+]/g, "")}` }, { label: "Имэйл", value: org.email, href: `mailto:${org.email}` },
    { label: "Facebook", value: org.facebook && "Хуудас нээх", href: org.facebook },
  ].filter(fact => fact.value);
  return <>
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <div className="about-lead">
        <span className="eyebrow"><Building2 size={14}/> БИДНИЙ ТУХАЙ</span>
        <h2 id="about-title">{org.name}</h2>
        <p>{org.lead}</p>
        {facts.length > 0 && <dl>{facts.map(({ label, value, href }) => <div key={label}><dt>{label}</dt><dd>{href ? <a href={href}>{value}</a> : value}</dd></div>)}</dl>}
      </div>
      <div className="about-points">{org.sections.map(({ title, text }) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
    </section>
    <InstallApp />
    {!membership.open && <section className="membership wrap" id="membership" aria-labelledby="membership-title">
      <div className="section-label"><h2 id="membership-title">Гишүүнчлэл</h2><span className="module-count">БЭЛТГЭЖ БАЙНА</span></div>
      <p>Гишүүнчлэл хараахан нээгдээгүй, одоогоор төлбөр авахгүй. Үндсэн мэдлэг үргэлж үнэгүй байна.</p>
      <div>
        <div><h3>Үнэгүй</h3><p className="membership-price">0₮</p><ul>{membership.free.map(text => <li key={text}><Check size={17} aria-hidden="true"/>{text}</li>)}</ul></div>
        <div className="is-member"><h3>Гишүүн</h3>{membership.price ? <p className="membership-price">{membership.price}</p> : <p>Сар бүрийн төлбөр. Үнийг дараа зарлана.</p>}<ul>{membership.member.map(text => <li key={text}><Check size={17} aria-hidden="true"/>{text}</li>)}</ul></div>
      </div>
    </section>}
    <section className="entries wrap" aria-labelledby="entries-title">
      <h2 id="entries-title">Хаанаас эхлэх вэ?</h2>
      <div>{entries.map(({ id, label, hint, icon: Icon }) => <a key={id} href={`#${id}`}><Icon size={26} aria-hidden="true"/><strong>{label}</strong><span>{hint}</span><ArrowRight size={18} aria-hidden="true"/></a>)}</div>
    </section>
  </>;
}
