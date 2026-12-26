import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// This single-page app runs the entry before it requests any lazy guide.
// A shared import back to that entry should not trigger a second preload in WebKit.
const entryPrefix = "assets/partner-hub-entry-";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: { output: { entryFileNames: entryPrefix + "[hash].js" } },
    modulePreload: {
      resolveDependencies(_file, dependencies, { hostType }) {
        return hostType === "js"
          ? dependencies.filter(path => !path.startsWith(entryPrefix))
          : dependencies;
      },
    },
  },
});
