<script lang="ts">
  interface Props {
    email: string;
    variant?: 'primary' | 'subtle';
  }

  let { email, variant = 'primary' }: Props = $props();
  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        copied = false;
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }
</script>

<button
  type="button"
  onclick={copyEmail}
  aria-live="polite"
  class={variant === 'primary'
    ? 'inline-flex items-center gap-2 rounded-md bg-[var(--ink)] px-3.5 py-2 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-88 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer'
    : 'inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer'}
>
  {#if copied}
    <svg class="h-3.5 w-3.5 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
    <span>Copied {email}</span>
  {:else}
    <svg class="h-3.5 w-3.5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
    <span>Copy email</span>
  {/if}
</button>
