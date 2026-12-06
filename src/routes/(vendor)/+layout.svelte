<script lang="ts">
  import RoleGuard from '$lib/components/common/RoleGuard.svelte';
  let { children } = $props();
</script>
<RoleGuard roles={['vendor','admin']}>{@render children?.()}</RoleGuard>
