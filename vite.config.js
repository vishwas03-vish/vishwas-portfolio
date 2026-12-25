import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // three.js makes the lab chunk about 1 MB (257 KB gzipped). It only
  // loads for the 3D view, so the default 500 KB warning doesn't apply.
  build: { chunkSizeWarningLimit: 1100 },
});
