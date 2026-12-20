
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  base: "/YOUR-REPOSITORY-NAME/",

  server: {
    host: "localhost",
    port: 5173,
    strictPort: true,
  },
});
