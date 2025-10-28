import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/

const iconFiles = ["icon-16.png", "icon-32.png", "icon-48.png", "icon-128.png"];

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        contentScript: resolve(__dirname, "src/contentScript.tsx"),
        background: resolve(__dirname, "src/background.ts"),
        app: resolve(__dirname, "src/main.tsx"),
        ...iconFiles.reduce<Record<string, string>>((entries, filename) => {
          const name = filename.replace(/\.png$/, "");
          entries[name] = resolve(__dirname, `src/assets/${filename}`);
          return entries;
        }, {}),
      },
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "[name].js",
        assetFileNames: "assets/[name].[ext]",
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
});
