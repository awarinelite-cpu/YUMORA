<script lang="ts">
  import type { Snippet } from 'svelte';
  import { goto } from '$app/navigation';
  import { session } from '$lib/stores/auth.svelte';
  import { homeFor } from '$lib/services/auth';
  import type { Role } from '$lib/types';
  let { roles, children }: { roles: Role[]; children?: Snippet } = $props();
  const allowed = $derived(!!session.user && roles.includes(session.user.role));
  $effect(() => { if (session.ready && !session.user) goto('/login'); });
</script>
{#if !session.ready}
  <p class="p-6 text-center text-charcoal/60">Loading…</p>
{:else if allowed}
  {@render children?.()}
{:else if session.user}
  <main class="mx-auto max-w-md space-y-3 p-6 text-center">
    <h2 class="text-xl">This area isn’t available for your account</h2>
    <a class="font-semibold text-yumora" href={homeFor(session.user.role)}>Go to my home</a>
  </main>
{/if}
