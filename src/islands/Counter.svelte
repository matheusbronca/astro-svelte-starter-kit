<script lang="ts">
  let counter = $state(0);
</script>

<section class="grid place-content-center size-full">
  <div class="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
    <div class="card-body">
      <h1 class="text-3xl font-bold my-5 text-center">
        Svelte + Astro boilerplate
      </h1>
      <div class=" p-8 rounded-lg border-neutral-700/40 border">
        <div class="text-base-content text-5xl text-center">
          {counter}
        </div>
        <div class="flex gap-4 px-8 py-4 items-center justify-center">
          <button class="btn btn-error text-3xl" onclick={() => counter--}
            ><span class="-mt-1">-</span></button
          >
          <button class="btn btn-success text-3xl" onclick={() => counter++}
            ><span class="-mt-1">+</span></button
          >
        </div>
      </div>
    </div>
  </div>
</section>
