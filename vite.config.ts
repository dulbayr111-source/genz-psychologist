import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const publicFiles = ["favicon.svg", "icon-192.png", "icon-512.png", "icon-maskable.png", "manifest.webmanifest", "news.json"];

// Интернэтгүй ажиллах файлыг (sw.js) build бүрд шинэ жагсаалттай үүсгэнэ.
const offline = (): Plugin => ({
  name: "offline",
  apply: "build",
  enforce: "post",
  generateBundle(_, bundle) {
    // Нэвтрэх (Firebase) зэрэг тусдаа хэсгийг хэрэглэх үед нь л татна.
    const built = Object.keys(bundle).filter(name => name.startsWith("assets/") && !name.includes("chunk-")).sort();
    const files = ["./", ...[...built, ...publicFiles].map(name => `./${name}`)];
    const template = readFileSync("sw.template.js", "utf8");
    const hash = createHash("sha256").update(template).update(Object.keys(bundle).sort().join()).update(readFileSync("index.html"));
    // Мэдээ 3 цаг тутам өөрчлөгддөг. Түүнээс болж утас бүх файлыг дахин татахгүй.
    for (const name of publicFiles) if (name !== "news.json") hash.update(readFileSync(`public/${name}`));
    this.emitFile({ type: "asset", fileName: "sw.js", source: template.replace("__VERSION__", hash.digest("hex").slice(0, 10)).replace("__FILES__", JSON.stringify(files)) });
  },
});

// base: "./" — GitHub Pages дээр репогийн нэр ямар ч байсан ажиллана.
export default defineConfig({ base: "./", plugins: [react(), offline()], build: { rollupOptions: { output: { chunkFileNames: "assets/chunk-[hash].js" } } } });
