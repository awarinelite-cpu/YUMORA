<script lang="ts">
  import { goto } from '$app/navigation';
  import { login, loginWithGoogle, resetPassword, friendly, homeFor } from '$lib/services/auth';
  let email = $state(''), password = $state(''), msg = $state(''), err = $state(''), busy = $state(false);
  const field = 'w-full rounded-2xl border border-peach bg-white p-3 min-h-12';
  async function run(fn: () => Promise<any>) {
    err = ''; msg = ''; busy = true;
    try { const role = await fn(); if (role) goto(homeFor(role)); } catch (e) { err = friendly(e); } finally { busy = false; }
  }
  async function forgot() {
    if (!email) { err = 'Enter your email above first.'; return; }
    await run(async () => { await resetPassword(email); msg = 'Check your inbox for a reset link.'; });
  }
</script>
<main class="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-3 p-6">
  <h1 class="text-3xl text-yumora">Welcome back!</h1>
  <p class="text-charcoal/70">Log in to order your favourite meals.</p>
  <label class="text-sm">Email<input class={field} type="email" autocomplete="email" bind:value={email} /></label>
  <label class="text-sm">Password<input class={field} type="password" autocomplete="current-password" bind:value={password} /></label>
  {#if err}<p class="text-sm text-red-700" role="alert">{err}</p>{/if}
  {#if msg}<p class="text-sm text-forest" role="status">{msg}</p>{/if}
  <button class="min-h-12 rounded-2xl bg-yumora font-semibold text-white disabled:opacity-60" disabled={busy} onclick={() => run(() => login(email, password))}>{busy ? 'Please wait…' : 'Log in'}</button>
  <button class="min-h-12 rounded-2xl bg-peach font-semibold text-yumora" disabled={busy} onclick={() => run(loginWithGoogle)}>Continue with Google</button>
  <button class="text-sm text-yumora" onclick={forgot}>Forgot password?</button>
  <p class="text-center text-sm">New here? <a class="font-semibold text-yumora" href="/register">Create an account</a></p>
  <a class="text-center text-sm text-charcoal/60" href="/home">Just browsing? Explore food</a>
</main>
