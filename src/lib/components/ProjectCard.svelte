<script lang="ts">
	import BrowserFrame from './BrowserFrame.svelte';
	import type { Project } from '#lib/data/projects';

	let { project, priority = false }: { project: Project; priority?: boolean } = $props();
</script>

<article class="projectCard">
	<a
		class="shot"
		href={project.url}
		target="_blank"
		rel="external noreferrer"
		tabindex="-1"
		aria-hidden="true"
	>
		<BrowserFrame {project} eager={priority} />
	</a>

	<p class="sector">{project.sector}</p>
	<h3>
		<a href={project.url} target="_blank" rel="external noreferrer">
			{project.name} <span aria-hidden="true">↗</span>
			<span class="srOnly">(opens in a new tab)</span>
		</a>
	</h3>
	<p class="blurb">{project.blurb}</p>
	<p class="stack">{project.stack.join(' · ')}</p>
</article>

<style>
	.projectCard {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		width: 100%;
	}

	.shot {
		display: block;
		text-decoration: none;
		margin-bottom: 0.75rem;
		transition: translate 0.35s var(--ease);
	}

	.shot:hover {
		translate: 0 -6px;
	}

	.sector {
		font-size: var(--stepXs);
		font-weight: 700;
		color: var(--accent);
	}

	h3 {
		font-size: var(--step2);
	}

	h3 a {
		text-decoration: none;
	}

	h3 a:hover {
		color: var(--accent);
	}

	.blurb {
		font-size: var(--stepSm);
		color: var(--textMuted);
	}

	.stack {
		font-size: var(--stepXs);
		color: var(--textFaint);
	}
</style>
