import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://elyasirankhah.github.io",
  base: "/Personal_Website",
  redirects: {
    "/research": "/publications",
    "/about": "/experience",
    "/talks": "/media",
  },
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
