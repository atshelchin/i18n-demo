<script lang="ts">
	import { LanguageSwitcher } from '@shelchin/svelte-i18n';
	import { getI18n } from '../translations/i18n';

	const i18n = getI18n();

	// Demo states
	let userName = $state('World');
	let userCount = $state(42);
	let copiedCode = $state('');

	// Formatting examples
	const currentDate = new Date();
	const sampleNumber = 1234567.89;
	const price = 9999.99;

	// Code examples
	const codeExamples = {
		basic: `import { getI18n } from '@shelchin/svelte-i18n';

const i18n = getI18n();

// Use in your component
<h1>{i18n.t('welcome', { name: 'World' })}</h1>`,
		formatting: `// Date formatting
i18n.formatDate(new Date(), 'long');

// Currency formatting
i18n.formatCurrency(9999.99);

// Relative time
i18n.formatRelativeTime(-2, 'day');`,
		typescript: `// Full type safety
i18n.t('hero.title'); // ✅ Auto-complete

i18n.t('invalid.key'); // ❌ TypeScript error`
	};

	function copyCode(code: string, type: string) {
		navigator.clipboard.writeText(code);
		copiedCode = type;
		setTimeout(() => (copiedCode = ''), 2000);
	}

	// Feature cards data
	const features = [
		{ key: 'typeScript', icon: '🔒' },
		{ key: 'performance', icon: '⚡' },
		{ key: 'formatting', icon: '🎨' },
		{ key: 'ssr', icon: '🌐' },
		{ key: 'autoDiscovery', icon: '🔍' },
		{ key: 'namespaces', icon: '📦' }
	];
</script>

<div class="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
	<!-- Header -->
	<header class="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
		<div class="container mx-auto px-4 py-4">
			<nav class="flex items-center justify-between">
				<div class="flex items-center gap-2">
					<span class="text-2xl">🌍</span>
					<span
						class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl font-bold text-transparent"
					>
						@shelchin/svelte-i18n
					</span>
				</div>
				<div class="flex items-center gap-4">
					<LanguageSwitcher
						class="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium transition-colors hover:bg-gray-50"
						showLabel={true}
					/>
					<a
						href="https://github.com/atshelchin/svelte-i18n"
						class="rounded-lg p-2 transition-colors hover:bg-gray-100"
						aria-label="GitHub Repository"
					>
						<svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
							<path
								d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
							/>
						</svg>
					</a>
				</div>
			</nav>
		</div>
	</header>

	<!-- Hero Section -->
	<section class="relative overflow-hidden">
		<div class="container mx-auto px-4 py-20">
			<div class="mx-auto max-w-4xl text-center">
				<h1
					class="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-5xl font-bold text-transparent md:text-6xl"
				>
					{i18n.t('hero.title')}
				</h1>
				<p class="mb-8 text-xl text-gray-600">
					{i18n.t('hero.subtitle')}
				</p>
				<div class="flex justify-center gap-4">
					<button
						class="transform rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
					>
						{i18n.t('hero.getStarted')}
					</button>
					<a
						href="https://github.com/atshelchin/svelte-i18n"
						class="rounded-lg border border-gray-300 bg-white px-8 py-3 font-semibold transition-colors hover:bg-gray-50"
					>
						{i18n.t('hero.viewDocs')}
					</a>
				</div>
			</div>
		</div>
		<!-- Background decoration -->
		<div
			class="absolute top-20 right-0 h-96 w-96 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-3xl"
		></div>
		<div
			class="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-gradient-to-tr from-purple-400/20 to-pink-400/20 blur-3xl"
		></div>
	</section>

	<!-- Features Section -->
	<section class="bg-white py-20">
		<div class="container mx-auto px-4">
			<h2 class="mb-4 text-center text-3xl font-bold md:text-4xl">
				{i18n.t('features.title')}
			</h2>
			<p class="mb-12 text-center text-gray-600">
				{i18n.t('features.subtitle')}
			</p>
			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each features as feature (feature.key)}
					<div
						class="group rounded-xl border border-gray-200 p-6 transition-all hover:border-blue-300 hover:shadow-lg"
					>
						<div class="mb-4 text-3xl">{feature.icon}</div>
						<h3 class="mb-2 text-xl font-semibold transition-colors group-hover:text-blue-600">
							{i18n.t(`features.${feature.key}.title`)}
						</h3>
						<p class="text-gray-600">
							{i18n.t(`features.${feature.key}.description`)}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Live Demo Section -->
	<section class="bg-gradient-to-br from-gray-50 to-white py-20">
		<div class="container mx-auto px-4">
			<h2 class="mb-4 text-center text-3xl font-bold md:text-4xl">
				{i18n.t('demo.title')}
			</h2>
			<p class="mb-12 text-center text-gray-600">
				{i18n.t('demo.subtitle')}
			</p>

			<div class="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
				<!-- Basic Translation Demo -->
				<div class="rounded-xl bg-white p-6 shadow-lg">
					<h3 class="mb-4 text-xl font-semibold">{i18n.t('demo.basic.title')}</h3>
					<div class="space-y-4">
						<div>
							<label for="userName" class="mb-2 block text-sm font-medium text-gray-700">
								{i18n.t('demo.basic.tryIt')}
							</label>
							<input
								id="userName"
								type="text"
								bind:value={userName}
								class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-blue-500"
							/>
						</div>
						<div class="rounded-lg bg-gray-50 p-4">
							<p class="text-lg">{i18n.t('demo.basic.hello', { name: userName })}</p>
							<p class="mt-2 text-gray-600">{i18n.t('demo.basic.welcome')}</p>
						</div>
						<div>
							<input type="range" min="0" max="100" bind:value={userCount} class="w-full" />
							<p class="mt-2 text-center font-medium">
								{i18n.t('demo.basic.userCount.count', { count: userCount })}
							</p>
						</div>
					</div>
				</div>

				<!-- Formatting Demo -->
				<div class="rounded-xl bg-white p-6 shadow-lg">
					<h3 class="mb-4 text-xl font-semibold">{i18n.t('demo.formatting.title')}</h3>
					<div class="space-y-3">
						<div class="flex justify-between border-b py-2">
							<span class="text-gray-600">{i18n.t('demo.formatting.dateLabel')}:</span>
							<span class="font-medium">{i18n.formatDate(currentDate, 'long')}</span>
						</div>
						<div class="flex justify-between border-b py-2">
							<span class="text-gray-600">{i18n.t('demo.formatting.timeLabel')}:</span>
							<span class="font-medium">{i18n.formatTime(currentDate, 'short')}</span>
						</div>
						<div class="flex justify-between border-b py-2">
							<span class="text-gray-600">{i18n.t('demo.formatting.numberLabel')}:</span>
							<span class="font-medium">{i18n.formatNumber(sampleNumber)}</span>
						</div>
						<div class="flex justify-between border-b py-2">
							<span class="text-gray-600">{i18n.t('demo.formatting.currencyLabel')}:</span>
							<span class="font-medium">{i18n.formatCurrency(price)}</span>
						</div>
						<div class="flex justify-between border-b py-2">
							<span class="text-gray-600">{i18n.t('demo.formatting.percentLabel')}:</span>
							<span class="font-medium">{i18n.formatNumber(0.8567, 'percent')}</span>
						</div>
						<div class="flex justify-between border-b py-2">
							<span class="text-gray-600">{i18n.t('demo.formatting.relativeTimeLabel')}:</span>
							<span class="font-medium">{i18n.formatRelativeTime(-2, 'day')}</span>
						</div>
						<div class="flex justify-between py-2">
							<span class="text-gray-600">{i18n.t('demo.formatting.listLabel')}:</span>
							<span class="font-medium">{i18n.formatList(['React', 'Vue', 'Svelte'])}</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Code Examples Section -->
	<section class="bg-white py-20">
		<div class="container mx-auto px-4">
			<h2 class="mb-4 text-center text-3xl font-bold md:text-4xl">
				{i18n.t('code.title')}
			</h2>
			<p class="mb-12 text-center text-gray-600">
				{i18n.t('code.subtitle')}
			</p>

			<div class="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
				{#each Object.entries(codeExamples) as [type, code] (code)}
					<div class="group relative rounded-xl bg-gray-900 p-6">
						<h3 class="mb-4 font-semibold text-white">
							{i18n.t(`code.${type}`)}
						</h3>
						<pre class="overflow-x-auto text-sm text-gray-300"><code>{code}</code></pre>
						<button
							onclick={() => copyCode(code, type)}
							class="absolute top-4 right-4 rounded bg-gray-800 px-3 py-1 text-sm text-white transition-colors hover:bg-gray-700"
						>
							{copiedCode === type ? i18n.t('code.copied') : i18n.t('code.copy')}
						</button>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Installation Section -->
	<section class="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
		<div class="container mx-auto px-4">
			<h2 class="mb-4 text-center text-3xl font-bold md:text-4xl">
				{i18n.t('installation.title')}
			</h2>
			<p class="mb-12 text-center text-gray-600">
				{i18n.t('installation.subtitle')}
			</p>

			<div class="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
				{#each ['step1', 'step2', 'step3'] as step, index (index)}
					<div class="text-center">
						<div
							class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-2xl font-bold text-white"
						>
							{index + 1}
						</div>
						<h3 class="mb-2 text-xl font-semibold">
							{i18n.t(`installation.${step}.title`)}
						</h3>
						<p class="text-gray-600">
							{i18n.t(`installation.${step}.description`)}
						</p>
						{#if index === 0}
							<div class="mt-4 rounded-lg bg-gray-900 p-3">
								<code class="text-sm text-green-400">npm install @shelchin/svelte-i18n</code>
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Footer -->
	<footer class="bg-gray-900 py-12 text-white">
		<div class="container mx-auto px-4">
			<div class="flex flex-col items-center justify-between md:flex-row">
				<div class="mb-4 md:mb-0">
					<p>{i18n.t('footer.madeWith')} ❤️ {i18n.t('footer.by')}</p>
					<p class="mt-1 text-sm text-gray-400">{i18n.t('footer.license')}</p>
				</div>
				<div class="flex gap-6">
					<a
						href="https://github.com/atshelchin/svelte-i18n"
						class="transition-colors hover:text-blue-400"
					>
						{i18n.t('footer.github')}
					</a>
					<a
						href="https://www.npmjs.com/package/@shelchin/svelte-i18n"
						class="transition-colors hover:text-blue-400"
					>
						{i18n.t('footer.npm')}
					</a>
				</div>
			</div>
		</div>
	</footer>
</div>
