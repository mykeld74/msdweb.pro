<script lang="ts">
	import '#lib/styles/reset.css';
	import '#lib/styles/app.css';
	import Nav from '#lib/components/Nav.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Ambient from '#lib/components/Ambient.svelte';
	import { site } from '#lib/data/site';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const businessSchema = {
		'@context': 'https://schema.org',
		'@type': 'ProfessionalService',
		name: site.name,
		description: site.description,
		email: `mailto:${site.email}`,
		url: site.url,
		founder: { '@type': 'Person', name: site.owner },
		parentOrganization: { '@type': 'Organization', ...site.parent },
		address: { '@type': 'PostalAddress', addressLocality: 'Lakewood', addressRegion: 'CO' }
	};

	// Split so the literal closing tag never appears in this file, which would
	// otherwise terminate the script block early.
	const businessSchemaTag =
		'<script type="application/ld+json">' + JSON.stringify(businessSchema) + '</' + 'script>';
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html businessSchemaTag}
</svelte:head>

<a class="skipLink" href="#main">Skip to content</a>

<Ambient />

<div class="shell">
	<Nav />
	<main id="main">
		{@render children()}
	</main>
	<Footer />
</div>

<style>
	.shell {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		min-height: 100svh;
	}
</style>
