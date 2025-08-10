/**
 * Auto-generated i18n type definitions for app
 * DO NOT EDIT MANUALLY
 *
 * Generated from: src/translations/app/en.json
 * Generated at: 2025-08-10T13:28:25.939Z
 */

// Helper type for parameters
type ParamsKey<T> = { key: string; params: T };

// Main translation structure
export interface I18nKeys {
	hero: {
		title: string;
		subtitle: string;
		getStarted: string;
		viewDocs: string;
		currentLanguage: string;
	};
	features: {
		title: string;
		subtitle: string;
		typeScript: {
			title: string;
			description: string;
		};
		performance: {
			title: string;
			description: string;
		};
		formatting: {
			title: string;
			description: string;
		};
		ssr: {
			title: string;
			description: string;
		};
		autoDiscovery: {
			title: string;
			description: string;
		};
		namespaces: {
			title: string;
			description: string;
		};
	};
	demo: {
		title: string;
		subtitle: string;
		basic: {
			title: string;
			hello: ParamsKey<{ name: string | number }>;
			welcome: string;
			userCount: {
				count: ParamsKey<{ count: string | number }>;
			};
			tryIt: string;
		};
		formatting: {
			title: string;
			dateLabel: string;
			timeLabel: string;
			numberLabel: string;
			currencyLabel: string;
			percentLabel: string;
			relativeTimeLabel: string;
			listLabel: string;
			examples: {
				short: string;
				long: string;
				full: string;
			};
		};
		switchLanguage: string;
		currentLocale: ParamsKey<{ locale: string | number }>;
	};
	code: {
		title: string;
		subtitle: string;
		basic: string;
		formatting: string;
		typescript: string;
		copy: string;
		copied: string;
	};
	installation: {
		title: string;
		subtitle: string;
		step1: {
			title: string;
			description: string;
		};
		step2: {
			title: string;
			description: string;
		};
		step3: {
			title: string;
			description: string;
		};
	};
	stats: {
		languages: string;
		downloads: string;
		size: string;
		rating: string;
	};
	footer: {
		madeWith: string;
		by: string;
		license: string;
		github: string;
		npm: string;
		docs: string;
	};
}

// All translation paths
export type I18nPath =
	| 'hero'
	| 'hero.title'
	| 'hero.subtitle'
	| 'hero.getStarted'
	| 'hero.viewDocs'
	| 'hero.currentLanguage'
	| 'features'
	| 'features.title'
	| 'features.subtitle'
	| 'features.typeScript'
	| 'features.typeScript.title'
	| 'features.typeScript.description'
	| 'features.performance'
	| 'features.performance.title'
	| 'features.performance.description'
	| 'features.formatting'
	| 'features.formatting.title'
	| 'features.formatting.description'
	| 'features.ssr'
	| 'features.ssr.title'
	| 'features.ssr.description'
	| 'features.autoDiscovery'
	| 'features.autoDiscovery.title'
	| 'features.autoDiscovery.description'
	| 'features.namespaces'
	| 'features.namespaces.title'
	| 'features.namespaces.description'
	| 'demo'
	| 'demo.title'
	| 'demo.subtitle'
	| 'demo.basic'
	| 'demo.basic.title'
	| 'demo.basic.hello'
	| 'demo.basic.welcome'
	| 'demo.basic.userCount'
	| 'demo.basic.userCount.count'
	| 'demo.basic.tryIt'
	| 'demo.formatting'
	| 'demo.formatting.title'
	| 'demo.formatting.dateLabel'
	| 'demo.formatting.timeLabel'
	| 'demo.formatting.numberLabel'
	| 'demo.formatting.currencyLabel'
	| 'demo.formatting.percentLabel'
	| 'demo.formatting.relativeTimeLabel'
	| 'demo.formatting.listLabel'
	| 'demo.formatting.examples'
	| 'demo.formatting.examples.short'
	| 'demo.formatting.examples.long'
	| 'demo.formatting.examples.full'
	| 'demo.switchLanguage'
	| 'demo.currentLocale'
	| 'code'
	| 'code.title'
	| 'code.subtitle'
	| 'code.basic'
	| 'code.formatting'
	| 'code.typescript'
	| 'code.copy'
	| 'code.copied'
	| 'installation'
	| 'installation.title'
	| 'installation.subtitle'
	| 'installation.step1'
	| 'installation.step1.title'
	| 'installation.step1.description'
	| 'installation.step2'
	| 'installation.step2.title'
	| 'installation.step2.description'
	| 'installation.step3'
	| 'installation.step3.title'
	| 'installation.step3.description'
	| 'stats'
	| 'stats.languages'
	| 'stats.downloads'
	| 'stats.size'
	| 'stats.rating'
	| 'footer'
	| 'footer.madeWith'
	| 'footer.by'
	| 'footer.license'
	| 'footer.github'
	| 'footer.npm'
	| 'footer.docs';

// Get value type for a path
type GetValue<T, P extends string> = P extends keyof T
	? T[P]
	: P extends `${infer K}.${infer R}`
		? K extends keyof T
			? T[K] extends Record<string, unknown>
				? GetValue<T[K], R>
				: never
			: never
		: never;

// Extract params from value
type ExtractParams<V> = V extends ParamsKey<infer P> ? P : never;

// Type-safe translation function
export interface TypedI18n {
	<P extends I18nPath>(
		key: P,
		...params: ExtractParams<GetValue<I18nKeys, P>> extends never
			? []
			: [ExtractParams<GetValue<I18nKeys, P>>]
	): string;
}

// Create typed i18n instance
export function createTypedI18n(
	t: (key: string, params?: Record<string, unknown>) => string
): TypedI18n {
	return ((key: string, params?: Record<string, unknown>) => t(key, params)) as TypedI18n;
}

// Export all paths for runtime validation
export const I18N_PATHS = [
	'hero',
	'hero.title',
	'hero.subtitle',
	'hero.getStarted',
	'hero.viewDocs',
	'hero.currentLanguage',
	'features',
	'features.title',
	'features.subtitle',
	'features.typeScript',
	'features.typeScript.title',
	'features.typeScript.description',
	'features.performance',
	'features.performance.title',
	'features.performance.description',
	'features.formatting',
	'features.formatting.title',
	'features.formatting.description',
	'features.ssr',
	'features.ssr.title',
	'features.ssr.description',
	'features.autoDiscovery',
	'features.autoDiscovery.title',
	'features.autoDiscovery.description',
	'features.namespaces',
	'features.namespaces.title',
	'features.namespaces.description',
	'demo',
	'demo.title',
	'demo.subtitle',
	'demo.basic',
	'demo.basic.title',
	'demo.basic.hello',
	'demo.basic.welcome',
	'demo.basic.userCount',
	'demo.basic.userCount.count',
	'demo.basic.tryIt',
	'demo.formatting',
	'demo.formatting.title',
	'demo.formatting.dateLabel',
	'demo.formatting.timeLabel',
	'demo.formatting.numberLabel',
	'demo.formatting.currencyLabel',
	'demo.formatting.percentLabel',
	'demo.formatting.relativeTimeLabel',
	'demo.formatting.listLabel',
	'demo.formatting.examples',
	'demo.formatting.examples.short',
	'demo.formatting.examples.long',
	'demo.formatting.examples.full',
	'demo.switchLanguage',
	'demo.currentLocale',
	'code',
	'code.title',
	'code.subtitle',
	'code.basic',
	'code.formatting',
	'code.typescript',
	'code.copy',
	'code.copied',
	'installation',
	'installation.title',
	'installation.subtitle',
	'installation.step1',
	'installation.step1.title',
	'installation.step1.description',
	'installation.step2',
	'installation.step2.title',
	'installation.step2.description',
	'installation.step3',
	'installation.step3.title',
	'installation.step3.description',
	'stats',
	'stats.languages',
	'stats.downloads',
	'stats.size',
	'stats.rating',
	'footer',
	'footer.madeWith',
	'footer.by',
	'footer.license',
	'footer.github',
	'footer.npm',
	'footer.docs'
] as const;
