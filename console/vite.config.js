import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const publicRaiz = fileURLToPath(new URL("../public", import.meta.url));

export default defineConfig({
  base: "/console/",
  /* Mesmos /assets do app (ícone, Google, hero) sem depender só do proxy em npm start */
  publicDir: publicRaiz,
  build: {
    target: "es2022",
    outDir: "dist",
    emptyOutDir: true,
    copyPublicDir: false,
  },
  server: {
    port: 5174,
    proxy: {
      "/api": { target: "http://127.0.0.1:3000", changeOrigin: true },
    },
  },
});