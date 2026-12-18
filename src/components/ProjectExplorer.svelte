<script lang="ts">
  import type { ProjectCategory, ProjectItem } from '../data/portfolio';

  interface Props {
    projects: ProjectItem[];
  }

  let { projects }: Props = $props();

  let activeCategory = $state<ProjectCategory>('all');
  let expandedIds = $state<string[]>([projects[0]?.id ?? '']);

  const counts = $derived({
    all: projects.length,
    backend: projects.filter((p) => p.category === 'backend').length,
    'fullstack-ui': projects.filter((p) => p.category === 'fullstack-ui').length,
  });

  const filteredProjects = $derived(
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)
  );

  const tabs: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All Work' },
    { id: 'backend', label: 'Backend & Systems' },
    { id: 'fullstack-ui', label: 'Full-Stack & UI/UX' },
  ];

  function toggleExpanded(id: string) {
    if (expandedIds.includes(id)) {
      expandedIds = expandedIds.filter((item) => item !== id);
    } else {
      expandedIds = [...expandedIds, id];
    }
  }

  const allExpanded = $derived(
    filteredProjects.length > 0 &&
      filteredProjects.every((p) => expandedIds.includes(p.id))
  );

  function toggleAll() {
    if (allExpanded) {
      expandedIds = [];
    } else {
      expandedIds = filteredProjects.map((p) => p.id);
    }
  }
</script>

<div>
  <div class="mb-6 flex flex-wrap items-center justify-between gap-3 no-print">
    <div
      role="tablist"
      aria-label="Filter projects by discipline"
      class="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-1"
    >
      {#each tabs as tab}
        {@const isActive = activeCategory === tab.id}
        <button
          type="button"
          role="tab"
          aria-selected={isActive}
          onclick={() => (activeCategory = tab.id)}
          class={isActive
            ? 'inline-flex items-center gap-1.5 rounded-md bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] shadow-xs transition-colors cursor-pointer'
            : 'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] cursor-pointer'}
        >
          <span>{tab.label}</span>
          <span class="font-mono text-[11px] tabular opacity-75">
            {counts[tab.id]}
          </span>
        </button>
      {/each}
    </div>

    <button
      type="button"
      onclick={toggleAll}
      class="font-mono text-xs text-[var(--ink-muted)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] cursor-pointer"
    >
      {allExpanded ? 'Collapse all' : 'Expand all'}
    </button>
  </div>

  <div class="divide-y divide-[var(--border)] border-y border-[var(--border)]">
    {#each filteredProjects as project (project.id)}
      {@const isOpen = expandedIds.includes(project.id)}
      <article class="py-6 transition-colors print-break-inside-avoid">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div class="min-w-0 flex-1">
            <div class="mb-1.5 flex flex-wrap items-center gap-2.5">
              <span class="font-mono text-xs tabular text-[var(--accent)]">
                {project.index}
              </span>
              <span class="text-xs text-[var(--ink-muted)]">·</span>
              <span class="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {project.categoryLabel}
              </span>
              <span class="text-xs text-[var(--ink-muted)]">·</span>
              <span class="text-xs text-[var(--ink-muted)]">{project.context}</span>
            </div>

            <h3 class="text-base font-semibold text-[var(--ink)] sm:text-lg">
              {project.title}
            </h3>

            <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {project.summary}
            </p>
          </div>

          <button
            type="button"
            onclick={() => toggleExpanded(project.id)}
            aria-expanded={isOpen}
            class="no-print inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
          >
            <span>{isOpen ? 'Hide notes' : 'Architecture & UI'}</span>
            <svg
              class={`h-3 w-3 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>

        <div class="mt-3.5 flex flex-wrap gap-1.5">
          {#each project.stack as tech}
            <span class="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
              {tech}
            </span>
          {/each}
        </div>

        {#if isOpen}
          <div class="mt-5 grid gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-3">
            <div>
              <p class="mb-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Context & Problem
              </p>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {project.problem}
              </p>
            </div>
            <div>
              <p class="mb-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Backend & Data
              </p>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {project.implementation}
              </p>
            </div>
            <div>
              <p class="mb-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Interface & UX
              </p>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {project.uiNotes}
              </p>
            </div>
          </div>
        {/if}
      </article>
    {/each}
  </div>
</div>
