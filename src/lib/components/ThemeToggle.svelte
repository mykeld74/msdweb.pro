<script lang="ts">
	import { resolve } from '$app/paths';

	function toggle() {
		const root = document.documentElement;
		const isDark = root.dataset.theme
			? root.dataset.theme === 'dark'
			: matchMedia('(prefers-color-scheme: dark)').matches;
		const next = isDark ? 'light' : 'dark';
		root.dataset.theme = next;
		document.cookie = `theme=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
		// Safari expires script-set cookies after 7 days, so have the server set it too.
		fetch(resolve('/theme'), { method: 'POST', body: next }).catch(() => {});
	}
</script>

<button type="button" class="themeToggle" aria-label="Switch light or dark theme" onclick={toggle}>
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.75" />
		<path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
	</svg>
</button>

<style>
	.themeToggle {
		display: inline-grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: transparent;
		color: var(--text);
		cursor: pointer;
	}

	svg {
		width: 1.25rem;
		height: 1.25rem;
	}
</style>
