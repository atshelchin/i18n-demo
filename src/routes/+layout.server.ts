import type { LayoutServerLoad } from './$types.js';
import { i18n } from '../translations/i18n.js';

export const load: LayoutServerLoad = async ({ cookies }) => {
	// Debug: Check what cookies we receive
	const cookieValue = cookies.get('i18n-locale');

	console.log('[Server] Before serverLoad - locale:', i18n.locale, 'locales:', i18n.locales);

	// Pass fetch to serverLoad so it can load auto-discovered translations
	// serverLoad will update the instance's currentLocale and load translations
	await i18n.serverLoad(cookies);

	console.log(
		'[Server] After serverLoad - locale:',
		i18n.locale,
		'locales:',
		i18n.locales,
		'cookie was:',
		cookieValue
	);

	// Return the current locale to the client
	// i18n.locale should now be updated by serverLoad
	return {
		locale: i18n.locale,
		locales: i18n.locales,
		debugCookie: cookieValue // Add debug info
	};
};
