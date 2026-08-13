// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  site: "https://your-site-url.vercel.app/",
  output: "static",
  integrations: [preact()],
});