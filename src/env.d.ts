// <reference types="astro/client" />
/// <reference types="@astrojs/svelte/client" />

import type { queryClient } from "@islands/state.svelte";

declare global {
  interface Window {
    queryClient: typeof queryClient;
  }
}
//
// Squelch warnings of image imports from your assets dir
declare module "$lib/assets/*" {
  var meta;
  export default meta;
}
