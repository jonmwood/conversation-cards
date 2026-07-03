import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so assets resolve on any host/path: the GitHub Pages subpath
// (jonmwood.github.io/Converse/) and the custom domain (converse.thelongview.tv).
export default defineConfig({
  plugins: [react()],
  base: "./",
});
