import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3005",
        secure: false,
      },
    },
  },
  plugins: [react()],
  esbuild: {
    jsxInject: `import React from 'react'`,
  },
  resolve: {
    alias: {
      // "@": path.resolve(__dirname, "/src"),
    },
    extensions: [".ts", ".tsx", ".js", ".jsx", ".json"],
  },
});
