import type { OpenLesson as Lesson } from "../data/study";

// days: 1 = Даваа … 7 = Ням. skip: хуваарь шинэчлэх үед дууссан байсан хичээлүүд.
export type Plan = { start: string; days: number[]; time: string; done: string[]; skip: string[] };

const pad = (n: number) => String(n).padStart(2, "0");
export const toKey = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const parse = (key: string) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d); };
export const today = () => toKey(new Date());
const names = ["Ням", "Даваа", "Мягмар", "Лхагва", "Пүрэв", "Баасан", "Бямба"];
export const dateLabel = (key: string) => { const date = parse(key); return `${date.getMonth() + 1}-р сарын ${date.getDate()}, ${names[date.getDay()]}`; };

export function buildSchedule(lessons: readonly Lesson[], plan: Plan): Map<string, string> {
  const dates = new Map<string, string>();
  if (!plan.days.length) return dates;
  const cursor = parse(plan.start);
  for (const lesson of lessons) {
    if (plan.skip.includes(lesson.id)) continue;
    while (!plan.days.includes(cursor.getDay() || 7)) cursor.setDate(cursor.getDate() + 1);
    dates.set(lesson.id, toKey(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

const escape = (text: string) => text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
// iCalendar мөр 75 байтаас хэтрэхгүй байх ёстой.
function fold(line: string) {
  const encoder = new TextEncoder();
  let out = "", size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 74) { out += "\r\n "; size = 1; }
    out += char; size += bytes;
  }
  return out;
}
export function buildCalendar(lessons: readonly Lesson[], dates: Map<string, string>, plan: Plan, url: string) {
  const [hour, minute] = plan.time.split(":").map(Number);
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const events = lessons.filter(lesson => dates.has(lesson.id) && !plan.done.includes(lesson.id)).flatMap(lesson => [
    "BEGIN:VEVENT", `UID:genz-${lesson.id}@genz-psychologist`, `DTSTAMP:${stamp}`,
    `DTSTART:${dates.get(lesson.id)!.replace(/-/g, "")}T${pad(hour)}${pad(minute)}00`, "DURATION:PT30M",
    `SUMMARY:${escape(`Сэтгэл судлал: ${lesson.title}`)}`, `DESCRIPTION:${escape(`${lesson.summary}\nДаалгавар: ${lesson.task}\n${url}`)}`,
    "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${escape(lesson.title)}`, "TRIGGER:-PT10M", "END:VALARM", "END:VEVENT",
  ]);
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Amuulakhui//GenZ Psychologist//MN", "CALSCALE:GREGORIAN", ...events, "END:VCALENDAR", ""].map(fold).join("\r\n");
}
