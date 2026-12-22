<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '#lib/components/Seo.svelte';
	import Showreel from '#lib/components/Showreel.svelte';
	import BrowserFrame from '#lib/components/BrowserFrame.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { featuredProjects } from '#lib/data/projects';
	import { services, skillGroups } from '#lib/data/services';
	import { site, yearsExperience } from '#lib/data/site';

	const tools = skillGroups.flatMap((group) => group.items);
</script>

<Seo />

<section class="hero">
	<div class="wrap heroCopy">
		<p class="eyebrow">Web design &amp; development · {site.location}</p>
		<h1>
			<span class="line"><span>Websites that look</span></span>
			<span class="line"><span>like <em>your business.</em></span></span>
		</h1>
		<p class="lead">
			Fast, accessible sites for small businesses, churches and nonprofits, designed and built from
			scratch with {yearsExperience} years of client work behind them.
		</p>
		<div class="heroCtas">
			<a class="btn btnPrimary" href={resolve('/contact')}>Start a project</a>
			<a class="btn btnGhost" href={resolve('/work')}>See the work</a>
		</div>
	</div>
	<Showreel />
</section>

<section class="section" id="work">
	<div class="wrap">
		<header class="sectionHead reveal">
			<h2>Live right now</h2>
			<p class="lead">Real sites, in use by real businesses and organizations.</p>
		</header>

		<ul class="deck" role="list">
			{#each featuredProjects as project, i (project.slug)}
				<li class="slide" style="--i:{i}">
					<div class="slideText">
						<p class="sector">{project.sector}</p>
						<h3>{project.name}</h3>
						<p>{project.blurb}</p>
						<a class="btn btnGhost" href={project.url} target="_blank" rel="external noreferrer">
							Visit site <span aria-hidden="true">↗</span>
							<span class="srOnly">: {project.name} (opens in a new tab)</span>
						</a>
					</div>
					<BrowserFrame {project} />
				</li>
			{/each}
		</ul>

		<p class="sectionFoot">
			<a class="btn btnPrimary" href={resolve('/work')}>See all the work</a>
		</p>
	</div>
</section>

<section class="section altSection" id="what">
	<div class="wrap">
		<header class="sectionHead reveal">
			<h2>What we build</h2>
			<p class="lead">
				If what you need isn't here, ask anyway. We'll tell you straight if it isn't a fit.
			</p>
		</header>

		<ul class="serviceGrid revealRow revealRow4" role="list">
			{#each services as service, i (service.title)}
				<li class="serviceCard reveal">
					<span class="num" aria-hidden="true">{i + 1}</span>
					<h3>{service.title}</h3>
					<p>{service.summary}</p>
				</li>
			{/each}
		</ul>

		<p class="sectionFoot">
			<a class="btn btnGhost" href={resolve('/services')}>How we work</a>
		</p>
	</div>
</section>

<section class="section" id="stack">
	<div class="wrap intro reveal">
		<h2>Long experience, current tools</h2>
		<p>
			We've been writing for the web since {site.since}. Svelte 5 is our daily driver, on a
			foundation of plain HTML, CSS and JavaScript. We pick boring and durable where it matters,
			which is why sites we built years ago still run.
		</p>
		<ul class="tools" role="list">
			{#each tools as tool (tool)}
				<li>{tool}</li>
			{/each}
		</ul>
		<a class="btn btnGhost" href={resolve('/about')}>More about us</a>
	</div>
</section>

<CtaBand
	title="Your site could be next"
	text="Tell us about your business and what you're trying to do. We'll tell you honestly whether we can help and what it would cost."
/>

<style>
	.hero {
		background: var(--bgAlt);
		padding-bottom: 1rem;
	}

	.heroCopy {
		padding-block: clamp(3rem, 1rem + 7vw, 6.5rem) clamp(2rem, 1rem + 4vw, 4rem);
		text-align: center;
		--barInset: auto;
	}

	h1 {
		font-size: var(--stepHero);
		font-weight: 800;
		margin-bottom: 1.5rem;
	}

	h1 em {
		font-style: normal;
		color: var(--accent);
	}

	/* each headline line rises out of its own mask on load */
	.line {
		display: block;
		overflow: hidden;
		padding-bottom: 0.08em;
	}

	.line > span {
		display: block;
	}

	@media (prefers-reduced-motion: no-preference) {
		.line > span {
			animation: rise 0.8s var(--ease) both;
		}

		.line + .line > span {
			animation-delay: 0.12s;
		}
	}

	@keyframes rise {
		from {
			translate: 0 110%;
		}
	}

	.heroCopy .lead {
		max-width: 50ch;
		margin-inline: auto;
	}

	.heroCtas {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
		margin-top: 2rem;
	}

	.sectionHead {
		margin-bottom: clamp(2rem, 1rem + 3vw, 3.5rem);
		text-align: center;
	}

	.sectionHead h2,
	.intro h2 {
		font-size: var(--step4);
		margin-bottom: 0.75rem;
	}

	.sectionFoot {
		margin-top: clamp(2rem, 1rem + 2vw, 3rem);
		text-align: center;
	}

	/* --- stacking project cards ------------------------------------------ */
	.deck {
		display: grid;
		gap: clamp(1.5rem, 1rem + 4vw, 5rem);
		margin: 0;
		padding: 0;
	}

	.slide {
		display: grid;
		gap: clamp(1.5rem, 1rem + 3vw, 3.5rem);
		align-items: center;
		padding: clamp(1.25rem, 0.5rem + 3vw, 3rem);
		border: 1px solid var(--border);
		border-radius: 1.25rem;
		background: var(--surface);
		box-shadow: var(--shadowLg);
	}

	/* Each card pins a little lower than the last, so the pile stays visible.
	   Skipped on short screens, where a card would not fit. */
	@media (min-width: 60rem) and (min-height: 44rem) {
		.slide {
			position: sticky;
			top: calc(5.5rem + var(--i) * 1rem);
		}
	}

	.slideText {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.85rem;
	}

	.slideText h3 {
		font-size: var(--step3);
	}

	.slideText p {
		font-size: var(--stepSm);
		color: var(--textMuted);
	}

	.slideText .sector {
		font-weight: 700;
		color: var(--accent);
	}

	@media (min-width: 60rem) {
		.slide {
			grid-template-columns: 0.8fr 1.2fr;
		}
	}

	/* --- services -------------------------------------------------------- */
	.serviceGrid {
		display: grid;
		gap: clamp(1rem, 0.5rem + 1.5vw, 1.5rem);
		margin: 0;
		padding: 0;
	}

	.serviceCard {
		padding: clamp(1.5rem, 1rem + 1.5vw, 2.25rem);
		border-radius: var(--radiusLg);
		background: var(--surface);
	}

	.num {
		display: block;
		margin-bottom: 1.5rem;
		font-family: var(--fontDisplay);
		font-size: var(--step4);
		font-weight: 800;
		line-height: 1;
		color: var(--accent);
	}

	.serviceCard h3 {
		margin-bottom: 0.75rem;
	}

	.serviceCard p {
		font-size: var(--stepSm);
		color: var(--textMuted);
	}

	@media (min-width: 40rem) {
		.serviceGrid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 68rem) {
		.serviceGrid {
			grid-template-columns: repeat(4, 1fr);
		}
	}

	/* --- tools ----------------------------------------------------------- */
	.intro {
		text-align: center;
	}

	.intro p {
		max-width: 56ch;
		margin-inline: auto;
		color: var(--textMuted);
	}

	.tools {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem;
		max-width: 56rem;
		margin: 2.5rem auto;
		padding: 0;
	}

	.tools li {
		padding: 0.4rem 0.85rem;
		border: 1px solid var(--border);
		border-radius: var(--radiusSm);
		font-size: var(--stepSm);
		font-weight: 500;
	}
</style>
