import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const publicRaiz = fileURLToPath(new URL("../public", import.meta.url));

export default defineConfig({
  base: "/coach/",
  publicDir: publicRaiz,
  build: {
    target: "es2022",
    outDir: "dist",
    emptyOutDir: true,
    copyPublicDir: false,
  },
  server: {
    port: 5175,
    proxy: {
      "/api": { target: "http://127.0.0.1:3000", changeOrigin: true },
    },
  },
});