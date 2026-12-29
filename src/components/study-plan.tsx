import { useState, type FormEvent } from "react";
import { CalendarPlus, Check, ChevronDown, GraduationCap, Lock, RotateCcw, Settings2 } from "lucide-react";
import { allLessons, lessons, stages, type OpenLesson, type Ref } from "../data/study";
import { buildCalendar, buildSchedule, dateLabel, today, type Plan } from "../lib/schedule";

const KEY = "genz-study-plan";
const weekdays = [[1, "Да"], [2, "Мя"], [3, "Лх"], [4, "Пү"], [5, "Ба"], [6, "Бя"], [7, "Ня"]] as const;
const ids = new Set(lessons.map(lesson => lesson.id));

function read(): Plan | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!saved || !/^\d{4}-\d\d-\d\d$/.test(saved.start) || !Array.isArray(saved.days) || !saved.days.length) return null;
    const list = (value: unknown) => Array.isArray(value) ? value.filter((id): id is string => ids.has(id)) : [];
    return { start: saved.start, days: saved.days.filter((day: unknown) => typeof day === "number" && day >= 1 && day <= 7), time: /^\d\d:\d\d$/.test(saved.time) ? saved.time : "19:00", done: list(saved.done), skip: list(saved.skip) };
  } catch { return null; }
}

export function StudyPlan({ onOpen }: { onOpen: (ref: Ref, opener: HTMLButtonElement) => void }) {
  const [plan, setPlan] = useState<Plan | null>(read);
  const [editing, setEditing] = useState(false);
  const [start, setStart] = useState(today);
  const [days, setDays] = useState<number[]>([1, 3, 5]);
  const [time, setTime] = useState("19:00");
  const [unsaved, setUnsaved] = useState(false);

  function save(next: Plan | null) {
    setPlan(next);
    try { if (next) localStorage.setItem(KEY, JSON.stringify(next)); else localStorage.removeItem(KEY); setUnsaved(false); } catch { setUnsaved(true); }
  }
  function edit() { if (plan) { setStart(today()); setDays(plan.days); setTime(plan.time); } setEditing(true); }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!days.length || !start) return;
    save({ start, days: [...days].sort(), time: time || "19:00", done: plan?.done ?? [], skip: plan?.done ?? [] });
    setEditing(false);
  }

  const done = new Set(plan?.done);
  const dates = plan ? buildSchedule(lessons, plan) : new Map<string, string>();
  const next = lessons.find(lesson => !done.has(lesson.id));
  const now = today();
  const late = lessons.filter(lesson => !done.has(lesson.id) && (dates.get(lesson.id) ?? now) < now).length;
  const last = [...dates.values()].pop();
  const percent = Math.round(done.size / lessons.length * 100);
  const toggle = (id: string) => plan && save({ ...plan, done: done.has(id) ? plan.done.filter(item => item !== id) : [...plan.done, id] });
  // Дотоод цонхонд (урьдчилж харах үед) файл татах боломжгүй.
  const canDownload = window.self === window.top;
  function download() {
    if (!plan) return;
    const url = URL.createObjectURL(new Blob([buildCalendar(lessons, dates, plan, `${location.origin}${location.pathname}#study`)], { type: "text/calendar;charset=utf-8" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: "setgel-sudlal-huvaari.ics" });
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const body = (lesson: OpenLesson) => <>
    <p>{lesson.summary}</p>
    <ul>{lesson.points.map(point => <li key={point}>{point}</li>)}</ul>
    <p><b>Даалгавар:</b> {lesson.task}</p>
    <div className="study-actions">
      {lesson.ref && <button type="button" className="study-secondary" onClick={e => onOpen(lesson.ref!, e.currentTarget)}>{lesson.ref.kind === "module" ? `Модуль ${lesson.ref.index + 1} унших` : `Арга зүй ${lesson.ref.index + 1} унших`}</button>}
      {plan && <button type="button" className="study-done" aria-pressed={done.has(lesson.id)} onClick={() => toggle(lesson.id)}><Check size={17}/> {done.has(lesson.id) ? "Дууссан" : "Дуусгалаа"}</button>}
    </div>
  </>;
  const stageOf = next ? stages.findIndex(stage => stage.weeks.some(week => week.lessons.some(lesson => lesson.id === next.id))) : -1;

  return <section className="study wrap" id="study" aria-labelledby="study-title">
    <div className="section-head">
      <div className="section-label"><span className="eyebrow"><GraduationCap size={15}/> СУРАХ ХӨТӨЛБӨР</span><span className="module-count">4 ШАТ · {allLessons.length} ХИЧЭЭЛ</span></div>
      <h2 id="study-title">Сэтгэл судлалыг үе шаттай сур</h2>
      <p>16 долоо хоногийн хөтөлбөр, хичээл бүр 30 орчим минут. Эхний долоо хоногийг үнэгүй туршаарай. Бүтэн хөтөлбөр <a href="#membership">гишүүнчлэлд</a> орно.</p>
    </div>

    {(!plan || editing) && <form className="study-setup" onSubmit={submit}>
      <h3>{plan ? "Хуваариа өөрчлөх" : "Үнэгүй 3 хичээлийнхээ хуваарийг гаргах"}</h3>
      {plan && <p>Дуусгасан хичээлүүд хэвээр үлдэж, үлдсэн нь шинэ өдрөөс хуваарилагдана.</p>}
      <div className="study-fields">
        <label htmlFor="study-start">Эхлэх өдөр<input id="study-start" type="date" required value={start} onChange={e => setStart(e.target.value)}/></label>
        <label htmlFor="study-time">Цаг<input id="study-time" type="time" required value={time} onChange={e => setTime(e.target.value)}/></label>
        <fieldset><legend>Хичээллэх гарагууд</legend><div>{weekdays.map(([day, label]) => <label key={day}><input type="checkbox" checked={days.includes(day)} onChange={() => setDays(previous => previous.includes(day) ? previous.filter(item => item !== day) : [...previous, day])}/><span>{label}</span></label>)}</div></fieldset>
      </div>
      {!days.length && <p role="alert">Дор хаяж нэг гараг сонгоорой.</p>}
      <div className="study-actions"><button type="submit" className="study-done" disabled={!days.length}>{plan ? "Хуваариа шинэчлэх" : "Хөтөлбөрөө эхлүүлэх"}</button>{plan && <button type="button" className="study-secondary" onClick={() => setEditing(false)}>Болих</button>}</div>
    </form>}

    {plan && !editing && <div className="study-now">
      <div className="study-progress"><div><strong>{done.size} / {lessons.length} үнэгүй хичээл</strong><span>{next && last ? `Дуусах өдөр: ${dateLabel(last)}` : "Туршилтын хичээл дууслаа"}</span></div><progress max={100} value={percent} aria-label="Ахиц">{percent}%</progress></div>
      {next ? <article>
        <small>{(() => { const date = dates.get(next.id); return !date ? "Дараагийн хичээл" : date === now ? "Өнөөдрийн хичээл" : `Дараагийн хичээл · ${dateLabel(date)}`; })()}</small>
        <h3>{next.title}</h3>{body(next)}
      </article> : <article><h3>Эхний долоо хоногоо дуусгалаа!</h3><p>Үлдсэн {allLessons.length - lessons.length} хичээл, шатны сорилууд <a href="#membership">гишүүнчлэлд</a> орно. Гишүүнчлэл удахгүй нээгдэнэ. Түр хооронд нь 12 модулийг үнэгүй уншаарай.</p></article>}
      {late > 1 && next && <p className="study-late">{late} хичээл хуваариасаа хоцорсон байна. Зүгээр ээ, <button type="button" className="account-link" onClick={() => save({ ...plan, start: now, skip: plan.done })}><RotateCcw size={14}/> өнөөдрөөс дахин хуваарилах</button></p>}
      <div className="study-actions">
        <button type="button" className="study-secondary" onClick={edit}><Settings2 size={16}/> Хуваарь өөрчлөх</button>
        {canDownload && next && <button type="button" className="study-secondary" onClick={download}><CalendarPlus size={16}/> Утасны календарьт нэмэх</button>}
      </div>
      <p className="account-hint">{unsaved ? "Энэ хөтөч дээр ахиц хадгалах боломжгүй байна. Хуудсыг хаавал арилна." : "Ахиц зөвхөн энэ төхөөрөмж дээр хадгалагдана."}</p>
    </div>}

    <div className="study-stages">{stages.map((stage, s) => {
      const all = stage.weeks.flatMap(week => week.lessons);
      const open = all.filter(lesson => !lesson.locked);
      const finished = open.filter(lesson => done.has(lesson.id)).length;
      const complete = open.length > 0 && finished === open.length;
      return <details key={stage.title} open={plan ? s === stageOf : undefined}>
        <summary><span className="study-number" data-done={complete || undefined}>{complete ? <Check size={19}/> : s + 1}</span><span><strong>{stage.title}</strong><small>{stage.goal}</small></span><span className="study-count">{open.length ? `${open.length} үнэгүй` : <><Lock size={14} aria-hidden="true"/> Гишүүнд</>}</span><ChevronDown size={19} aria-hidden="true"/></summary>
        <div>{stage.weeks.map((week, w) => <div className="study-week" key={week.title}>
          <h4>{s * 4 + w + 1}-р долоо хоног: {week.title}</h4>
          {week.lessons.map(lesson => lesson.locked ? <p className="study-locked" key={lesson.id}><Lock size={15} aria-hidden="true"/>{lesson.title}</p> : <details className="theory" key={lesson.id}>
            <summary><span className="study-tick" data-done={done.has(lesson.id) || undefined}>{done.has(lesson.id) && <Check size={14}/>}</span><span><strong>{lesson.title}</strong>{done.has(lesson.id) ? <small>Дууссан</small> : dates.has(lesson.id) && <small>{dateLabel(dates.get(lesson.id)!)}</small>}</span><ChevronDown size={18} aria-hidden="true"/></summary>
            <div className="theory-body">{body(lesson)}</div>
          </details>)}
        </div>)}
        <p className="study-locked"><Lock size={15} aria-hidden="true"/>Шатны сорил · {stage.quizCount} асуулт</p></div>
      </details>;
    })}</div>
  </section>;
}
