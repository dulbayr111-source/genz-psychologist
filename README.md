# Z үеийн сэтгэл зүйч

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
| `src/data/research.ts` | Судалгааны арга зүйн 10 сэдэв |
| `src/data/books.ts` | 100 ном |
| `src/data/films.ts` | 100 кино |
| `src/data/assistant.ts` | «Аппын туслах»-ын түлхүүр үг, хариулт |
| `src/styles.css` | Өнгө, загвар |
