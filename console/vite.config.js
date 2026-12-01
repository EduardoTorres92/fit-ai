import { defineConfig } from "vite";

export default defineConfig({
  base: "/console/",
  build: { target: "es2022", outDir: "dist", emptyOutDir: true },
  server: {
    port: 5174,
    proxy: {
      "/api": { target: "http://127.0.0.1:3000", changeOrigin: true },
      "/assets": { target: "http://127.0.0.1:3000", changeOrigin: true },
    },
  },
});