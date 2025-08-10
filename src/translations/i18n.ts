/**
 * Application i18n configuration and translations
 * This file handles all translation imports and i18n setup
 */

import { registerBuiltInTranslations, createTypedI18n } from '@shelchin/svelte-i18n';
import type { I18nInstance, I18nStore } from '@shelchin/svelte-i18n';

import type { I18nPath } from '../types/app-i18n-generated.js';

// Define the typed I18n instance interface
interface TypedI18nInstance extends Omit<I18nInstance, 't'> {
	t(key: I18nPath, params?: Record<string, unknown>): string;
}

// Create typed versions with app-specific types
const typedHelpers = createTypedI18n<I18nPath>();
export const getI18n: () => TypedI18nInstance = typedHelpers.getI18n as () => TypedI18nInstance;
export const setupI18n = typedHelpers.setupI18n;
// ============================================
// Import all translation JSON files
// ============================================

// App translations
import appEn from './app/en.json' with { type: 'json' };
import appZh from './app/zh.json' with { type: 'json' };

// ============================================
// Organize translations by namespace
// ============================================

const builtInTranslations = {
	// Application translations (no namespace prefix)
	app: {
		en: appEn,
		zh: appZh
	}
};

// ============================================
// Register translations
// ============================================

// Register all built-in translations globally
registerBuiltInTranslations(builtInTranslations);

// ============================================
// Configure and initialize i18n
// ============================================

const i18nConfig = {
	defaultLocale: 'en',
	fallbackLocale: 'en',
	interpolation: {
		prefix: '{',
		suffix: '}'
	},
	formats: {
		date: { year: 'numeric' as const, month: 'long' as const, day: 'numeric' as const },
		time: { hour: '2-digit' as const, minute: '2-digit' as const },
		number: { minimumFractionDigits: 0, maximumFractionDigits: 2 },
		currency: { style: 'currency' as const, currency: 'USD' }
	}
};

// Create and initialize i18n instance
function createI18nInstance(): I18nStore {
	const instance = setupI18n(i18nConfig);

	// Load built-in translations synchronously
	for (const [locale, translations] of Object.entries(builtInTranslations.app)) {
		instance.loadLanguageSync(locale, translations);
	}

	return instance;
}

// Export a getter function that returns the instance
// On client-side, this will return the same cached instance
// On server-side, we'll create a new instance per request in +layout.server.ts
export const i18n = createI18nInstance();

// ============================================
// Client-side auto-discovery
// ============================================

// Don't auto-load on client side - let +layout.svelte handle it
// This prevents conflict with server-provided locale

// ============================================
// Export for use in application
// ============================================

export { builtInTranslations, createI18nInstance };
export default i18n;
