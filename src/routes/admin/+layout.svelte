<script lang="ts">
  import RoleGuard from '$lib/components/common/RoleGuard.svelte';
  let { children } = $props();
</script>
<RoleGuard roles={['admin']}>{@render children?.()}</RoleGuard>
