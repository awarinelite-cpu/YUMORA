<script lang="ts">
  import { naira } from '$lib/services/pricing';
  const foods = [
    { n: 'Party Jollof Rice', v: 'Mama Titi’s Kitchen', p: 2500, e: '🍛' },
    { n: 'Margherita Pizza', v: 'Roma Bites', p: 4500, e: '🍕' },
    { n: 'Red Velvet Slice', v: 'Sweet Crumbs Bakery', p: 1800, e: '🍰' }
  ];
</script>
<main class="mx-auto max-w-md space-y-4 p-4">
  <h2 class="text-2xl">Good evening</h2>
  <p class="text-charcoal/70">What are you craving today?</p>
  {#each foods as f}
    <div class="flex items-center gap-3 rounded-card border border-peach bg-white p-3">
      <div class="grid h-16 w-16 place-items-center rounded-2xl bg-peach text-3xl">{f.e}</div>
      <div class="flex-1"><b>{f.n}</b><div class="text-sm text-charcoal/60">{f.v}</div></div>
      <span class="font-semibold text-yumora">{naira(f.p)}</span>
    </div>
  {/each}
  <p class="text-sm text-charcoal/50">Full customer UI: see prototypes/customer.html</p>
</main>
