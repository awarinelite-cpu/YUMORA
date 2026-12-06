<script lang="ts">
  import '../app.css';
  import { initSession } from '$lib/stores/auth.svelte';
  let { children } = $props();
  $effect(() => initSession());
</script>
{@render children?.()}
