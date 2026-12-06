<script lang="ts">
  let { variant = 'primary', children, ...rest } = $props();
</script>
<button
  class="min-h-12 rounded-2xl px-5 font-semibold {variant === 'primary' ? 'bg-yumora text-white' : 'bg-peach text-yumora'}"
  {...rest}>{@render children?.()}</button>
