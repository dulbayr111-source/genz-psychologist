import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Copy, Microscope, X } from "lucide-react";
import { researchTopics, type ResearchTopic } from "../data/research";
import { spssProcedures, type SpssProcedure } from "../data/spss";

function Syntax({ code }: { code: string }) {
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  async function copy() {
    try { await navigator.clipboard.writeText(code); setCopied("ok"); } catch { setCopied("fail"); }
  }
  return <div className="spss-syntax">
    <div><b>Syntax</b><button type="button" onClick={copy}>{copied === "ok" ? <Check size={14}/> : <Copy size={14}/>} <span aria-live="polite">{copied === "ok" ? "Хуулсан" : copied === "fail" ? "Гараар сонгож хуулна уу" : "Хуулах"}</span></button></div>
    <pre><code>{code}</code></pre>
  </div>;
}

function Procedure({ item }: { item: SpssProcedure }) {
  return <details className="theory" open>
    <summary><span><strong>{item.name}</strong><small>{item.use}</small></span><ChevronDown size={18} aria-hidden="true"/></summary>
    <div className="theory-body">
      <p className="spss-path">{item.path}</p>
      <ol>{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <p><b>Үр дүн унших:</b> {item.read}</p>
      {item.report && <p><b>Тайланд бичих:</b> {item.report}</p>}
      <Syntax code={item.syntax}/>
    </div>
  </details>;
}

export function ResearchDialog({ item, index, onClose }: { item: ResearchTopic; index: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const Icon = item.icon;
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  return <dialog ref={dialog} className="module-dialog" aria-labelledby="research-dialog-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <article className="dialog-content">
      <header className="dialog-head" style={{ "--card": item.bg, "--tone": item.tone } as CSSProperties}>
        <div className="dialog-nav"><button className="back-btn" onClick={onClose} autoFocus><ArrowLeft size={17}/> Буцах</button><button className="close-btn" aria-label="Хаах" onClick={onClose}><X size={22}/></button></div>
        <div className="dialog-kicker"><Icon size={19}/> АРГА ЗҮЙ {String(index + 1).padStart(2, "0")}</div>
        <h2 id="research-dialog-title">{item.title}</h2>
        <p>{item.intro}</p>
      </header>
      <div className="dialog-body research-body">
        {item.parts.map(part => <section key={part.title}>
          <h3>{part.title}</h3>
          {part.text && <p>{part.text}</p>}
          {part.items && <ul>{part.items.map(text => <li key={text}>{text}</li>)}</ul>}
        </section>)}
        {item.spss && <section><h3>Шинжилгээнүүд</h3><div className="spss-list">{spssProcedures.map(procedure => <Procedure key={procedure.name} item={procedure}/>)}</div></section>}
        {item.table && <div className="research-table"><table>
          <thead><tr>{item.table.head.map((cell, i) => <th key={i} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{item.table.rows.map(row => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table></div>}
        <section><h3>Жишээ</h3><p>{item.example}</p></section>
        <section><h3>Түгээмэл алдаа</h3><ul>{item.mistakes.map(text => <li key={text}>{text}</li>)}</ul></section>
        <section className="result"><p><strong>Дасгал:</strong> {item.task}</p></section>
        <button className="back-btn final-back" onClick={onClose}><ArrowLeft size={17}/> Буцах</button>
      </div>
    </article>
  </dialog>;
}

const zValues = { "90": 1.645, "95": 1.96, "99": 2.576 } as const;

function SampleSize() {
  const [population, setPopulation] = useState("2000");
  const [margin, setMargin] = useState("5");
  const [level, setLevel] = useState<keyof typeof zValues>("95");
  const size = Number(population);
  const valid = Number.isInteger(size) && size > 0;
  const base = zValues[level] ** 2 * 0.25 / (Number(margin) / 100) ** 2;
  const needed = Math.min(size, Math.ceil(base / (1 + (base - 1) / size)));
  return <section className="research-tool" aria-labelledby="sample-title">
    <h3 id="sample-title">Түүврийн хэмжээ тооцоолох</h3>
    <div className="library-filters">
      <label htmlFor="sample-population">Эх олонлогийн тоо<input id="sample-population" type="number" inputMode="numeric" min={1} step={1} value={population} onChange={e => setPopulation(e.target.value)}/></label>
      <label htmlFor="sample-margin">Алдааны хязгаар<select id="sample-margin" value={margin} onChange={e => setMargin(e.target.value)}><option value="3">±3%</option><option value="5">±5%</option><option value="10">±10%</option></select></label>
      <label htmlFor="sample-level">Итгэх түвшин<select id="sample-level" value={level} onChange={e => setLevel(e.target.value as keyof typeof zValues)}><option value="90">90%</option><option value="95">95%</option><option value="99">99%</option></select></label>
    </div>
    <div className="research-answer" aria-live="polite">{valid ? <><strong>{needed} хүн</strong><p>Энэ нь хүлээн авах бүрэн хариултын тоо. Хариулахгүй хүн гардаг тул илүү олон хүнд тараагаарай.</p></> : <p>Эх олонлогийн тоог 1-ээс дээш бүхэл тоогоор оруулна уу.</p>}</div>
    <p className="research-note">Санамсаргүй түүврээр хувь тооцох асуулгад зориулсан. Хамгийн болгоомжтой тохиолдол (p = 50%)-оор бодсон.</p>
  </section>;
}

type Goal = "two" | "many" | "relation" | "category" | "predict";
const tests = {
  category: { name: "Хи-квадрат тест", when: "Хоёр ангиллын хувьсагч холбоотой эсэхийг шалгана. Хүлээгдэх тоо 5-аас бага нүд олон бол Фишерийн нарийвчилсан тест хэрэглэнэ." },
  predict: { name: "Регрессийн шинжилгээ", when: "Нэг буюу хэд хэдэн хувьсагчаар үр дүнг таамаглана. Үр дүн тоо бол шугаман, тийм/үгүй бол логистик регресс." },
};

function pickTest(goal: Goal, paired: boolean, normal: boolean) {
  if (goal === "two") return paired
    ? normal ? { name: "Хосолсон t тест", when: "Нэг хүмүүсийн өмнөх, дараах дунджийг харьцуулна." } : { name: "Вилкоксоны тэмдэгт эрэмбийн тест", when: "Нэг хүмүүсийн хоёр хэмжилтийг эрэмбээр харьцуулна." }
    : normal ? { name: "Хамааралгүй t тест", when: "Хоёр өөр бүлгийн дунджийг харьцуулна. Хазайлт тэнцүү биш бол Уэлчийн хувилбарыг ашиглана." } : { name: "Манн–Уитнийн U тест", when: "Хоёр өөр бүлгийг эрэмбээр харьцуулна." };
  if (goal === "many") return paired
    ? normal ? { name: "Давтан хэмжилтийн ANOVA", when: "Нэг хүмүүсийн гурав ба түүнээс олон хэмжилтийг харьцуулна." } : { name: "Фридманы тест", when: "Нэг хүмүүсийн гурав ба түүнээс олон хэмжилтийг эрэмбээр харьцуулна." }
    : normal ? { name: "Нэг хүчин зүйлийн ANOVA", when: "Гурав ба түүнээс олон бүлгийн дунджийг харьцуулна. Аль бүлэг ялгаатайг post hoc тестээр олно." } : { name: "Крускал–Уоллисын тест", when: "Гурав ба түүнээс олон бүлгийг эрэмбээр харьцуулна." };
  if (goal === "relation") return normal
    ? { name: "Пирсоны корреляци (r)", when: "Хоёр тоон хувьсагчийн шулуун холбоог хэмжинэ." } : { name: "Спирмений корреляци (ρ)", when: "Эрэмбийн эсвэл хэвийн бус хоёр хувьсагчийн холбоог хэмжинэ." };
  return tests[goal];
}

function TestChooser() {
  const [goal, setGoal] = useState<Goal>("two");
  const [paired, setPaired] = useState(false);
  const [normal, setNormal] = useState(true);
  const result = pickTest(goal, paired, normal);
  const spss = spssProcedures.find(item => item.name === result.name);
  return <section className="research-tool" aria-labelledby="chooser-title">
    <h3 id="chooser-title">Ямар статистик тест сонгох вэ?</h3>
    <div className="library-filters">
      <label htmlFor="test-goal">Юу хийх вэ?<select id="test-goal" value={goal} onChange={e => setGoal(e.target.value as Goal)}><option value="two">2 бүлэг, хэмжилт харьцуулах</option><option value="many">3+ бүлэг, хэмжилт харьцуулах</option><option value="relation">2 тоон хувьсагчийн холбоо</option><option value="category">2 ангиллын хувьсагчийн холбоо</option><option value="predict">Үр дүнг таамаглах</option></select></label>
      {(goal === "two" || goal === "many") && <label htmlFor="test-paired">Оролцогчид<select id="test-paired" value={paired ? "same" : "different"} onChange={e => setPaired(e.target.value === "same")}><option value="different">Өөр хүмүүс</option><option value="same">Нэг хүмүүс</option></select></label>}
      {goal !== "category" && goal !== "predict" && <label htmlFor="test-normal">Тархалт<select id="test-normal" value={normal ? "yes" : "no"} onChange={e => setNormal(e.target.value === "yes")}><option value="yes">Хэвийн</option><option value="no">Хэвийн бус, эрэмбийн</option></select></label>}
    </div>
    <div className="research-answer" aria-live="polite"><strong>{result.name}</strong><p>{result.when}</p>{spss && <p><b>SPSS дээр:</b> {spss.path}</p>}</div>
    <p className="research-note">Энэ бол эхний чиглүүлэг. Тестийн нөхцөлүүдийг шалгаж, удирдагч багшаараа батлуулаарай.</p>
  </section>;
}

export function Research() {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const close = () => { setOpen(null); requestAnimationFrame(() => opener.current?.focus({ preventScroll: true })); };
  return <section className="modules research wrap" id="research" aria-labelledby="research-title">
    <div className="section-head">
      <div className="section-label"><span className="eyebrow"><Microscope size={14}/> СУРАЛЦАГЧ СУДЛААЧДАД</span><span className="module-count">{researchTopics.length} СЭДЭВ</span></div>
      <h2 id="research-title">Судалгааны арга зүй</h2>
      <p>Курсын болон дипломын ажлаа сэдвээс тайлан хүртэл алхам алхмаар хийж сураарай.</p>
    </div>
    <div className="module-grid">{researchTopics.map(({ title, icon: Icon, bg, tone, desc }, i) => <button key={title} className="module-card" aria-haspopup="dialog" style={{ "--card": bg, "--tone": tone } as CSSProperties} onClick={e => { opener.current = e.currentTarget; setOpen(i); }}>
      <span className="card-top"><span className="module-icon"><Icon size={23}/></span><span className="card-number">АРГА ЗҮЙ {String(i + 1).padStart(2, "0")}</span></span>
      <span className="card-title">{title}</span><span className="card-desc">{desc}</span>
      <span className="card-action">Сэдэв нээх <ArrowRight size={16}/></span>
    </button>)}</div>
    <div className="research-tools" id="research-tools"><SampleSize/><TestChooser/></div>
    {open !== null && <ResearchDialog key={open} item={researchTopics[open]} index={open} onClose={close}/>}
  </section>;
}
