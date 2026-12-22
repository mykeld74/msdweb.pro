<script lang="ts">
	import type { Project } from '#lib/data/projects';
	import { workImage, workImageWidth, workImageHeight } from '#lib/images';

	let { project, eager = false }: { project: Project; eager?: boolean } = $props();

	const src = $derived(workImage(project.image));
	const domain = $derived(new URL(project.url).hostname.replace(/^www\./, ''));
</script>

<div class="frame">
	<div class="chrome" aria-hidden="true">
		<span class="dot"></span>
		<span class="dot"></span>
		<span class="dot"></span>
		<span class="address">{domain}</span>
	</div>
	{#if src}
		<img
			{src}
			alt=""
			width={workImageWidth}
			height={workImageHeight}
			loading={eager ? 'eager' : 'lazy'}
			decoding="async"
		/>
	{/if}
</div>

<style>
	.frame {
		overflow: hidden;
		border: 1px solid var(--border);
		border-radius: var(--radiusLg);
		background: var(--surface);
		box-shadow: var(--shadow);
	}

	.chrome {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.5rem 0.75rem;
		border-bottom: 1px solid var(--border);
	}

	.dot {
		width: 0.5rem;
		height: 0.5rem;
		flex-shrink: 0;
		border-radius: 50%;
		background: var(--borderStrong);
	}

	.address {
		min-width: 0;
		margin-left: 0.5rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: 0.75rem;
		line-height: 1.2;
		color: var(--textFaint);
	}

	img {
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		object-fit: cover;
	}
</style>
