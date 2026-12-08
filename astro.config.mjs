import { defineConfig } from "astro/config";

export default defineConfig({
  i18n: {
    locales: ["va", "es"],
    defaultLocale: "va",
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
