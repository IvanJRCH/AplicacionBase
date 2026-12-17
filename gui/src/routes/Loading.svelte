<script>
  import { Spinner } from "flowbite-svelte";
  let { loading = $bindable(false) } = $props();

</script>

{#if loading == true}
  <div class="opacity-50 left-0 top-0 w-full h-full z-9999 fixed backdrop-blur-md bg-black-100 flex flex-col justify-center items-center">
    <Spinner class="text-center w-[300px]" type="dots" color="emerald" />
  </div>
{/if}