import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'de', "fr", "uk"],
 
  // Used when no locale matches
  defaultLocale: 'en'
});