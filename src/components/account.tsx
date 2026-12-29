import { useEffect, useRef, useState, type FormEvent } from "react";
import { LogIn, LogOut, X } from "lucide-react";
import { authReady } from "../data/firebase";
import { authMessage, deleteAccount, resetPassword, signIn, signInWithGoogle, signOut, signUp, useAccount } from "../lib/auth";

type Mode = "in" | "up" | "reset";
const titles: Record<Mode, string> = { in: "Нэвтрэх", up: "Бүртгүүлэх", reset: "Нууц үг сэргээх" };

export function AccountButton() {
  const account = useAccount();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [confirming, setConfirming] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => { if (open && dialog.current && !dialog.current.open) dialog.current.showModal(); }, [open]);

  const go = (next: Mode) => { setMode(next); setPassword(""); setError(""); setNotice(""); };
  const closed = () => { setOpen(false); go("in"); setConfirming(false); setVisible(false); opener.current?.focus({ preventScroll: true }); };
  async function run(action: () => Promise<void>, done = "") {
    if (busy) return;
    setBusy(true); setError(""); setNotice("");
    try { await action(); setPassword(""); setConfirming(false); setNotice(done); }
    catch (reason) { setError(authMessage(reason)); }
    finally { setBusy(false); }
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!authReady) return;
    const address = email.trim();
    if (mode === "in") void run(() => signIn(address, password));
    else if (mode === "up") void run(() => signUp(name.trim(), address, password), "Бүртгэл үүслээ. Имэйлээ шалгаад баталгаажуулах холбоос дээр дараарай.");
    else void run(() => resetPassword(address), "Энэ имэйл бүртгэлтэй бол сэргээх холбоос очно. Спам хавтсаа ч шалгаарай.");
  }

  const status = <div aria-live="polite">{error && <p className="account-error">{error}</p>}{notice && <p className="account-notice">{notice}</p>}</div>;
  return <>
    <button ref={opener} type="button" className="account-open" aria-haspopup="dialog" onClick={() => setOpen(true)}>
      {account ? <><span className="account-initial" aria-hidden="true">{[...account.name][0]?.toUpperCase()}</span><span className="account-name">{account.name}</span></> : <><LogIn size={16}/> Нэвтрэх</>}
    </button>
    {open && <dialog ref={dialog} className="module-dialog account-dialog" aria-labelledby="account-title" onClose={closed} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="account-body">
        <header><h2 id="account-title">{account ? "Миний бүртгэл" : titles[mode]}</h2><button type="button" className="close-btn" aria-label="Хаах" onClick={() => dialog.current?.close()}><X size={21}/></button></header>
        {account ? <>
          <dl><div><dt>Нэр</dt><dd>{account.name}</dd></div><div><dt>Имэйл</dt><dd>{account.email}</dd></div><div><dt>Баталгаажсан</dt><dd>{account.verified ? "Тийм" : "Үгүй, имэйлээ шалгана уу"}</dd></div><div><dt>Эрх</dt><dd>Үнэгүй</dd></div></dl>
          {status}
          <button type="button" className="account-submit" disabled={busy} onClick={() => run(async () => { await signOut(); setMode("in"); })}><LogOut size={17}/> Гарах</button>
          {confirming ? <div className="account-confirm"><p>Бүртгэл бүр мөсөн устаж, сэргээх боломжгүй болно.</p><button type="button" disabled={busy} onClick={() => run(deleteAccount)}>Тийм, устга</button><button type="button" onClick={() => setConfirming(false)}>Болих</button></div>
            : <button type="button" className="account-link" onClick={() => setConfirming(true)}>Бүртгэлээ устгах</button>}
        </> : <>
          {!authReady && <p className="account-notice">Нэвтрэх үйлчилгээ хараахан нээгдээгүй. Аппын бүх мэдлэгийг нэвтрэхгүйгээр үнэгүй ашиглаж болно.</p>}
          {mode !== "reset" && <><button type="button" className="account-google" disabled={busy || !authReady} onClick={() => run(signInWithGoogle)}>Google-ээр үргэлжлүүлэх</button><p className="account-or">эсвэл имэйлээр</p></>}
          <form onSubmit={submit}>
            {mode === "up" && <label htmlFor="account-name">Нэр<input id="account-name" name="name" autoComplete="name" required maxLength={60} value={name} onChange={e => setName(e.target.value)}/></label>}
            <label htmlFor="account-email">Имэйл<input id="account-email" name="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)}/></label>
            {mode !== "reset" && <label htmlFor="account-password">Нууц үг<input id="account-password" name="password" type={visible ? "text" : "password"} autoComplete={mode === "in" ? "current-password" : "new-password"} required minLength={mode === "up" ? 8 : undefined} aria-describedby={mode === "up" ? "account-hint" : undefined} value={password} onChange={e => setPassword(e.target.value)}/></label>}
            {mode === "up" && <p id="account-hint" className="account-hint">Хамгийн багадаа 8 тэмдэгт. Өөр сайтад ашигладаггүй нууц үг сонгоорой.</p>}
            {mode !== "reset" && <label className="account-check"><input type="checkbox" checked={visible} onChange={e => setVisible(e.target.checked)}/> Нууц үгээ харах</label>}
            {status}
            <button type="submit" className="account-submit" disabled={busy || !authReady}>{busy ? "Түр хүлээнэ үү…" : mode === "reset" ? "Холбоос авах" : titles[mode]}</button>
          </form>
          <div className="account-links">
            {mode === "in" && <><button type="button" className="account-link" onClick={() => go("up")}>Шинээр бүртгүүлэх</button><button type="button" className="account-link" onClick={() => go("reset")}>Нууц үгээ мартсан</button></>}
            {mode !== "in" && <button type="button" className="account-link" onClick={() => go("in")}>Нэвтрэх рүү буцах</button>}
          </div>
          <p className="account-hint">Нэр, имэйлийг тань Google-ийн Firebase үйлчилгээнд хадгална. Сэтгэл санааны сонголт, асуултын хариулт тань хадгалагдахгүй.</p>
        </>}
      </div>
    </dialog>}
  </>;
}
