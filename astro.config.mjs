// @ts-check
import { defineConfig } from "astro/config";

import node from "@astrojs/node";
import svelte from "@astrojs/svelte";

import tailwindcss from "@tailwindcss/vite";
import { imagetools as sv_imagetools } from "@zerodevx/svelte-img/vite";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  vite: {
    resolve: {
      conditions: ["browser"],
    },
    plugins: [
      tailwindcss(),
      sv_imagetools({
        profiles: {
          // By default, `run` is set to 'w=480;1024;1920&format=avif;webp;jpg' (9 variants)
          run: new URLSearchParams("w=480;1024;1920&format=avif;webp;jpg"),
        },
      }),
    ],
  },
  output: "server",
  adapter: node({
    mode: "standalone",
  }),
  integrations: [svelte(), icon()],
});