import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "motion",
              test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)/,
            },
            {
              name: "react-core",
              test: /node_modules[\\/](react-dom|react|scheduler)[\\/]/,
            },
          ],
        },
      },
    },
  },
  plugins: [react()],
});
