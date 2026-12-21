<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '#lib/components/Seo.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import { skillGroups } from '#lib/data/services';
	import { site } from '#lib/data/site';
</script>

<Seo
	title="About"
	description="MSD Web Pros is a web design and development studio in Lakewood, Colorado, building custom sites for small businesses, churches and nonprofits."
/>

<section class="section pageHead">
	<div class="wrap headGrid">
		<div>
			<p class="eyebrow">About us</p>
			<h1>MSD Web Pros</h1>
			<p class="lead">
				A small web studio in Lakewood, Colorado. We design and build custom sites for small
				businesses, churches and nonprofits, and we stick around after launch.
			</p>
		</div>
		<div class="portrait">
			<Logo width={240} title="" />
		</div>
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

<section class="section altSection">
	<div class="wrap">
		<div class="ctaInner">
			<h2>Think we'd work well together?</h2>
			<p class="lead">
				We take on a handful of projects at a time so each one gets proper attention. If you've got
				something in mind, let's talk about it.
			</p>
			<div class="ctaActions">
				<a class="btn btnPrimary" href={resolve('/contact')}>Start a project</a>
				<a class="btn btnGhost" href={resolve('/work')}>See the work</a>
			</div>
		</div>
	</div>
</section>

<style>
	.pageHead {
		padding-block: clamp(3rem, 1.5rem + 5vw, 5.5rem) 0;
	}

	.headGrid {
		display: grid;
		gap: 2.5rem;
		align-items: center;
	}

	h1 {
		font-size: var(--step4);
		margin-bottom: 1.25rem;
	}

	.portrait {
		justify-self: center;
		max-width: 13rem;
		filter: drop-shadow(0 20px 40px rgb(0 0 0 / 0.5));
	}

	@media (min-width: 50rem) {
		.headGrid {
			grid-template-columns: 1fr auto;
		}

		.portrait {
			max-width: 15rem;
		}
	}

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
		font-family: var(--fontMono);
		font-size: var(--stepXs);
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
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
		letter-spacing: 0.04em;
		text-transform: uppercase;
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
		letter-spacing: 0.04em;
		text-transform: uppercase;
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

	/* --- cta -------------------------------------------------------------- */
	.altSection {
		background: color-mix(in oklab, var(--base800) 55%, transparent);
		border-block: 1px solid var(--border);
	}

	.ctaInner {
		max-width: var(--maxText);
	}

	.ctaInner .lead {
		margin-top: 1rem;
	}

	.ctaActions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 2rem;
	}
</style>
