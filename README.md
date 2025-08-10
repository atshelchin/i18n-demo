# @shelchin/svelte-i18n Demo

This is a demo application showcasing the `@shelchin/svelte-i18n` library - a powerful, type-safe internationalization solution for SvelteKit applications.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📦 Installation

```bash
npm install @shelchin/svelte-i18n
```

## 🔧 Basic Setup

### 1. Create Translation Files

Create JSON files for each language in your `src/translations` directory:

```json
// src/translations/app/en.json
{
  "title": "Welcome",
  "greeting": "Hello {name}!"
}

// src/translations/app/zh.json
{
  "title": "欢迎",
  "greeting": "你好 {name}!"
}
```

### 2. Configure i18n

Set up your i18n configuration in `src/translations/i18n.ts`:

```typescript
import { registerBuiltInTranslations, createTypedI18n } from '@shelchin/svelte-i18n';
import type { I18nPath } from '../types/app-i18n-generated.js';

// Import translation files
import appEn from './app/en.json' with { type: 'json' };
import appZh from './app/zh.json' with { type: 'json' };

// Create typed i18n helpers
export const { getI18n, setupI18n } = createTypedI18n<I18nPath>();

// Register translations
const builtInTranslations = {
	app: {
		en: appEn,
		zh: appZh
	}
};

registerBuiltInTranslations(builtInTranslations);

// Configure i18n
const i18nConfig = {
	defaultLocale: 'en',
	fallbackLocale: 'en',
	interpolation: {
		prefix: '{',
		suffix: '}'
	}
};

// Initialize i18n
export const i18n = setupI18n(i18nConfig);
```

### 3. Server-Side Setup

In `src/routes/+layout.server.ts`, handle locale detection and persistence:

```typescript
import type { LayoutServerLoad } from './$types.js';
import { i18n } from '../translations/i18n.js';

export const load: LayoutServerLoad = async ({ cookies }) => {
	// Load locale from cookies
	await i18n.serverLoad(cookies);

	return {
		locale: i18n.locale,
		locales: i18n.locales
	};
};
```

### 4. Client-Side Setup

In `src/routes/+layout.svelte`, initialize the client-side i18n:

```svelte
<script lang="ts">
	import { i18n } from '../translations/i18n';

	let { data } = $props();

	// Initialize client with server locale
	$effect(() => {
		if (data.locale) {
			i18n.setLocale(data.locale);
		}
	});
</script>
```

## 🎯 Core Features

### Basic Translation

```svelte
<script lang="ts">
	import { getI18n } from '../translations/i18n';
	const i18n = getI18n();
</script>

<h1>{i18n.t('title')}</h1><p>{i18n.t('greeting', { name: 'World' })}</p>
```

### Pluralization

The library supports simple pluralization using pipe syntax. Define plural forms with a nested `count` key:

```json
// en.json
{
	"items": {
		"count": "No items|One item|{count} items"
	},
	"messages": {
		"count": "You have no messages|You have one message|You have {count} messages"
	}
}
```

```svelte
<script lang="ts">
	const i18n = getI18n();
	let itemCount = $state(5);
</script>

<!-- Use .count suffix and pass count parameter -->
<p>{i18n.t('items.count', { count: 0 })}</p>
<!-- "No items" -->
<p>{i18n.t('items.count', { count: 1 })}</p>
<!-- "One item" -->
<p>{i18n.t('items.count', { count: 5 })}</p>
<!-- "5 items" -->
```

The library automatically selects:

- First form for count = 0
- Second form for count = 1
- Third form for count > 1 (with {count} interpolation)

### Language Switcher Component

```svelte
<script lang="ts">
	import { LanguageSwitcher } from '@shelchin/svelte-i18n';
</script>

<LanguageSwitcher class="language-switcher" showLabel={true} />
```

### Formatting Functions

The library provides comprehensive formatting utilities:

```typescript
const i18n = getI18n();

// Date formatting
i18n.formatDate(new Date(), 'short'); // 12/25/24
i18n.formatDate(new Date(), 'long'); // December 25, 2024
i18n.formatDate(new Date(), 'full'); // Wednesday, December 25, 2024

// Time formatting
i18n.formatTime(new Date(), 'short'); // 3:30 PM
i18n.formatTime(new Date(), 'medium'); // 3:30:45 PM

// Number formatting
i18n.formatNumber(1234567.89); // 1,234,567.89
i18n.formatNumber(1234567, 'compact'); // 1.2M
i18n.formatNumber(0.1234, 'percent'); // 12.34%

// Currency formatting (auto-detects based on locale)
i18n.formatCurrency(9999.99); // $9,999.99 (en) or ¥9,999.99 (zh)

// Relative time
i18n.formatRelativeTime(-2, 'day'); // 2 days ago

// List formatting
i18n.formatList(['Apple', 'Banana', 'Orange']); // Apple, Banana, and Orange
```

## 🔍 Type Safety

### Generate Types from Translations

The library provides CLI tools to generate TypeScript types from your translation files:

```bash
# Extract translation keys
npm run cli:extract

# Validate translation files
npm run cli:validate

# Generate TypeScript types
npm run cli:generate-types
```

This generates a `src/types/app-i18n-generated.ts` file with all your translation keys as TypeScript types, providing full autocomplete and type checking for translation keys.

### Type-Safe Translation Keys

With generated types, you get compile-time safety:

```typescript
// ✅ TypeScript knows this key exists
i18n.t('title');

// ❌ TypeScript error: key doesn't exist
i18n.t('nonexistent.key');

// ✅ TypeScript knows this key requires parameters
i18n.t('greeting', { name: 'World' });
```

## 🎨 Advanced Configuration

### Custom Formats

Configure custom date, time, number, and currency formats:

```typescript
const i18nConfig = {
	formats: {
		date: {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		},
		time: {
			hour: '2-digit',
			minute: '2-digit'
		},
		number: {
			minimumFractionDigits: 0,
			maximumFractionDigits: 2
		},
		currency: {
			style: 'currency',
			currency: 'USD'
		}
	}
};
```

### Namespace Support

Organize translations by feature or module:

```typescript
const builtInTranslations = {
	app: { en: appEn, zh: appZh },
	auth: { en: authEn, zh: authZh },
	dashboard: { en: dashboardEn, zh: dashboardZh }
};
```

### Browser Language Detection

Automatically detect user's preferred language:

```typescript
const detectedLanguage = i18n.detectBrowserLanguage();
if (detectedLanguage && i18n.locales.includes(detectedLanguage)) {
	await i18n.setLocale(detectedLanguage);
}
```

## 📝 CLI Commands

The package includes helpful CLI tools:

- `npx @shelchin/svelte-i18n extract` - Scan your code and extract translation keys
- `npx @shelchin/svelte-i18n validate` - Validate translation files for missing keys
- `npx @shelchin/svelte-i18n generate-types` - Generate TypeScript types from translations

## 🧪 Testing

This demo includes comprehensive testing setup:

```bash
# Run unit tests
npm run test:unit

# Run e2e tests
npm run test:e2e

# Run all tests
npm run test
```

## 📚 API Reference

### Core Functions

- `getI18n()` - Get the i18n instance
- `setupI18n(config)` - Initialize i18n with configuration
- `createTypedI18n<T>()` - Create type-safe i18n helpers

### Instance Methods

- `t(key, params?)` - Translate a key with optional parameters
- `setLocale(locale)` - Change the current locale
- `loadLanguage(locale, source?)` - Load translations for a locale
- `formatDate/Time/Number/Currency()` - Format values according to locale
- `formatRelativeTime(value, unit)` - Format relative time
- `formatList(items, type?)` - Format lists with proper conjunctions

### Components

- `<LanguageSwitcher>` - Pre-built language selector component

## 🤝 Contributing

This is a demo application for the `@shelchin/svelte-i18n` library. For issues or contributions to the library itself, please visit the main repository.

## 📄 License

MIT
