import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
import proxy from './vite.config.server.proxy';

console.log(proxy);

export default defineConfig({
  plugins: [vue()],
  define: {
    process: {
      env: {},
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    port: 5173,
    proxy,
  },
});
