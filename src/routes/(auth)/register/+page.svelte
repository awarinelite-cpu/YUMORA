<script lang="ts">
  import { goto } from '$app/navigation';
  import { register, friendly, homeFor } from '$lib/services/auth';
  let name = $state(''), email = $state(''), phone = $state(''), password = $state(''), confirm = $state(''), err = $state(''), busy = $state(false);
  const field = 'w-full rounded-2xl border border-peach bg-white p-3 min-h-12';
  async function submit() {
    err = '';
    if (!name.trim() || !email || !phone.trim()) { err = 'Please fill in all fields.'; return; }
    if (password.length < 6) { err = 'Password must be at least 6 characters.'; return; }
    if (password !== confirm) { err = 'Passwords don’t match.'; return; }
    busy = true;
    try { goto(homeFor(await register(name.trim(), email, phone.trim(), password))); } catch (e) { err = friendly(e); } finally { busy = false; }
  }
</script>
<main class="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-3 p-6">
  <h1 class="text-3xl text-yumora">Create your account</h1>
  <label class="text-sm">Full name<input class={field} autocomplete="name" bind:value={name} /></label>
  <label class="text-sm">Email<input class={field} type="email" autocomplete="email" bind:value={email} /></label>
  <label class="text-sm">Phone number<input class={field} type="tel" autocomplete="tel" bind:value={phone} /></label>
  <label class="text-sm">Password<input class={field} type="password" autocomplete="new-password" bind:value={password} /></label>
  <label class="text-sm">Confirm password<input class={field} type="password" autocomplete="new-password" bind:value={confirm} /></label>
  {#if err}<p class="text-sm text-red-700" role="alert">{err}</p>{/if}
  <button class="min-h-12 rounded-2xl bg-yumora font-semibold text-white disabled:opacity-60" disabled={busy} onclick={submit}>{busy ? 'Creating account…' : 'Register'}</button>
  <p class="text-center text-sm">Already have an account? <a class="font-semibold text-yumora" href="/login">Log in</a></p>
</main>
