<script lang="ts">
	import BrowserFrame from './BrowserFrame.svelte';
	import { projects } from '#lib/data/projects';

	const half = Math.ceil(projects.length / 2);
	const rows = [projects.slice(0, half), projects.slice(half)];

	let paused = $state(false);
</script>

<div class="showreel" class:paused>
	<div aria-hidden="true">
		{#each rows as row, r (r)}
			<div class="strip" class:reverse={r === 1}>
				<!-- two identical runs make the loop seamless -->
				{#each [0, 1] as copy (copy)}
					<div class="run">
						{#each row as project (project.slug)}
							<div class="shot"><BrowserFrame {project} eager /></div>
						{/each}
					</div>
				{/each}
			</div>
		{/each}
	</div>
	<button
		type="button"
		class="toggle"
		aria-label={paused ? 'Play motion' : 'Pause motion'}
		onclick={() => (paused = !paused)}
	>
		<svg viewBox="0 0 24 24" aria-hidden="true">
			{#if paused}
				<path d="M8 5v14l11-7z" />
			{:else}
				<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
			{/if}
		</svg>
	</button>
</div>

<style>
	.showreel {
		--gap: clamp(0.75rem, 0.25rem + 1.5vw, 1.5rem);
		overflow: hidden;
		padding-bottom: 1rem;
	}

	.strip {
		display: flex;
		width: max-content;
		padding-block: calc(var(--gap) / 2);
	}

	.run {
		display: flex;
		gap: var(--gap);
		padding-right: var(--gap);
	}

	.shot {
		width: clamp(15rem, 8rem + 22vw, 24rem);
	}

	@media (prefers-reduced-motion: no-preference) {
		.strip {
			animation: slide 70s linear infinite;
		}

		.reverse {
			animation-direction: reverse;
		}

		.paused .strip {
			animation-play-state: paused;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.toggle {
			display: none;
		}
	}

	@keyframes slide {
		to {
			translate: -50% 0;
		}
	}

	.toggle {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		margin: 0.25rem var(--gutter) 0 auto;
		border: 0;
		border-radius: var(--radius);
		background: none;
		color: var(--textFaint);
		cursor: pointer;
	}

	.toggle:hover {
		color: var(--text);
	}

	.toggle svg {
		width: 1.25rem;
		height: 1.25rem;
		fill: currentColor;
	}
</style>
