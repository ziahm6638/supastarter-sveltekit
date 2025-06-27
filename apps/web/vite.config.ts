import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [sveltekit()],
  test: {
    include: ["src/**/*.{test,spec}.{js,ts}"],
  },
  server: {
    fs: {
      allow: ["./content/"],
    },
  },
  build: {
    rollupOptions: {
      external: ["@node-rs/argon2", "@node-rs/bcrypt"],
    },
  },
  envPrefix: "PUBLIC",
});
