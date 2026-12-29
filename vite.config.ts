import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" — GitHub Pages дээр репогийн нэр ямар ч байсан ажиллана.
export default defineConfig({ base: "./", plugins: [react()], build: { rollupOptions: { output: { chunkFileNames: "assets/chunk-[hash].js" } } } });
