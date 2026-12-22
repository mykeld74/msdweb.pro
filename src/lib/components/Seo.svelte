<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/data/site';

	let {
		title,
		description = site.description,
		noindex = false
	}: { title?: string; description?: string; noindex?: boolean } = $props();

	const fullTitle = $derived(`${title ?? 'Denver Web Design for Small Businesses'} | ${site.name}`);
	const canonical = $derived(new URL(page.url.pathname, site.url).href);
	const image = new URL('/og-image.png', site.url).href;
	const imageAlt = `${site.name}: custom websites, designed and built in ${site.location}`;
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{:else}
		<link rel="canonical" href={canonical} />
	{/if}

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={imageAlt} />
</svelte:head>
