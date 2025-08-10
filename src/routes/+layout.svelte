<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { i18n } from '../translations/i18n.js';
	import type { LayoutData } from './$types.js';

	let { children, data } = $props<{ children: import('svelte').Snippet; data: LayoutData }>();

	let isInitialized = false;
	console.log('layout.sevelte', { data });

	// Immediately sync locale on client side during hydration
	// This must happen synchronously to prevent flash
	console.log({ abc: i18n.locales, isInitialized }, i18n.locale, data.locale);
	if (typeof window !== 'undefined' && !isInitialized) {
		if (data.locale) {
			if (i18n.locale !== data.locale) {
				console.log(
					'[Client] Immediate sync - setting locale from:',
					i18n.locale,
					'to:',
					data.locale
				);
				// Set the server-determined locale immediately
				// Use synchronous method to prevent delay
				i18n.setLocaleSync(data.locale);
			}
		}
		isInitialized = true;
	}

	// On client side, load additional translations (auto-discovery)
	onMount(async () => {
		// Load auto-discovered translations
		// Pass the server locale to maintain it
		await i18n.clientLoad({ initialLocale: data.locale });
	});
</script>

<div class="app">
	{@render children()}
</div>

<style>
	.app {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}
</style>
