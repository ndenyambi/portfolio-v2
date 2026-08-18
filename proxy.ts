import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Only run on the root path and non-localized paths.
  // Already-localized paths (/en/*, /fr/*) are excluded so they can be
  // statically pre-rendered at build time.
  matcher: ['/', '/((?!en|fr|api|trpc|_next|_vercel|icon|apple-icon|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)']
};
