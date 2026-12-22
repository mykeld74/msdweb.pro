<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { skillGroups } from '#lib/data/services';
	import { site } from '#lib/data/site';
</script>

<Seo
	title="About Our Denver Web Design Studio"
	description="Meet MSD Web Pros, a small Denver web design studio led by Mike Daugherty, a front-end developer since 2012. We build custom sites and stay after launch."
/>

<section class="pageHead">
	<div class="wrap">
		<p class="eyebrow">About us</p>
		<h1>A small studio, on purpose</h1>
		<p class="lead">
			MSD Web Pros designs and builds custom sites in Denver, Colorado for small businesses,
			churches and nonprofits, and sticks around after launch.
		</p>
	</div>
</section>

<section class="section">
	<div class="wrap bioGrid">
		<article class="bio prose">
			<h2>What we do</h2>
			<p>
				We build custom sites rather than reaching for a page builder, and we care about the parts
				people don't see — how fast it loads, whether a screen reader can make sense of it, whether
				it still works in three years. Several of the sites on our work page we've maintained and
				rebuilt over the better part of a decade.
			</p>

			<h2>Who you'll work with</h2>
			<p>
				Mike Daugherty has been a front-end developer since 2012. Before that he spent sixteen years
				working with troubled youth, which gave him an understanding of how people actually behave,
				a lot of patience, and the habit of solving problems with whoever is in the room.
			</p>
			<p>
				A website is a technical thing built for human beings, and we pay attention to both ends.
			</p>

			<h2>Where we fit</h2>
			<p>
				MSD Web Pros is the website-building side of
				<a href={site.parent.url} target="_blank" rel="external noreferrer">{site.parent.name}</a>.
			</p>
		</article>

		<aside class="sidebar">
			<div class="card factCard">
				<h2 class="cardTitle">At a glance</h2>
				<dl>
					<div>
						<dt>Based in</dt>
						<dd>{site.location}</dd>
					</div>
					<div>
						<dt>Building sites since</dt>
						<dd>{site.since}</dd>
					</div>
					<div>
						<dt>Daily driver</dt>
						<dd>Svelte 5 &amp; SvelteKit</dd>
					</div>
				</dl>
			</div>

			<div class="card factCard">
				<h2 class="cardTitle">Toolbox</h2>
				{#each skillGroups as group (group.label)}
					<div class="skillBlock">
						<h3>{group.label}</h3>
						<p>{group.items.join(' · ')}</p>
					</div>
				{/each}
			</div>

			<div class="card factCard">
				<h2 class="cardTitle">Find us</h2>
				<ul class="findLinks" role="list">
					<li><a href="mailto:{site.email}" rel="external">{site.email}</a></li>
					<li>
						<a href={site.parent.url} target="_blank" rel="external noreferrer">
							{site.parent.name}
						</a>
					</li>
				</ul>
			</div>
		</aside>
	</div>
</section>

<CtaBand
	title="Think we'd work well together?"
	text="We take on a handful of projects at a time so each one gets proper attention. If you've got something in mind, let's talk."
/>

<style>
	/* --- bio -------------------------------------------------------------- */
	.bioGrid {
		display: grid;
		gap: clamp(2.5rem, 1rem + 4vw, 4rem);
		align-items: start;
	}

	.bio h2 {
		font-size: var(--step3);
		margin-bottom: 1.1rem;
	}

	.bio h2 + p {
		margin-top: 0;
	}

	.bio h2:not(:first-child) {
		margin-top: 3rem;
	}

	.bio p {
		color: var(--textMuted);
	}

	/* --- sidebar ---------------------------------------------------------- */
	.sidebar {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		position: sticky;
		top: 6rem;
	}

	.factCard {
		padding: 1.5rem;
	}

	.cardTitle {
		font-size: var(--stepXs);
		font-weight: 500;
		color: var(--accent);
		margin-bottom: 1.25rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid var(--border);
	}

	.factCard dl {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		margin: 0;
	}

	.factCard dt {
		font-size: var(--stepXs);
		color: var(--textFaint);
	}

	.factCard dd {
		margin: 0.15rem 0 0;
		font-size: var(--stepSm);
		font-weight: 500;
		color: var(--text);
	}

	.skillBlock + .skillBlock {
		margin-top: 1rem;
	}

	.skillBlock h3 {
		font-size: var(--stepXs);
		font-family: var(--fontBody);
		color: var(--textFaint);
		margin-bottom: 0.2rem;
	}

	.skillBlock p {
		font-size: var(--stepSm);
		color: var(--textMuted);
		line-height: 1.5;
	}

	.findLinks {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		margin: 0;
		padding: 0;
	}

	.findLinks a {
		font-size: var(--stepSm);
		color: var(--textMuted);
		text-decoration: none;
		overflow-wrap: anywhere;
		transition: color 0.25s var(--ease);
	}

	.findLinks a:hover {
		color: var(--accentStrong);
	}

	@media (min-width: 60rem) {
		.bioGrid {
			grid-template-columns: 1.6fr 0.95fr;
		}
	}
</style>
