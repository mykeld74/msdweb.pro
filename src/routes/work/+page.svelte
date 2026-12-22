<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { projects } from '#lib/data/projects';
	import CtaBand from '#lib/components/CtaBand.svelte';
</script>

<Seo
	title="Web Design Portfolio: Live Client Sites"
	description="See live websites by MSD Web Pros for churches, roofers, home services, artists, farms and nonprofits, built with tools like SvelteKit, Sanity and Stripe."
/>

<section class="pageHead">
	<div class="wrap">
		<p class="eyebrow">Selected work</p>
		<h1>{projects.length} of them, all live</h1>
		<p class="lead">
			A sample of what we have running right now — not concepts, not redesign exercises. Every one
			is live and in use, and most of them we still look after. Click through and look around;
			that's the best way to judge the work.
		</p>
	</div>
</section>

<section class="section workSection">
	<div class="wrap">
		<ul class="workGrid revealRow revealFirstRowStatic" role="list">
			{#each projects as project, i (project.slug)}
				<li class="reveal"><ProjectCard {project} priority={i < 2} /></li>
			{/each}
		</ul>
	</div>
</section>

<CtaBand
	title="Want yours on this page?"
	text="Tell us what your business does and what the site needs to accomplish. We'll tell you honestly whether we're the right fit."
/>

<style>
	.workSection {
		padding-top: clamp(2.5rem, 1.5rem + 3vw, 4rem);
	}

	.workGrid {
		display: grid;
		gap: clamp(2.5rem, 1rem + 4vw, 4rem);
		margin: 0;
		padding: 0;
	}

	.workGrid > li {
		display: flex;
	}

	/* two staggered columns: the right one sits lower */
	@media (min-width: 46rem) {
		.workGrid {
			grid-template-columns: repeat(2, 1fr);
			padding-bottom: 4rem;
		}

		.workGrid > li:nth-child(2n) {
			position: relative;
			top: 4rem;
		}
	}
</style>
