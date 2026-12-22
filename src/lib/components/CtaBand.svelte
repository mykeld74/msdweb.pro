<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site';

	let { title, text }: { title: string; text: string } = $props();
</script>

<section class="band">
	<div class="wrap inner reveal">
		<h2>{title}</h2>
		<p>{text}</p>
		<div class="actions">
			<a class="btn solid" href={resolve('/contact')}>Start a project</a>
			<a class="btn outline" href="mailto:{site.email}" rel="external">Email us</a>
		</div>
	</div>
</section>

<style>
	.band {
		padding-block: var(--sectionPad);
		background: light-dark(var(--blue), #132b47);
		color: #fff;
		text-align: center;
	}

	h2 {
		font-size: var(--step4);
		margin-bottom: 1rem;
	}

	p {
		max-width: 48ch;
		margin-inline: auto;
		font-size: var(--step2);
		line-height: 1.5;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
		margin-top: 2rem;
	}

	.solid {
		background: light-dark(#fff, #62b0ff);
		color: light-dark(var(--blueDark), #0b1a2c);
	}

	.outline {
		border-color: #fff;
	}

	.solid:hover,
	.outline:hover {
		translate: 0 -2px;
	}

	.outline:hover {
		background: #fff;
		color: var(--blueDark);
	}

	.actions :focus-visible {
		outline-color: #fff;
	}
</style>
