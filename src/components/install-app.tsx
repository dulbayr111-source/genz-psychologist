import { Download, Smartphone } from "lucide-react";
import { framed, inAppBrowser, install, platform, standalone, useInstall } from "../lib/install";

const SITE = "https://dulbayr111-source.github.io/genz-psychologist/old/";
const guides = {
  android: { title: "Android", steps: ["Сайтыг Chrome хөтчөөр нээнэ.", "Баруун дээд булангийн ⋮ цэсийг дарна.", "«Add to Home screen» эсвэл «Install app» (Суулгах)-ыг сонгоно."] },
  ios: { title: "iPhone, iPad", steps: ["Сайтыг Safari хөтчөөр нээнэ.", "Хуваалцах (Share) товч буюу дээшээ сумтай дөрвөлжинг дарна.", "«Add to Home Screen»-ийг сонгоод «Add» дарна."] },
};

export function InstallApp() {
  const { ready, installed } = useInstall();
  if (standalone) return null;
  const shown = platform === "desktop" ? [guides.android, guides.ios] : [guides[platform]];
  return <section className="install wrap" id="install" aria-labelledby="install-title">
    <div>
      <span className="eyebrow"><Smartphone size={14}/> УТАСНЫ АПП</span>
      <h2 id="install-title">Утсандаа суулгаарай</h2>
      <p>Дэлгэцэн дээрээс нэг даралтаар нээгдэнэ. Модуль, онол, арга зүй интернэтгүй үед ч уншигдана. Апп дэлгүүр хэрэггүй, үнэгүй.</p>
      {installed ? <p className="install-done" role="status">Суулгалаа. Одоо үндсэн дэлгэцээсээ нээгээрэй.</p>
        : ready && <button className="install-button" onClick={() => void install()}><Download size={18} aria-hidden="true"/> Апп суулгах</button>}
      {inAppBrowser && <p className="install-warning">Та Facebook, Instagram дотроос нээсэн байна. Эндээс суулгах боломжгүй тул цэснээс нь «Open in browser»-ийг сонгоорой.</p>}
      {(framed || platform === "desktop") && !installed && <p>Утсаараа энэ хаягийг нээнэ: <a href={SITE} target="_blank" rel="noreferrer">{SITE.replace("https://", "")}</a></p>}
    </div>
    {!installed && <div className="install-guides">{shown.map(({ title, steps }) => <div key={title}><h3>{title}</h3><ol>{steps.map(step => <li key={step}>{step}</li>)}</ol></div>)}</div>}
  </section>;
}
