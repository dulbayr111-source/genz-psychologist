import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, MessageCircle, RotateCcw, Sparkles, X } from "lucide-react";
import { answer } from "../data/assistant";

type Message = { role: "assistant" | "user"; content: string };
const prompts = ["Шалгалтын түгшүүрээ яаж багасгах вэ?", "Сэтгэл хөдлөлийн оюун ухаан гэж юу вэ?", "Ажлаа хойшлуулаад байна, яах вэ?"];

export default function StudyChat() {
  const panel = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [thread, setThread] = useState<Message[]>([]);

  useEffect(() => {
    if (open && panel.current && !panel.current.open) panel.current.showModal();
  }, [open]);
  useEffect(() => {
    if (open) [...(scroll.current?.querySelectorAll(".from-user") ?? [])].pop()?.scrollIntoView({ block: "start" });
  }, [open, thread]);

  function ask(text: string) {
    const content = text.trim();
    if (!content) return;
    setThread(previous => [...previous, { role: "user", content }, { role: "assistant", content: answer(content) }]);
    setDraft("");
  }

  function submit(e: FormEvent) { e.preventDefault(); ask(draft); }

  return <>
    <button ref={launcher} className="chat-launcher" aria-haspopup="dialog" onClick={() => setOpen(true)}><MessageCircle size={20}/> Аппын туслах</button>
    {open && <dialog ref={panel} className="chat-dialog" aria-labelledby="chat-title" onClose={() => { setOpen(false); launcher.current?.focus({ preventScroll: true }); }}>
      <div className="chat-layout">
        <header className="chat-head">
          <span className="chat-mark"><Sparkles size={22}/></span>
          <div><h2 id="chat-title">Аппын туслах</h2><p>Модулиас зөвлөгөө хайгч</p></div>
          <button type="button" title="Шинэ яриа эхлүүлэх" aria-label="Шинэ яриа эхлүүлэх" disabled={!thread.length && !draft} onClick={() => { setThread([]); setDraft(""); input.current?.focus(); }}><RotateCcw size={17}/></button>
          <button type="button" aria-label="Чатыг хаах" onClick={() => panel.current?.close()} autoFocus><X size={21}/></button>
        </header>
        <div className="chat-scroll" ref={scroll} role="log" aria-label="Чатын яриа">
          <div className="chat-intro">Сайн уу! Асуултад тань тохирох модулийг олж, тайлбар, аргыг нь харуулна. Би хиймэл оюун биш, аппын 12 модулиас л хариулна. Онош тавихгүй.</div>
          {!thread.length && <div className="chat-prompts"><span>ЖИШЭЭ АСУУЛТУУД</span>{prompts.map(prompt => <button type="button" key={prompt} onClick={() => { input.current?.focus(); ask(prompt); }}>{prompt}</button>)}</div>}
          {thread.map((m, i) => <div key={i} className={`chat-message ${m.role === "user" ? "from-user" : "from-assistant"}`}><span>{m.role === "user" ? "Та" : "Аппын туслах"}</span><p>{m.content}</p></div>)}
        </div>
        <form className="chat-form" onSubmit={submit}>
          <p id="chat-privacy">Бичсэн зүйл тань хаашаа ч илгээгдэхгүй, хадгалагдахгүй.</p>
          <div className="chat-compose"><textarea ref={input} aria-label="Асуултаа бичих" aria-describedby="chat-privacy" rows={2} maxLength={700} value={draft} onChange={e => setDraft(e.target.value)} placeholder="Жишээ нь: нойр муу байна…" onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); ask(draft); } }}/><button type="submit" aria-label="Асуулт илгээх" disabled={!draft.trim()}><ArrowUp size={21}/></button></div>
        </form>
      </div>
    </dialog>}
  </>;
}
