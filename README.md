# Z үеийн сэтгэл зүйч

> Сайтын үндсэн хаягт `app/index.html` доторх **Generation Z Psychologist** апп нээгдэнэ. Энэ React сайт `/old/` хаяг дээр байрлана. Угсрах алхмыг `.github/workflows/deploy.yml` хийнэ.

Их сургуулийн оюутнуудад зориулсан сэтгэл зүйн вэб апп: 12 модуль, өдрийн сэтгэл санаа, 100 ном, 100 кино.
React, TypeScript, Vite ашигласан. Сервер шаардахгүй.

## GitHub Pages дээр ажиллуулах

1. GitHub дээр **New repository** дарж, шинэ **Public** репо үүсгэнэ.
2. **Settings → Pages → Build and deployment → Source** хэсэгт **GitHub Actions** сонгоно.
3. Энэ хавтасны доторх бүх файлыг `.github` хавтастай нь хамт `main` салбарт оруулна.
4. **Actions** таб дээр ногоон тэмдэг гармагц сайт `https://<нэр>.github.io/<репо>/` хаягт нээгдэнэ.

Дараа нь `main` салбарт орсон өөрчлөлт бүр автоматаар нийтлэгдэнэ.
2-р алхмыг хожуу хийсэн бол **Actions → Deploy to GitHub Pages → Run workflow** дарна.

## Командын мөрөөс оруулах

```bash
git init -b main
git add .
git commit -m "Z үеийн сэтгэл зүйч"
git remote add origin https://github.com/<нэр>/<репо>.git
git push -u origin main
```

## Компьютер дээрээ ажиллуулах

Node.js 22 суулгаад:

```bash
npm install
npm run dev
```

## Юуг хаанаас засах вэ

| Файл | Агуулга |
|---|---|
| `src/pages/modules.ts` | 12 модулийн текст, асуулт |
| `src/pages/index.tsx` | Нүүр хуудас, сэтгэл санааны хэсэг |
| `src/data/theories/` | Модуль бүрийн онолууд (`m01.ts` – `m12.ts`) |
| `src/data/study.ts` | Сурах хөтөлбөрийн нээлттэй хэсэг. Гишүүний агуулгыг энд бүү оруул |
| `sw.template.js`, `src/lib/install.ts` | Утсандаа суулгах, интернэтгүй ажиллах |
| `src/data/papers.ts` | Судалгааны өгүүллийн монгол тойм |
| `src/data/research.ts` | Судалгааны арга зүйн 10 сэдэв |
| `src/data/books.ts` | 100 ном |
| `src/data/films.ts` | 100 кино |
| `src/data/assistant.ts` | «Аппын туслах»-ын түлхүүр үг, хариулт |
| `src/styles.css` | Өнгө, загвар |

## Дэлхийн мэдээ ба утасны мэдэгдэл

`scripts/news.mjs` нь RSS-ээс мэдээний гарчиг, холбоосыг 3 цаг тутам татна. Эх сурвалжаа тэр файлын `FEEDS` хэсгээс өөрчилнө.

Өглөө бүрийн тоймыг Telegram-аар явуулах бол:

1. Telegram дээр **@BotFather**-т `/newbot` бичиж бот үүсгэнэ.
2. Нийтийн суваг (Channel) үүсгэж, ботоо админ болгоно.
3. GitHub репо → **Settings → Secrets and variables → Actions → New repository secret** хэсэгт хоёр нууц нэмнэ:
   - `TELEGRAM_BOT_TOKEN`: BotFather-ийн өгсөн токен
   - `TELEGRAM_CHAT_ID`: сувгийн нэр, жишээ нь `@genz_psychology`
4. `src/components/news.tsx` доторх `TELEGRAM_URL`-д сувгийн холбоосоо бичнэ.
5. **Actions → Deploy to GitHub Pages → Run workflow** дээр «Telegram руу тоймыг одоо илгээх»-ийг сонгож туршина.

Токеноо кодод эсвэл чатад хэзээ ч бүү бич.
Репод 60 хоног өөрчлөлт ороогүй бол GitHub хуваарьт ажлыг зогсооно. **Actions** таб дээрээс дахин асаана.

## Нэвтрэх хэсгийг асаах (Firebase)

1. [console.firebase.google.com](https://console.firebase.google.com) дээр төсөл үүсгэнэ.
2. **Authentication → Sign-in method** хэсэгт **Email/Password** ба **Google**-ийг асаана.
3. **Authentication → Settings → Authorized domains** хэсэгт сайтын хаягаа (`<нэр>.github.io`) нэмнэ.
4. **Project settings → Your apps → Web** апп үүсгэж, гарсан `firebaseConfig`-ийн утгуудыг `src/data/firebase.ts`-д хуулна.

Service account-ийн түлхүүр (JSON файл) бол нууц. Түүнийг кодод хэзээ ч бүү оруул.
