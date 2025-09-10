<script lang="ts">
  import { FxReveal as Img } from "@zerodevx/svelte-img";
  import { Image } from "@unpic/svelte";
  import { twMerge as tw } from "tailwind-merge";

  function isValidURL(url: string): boolean {
    try {
      const parsedURL = new URL(url); // Parse the URL
      return !!(
        parsedURL.protocol === "http:" || parsedURL.protocol === "https:"
      );
    } catch {
      return false; // If parsing fails, it's not a valid URL
    }
  }

  const {
    src,
    layout = "fixed",
    background = "auto",
    width,
    height,
    class: classNames,
    ...rest
  } = $props();

  const isRemoteImage = isValidURL(
    typeof src === "string" ? src : src.img?.src,
  );

  const inferredHeight = isRemoteImage
    ? undefined
    : width
      ? (parseInt(width, 10) * src.img?.h) / src.img?.w
      : height;
</script>

<div
  class="relative flex items-center justify-center z-0 {tw(
    classNames,
    'size-full',
  )}"
>
  {#if isRemoteImage}
    <Image
      {src}
      {width}
      {height}
      {layout}
      {background}
      class={tw(classNames)}
      {...rest}
    />
  {:else}
    {@const ImgComponent: any = Img }
    <ImgComponent
      {src}
      {width}
      height={inferredHeight}
      class={tw(classNames)}
      {...rest}
    />
  {/if}
</div>
