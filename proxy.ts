import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except static files, API, Next.js internals, and the
  // App Router's code-generated metadata routes (icon/apple-icon/sitemap/robots),
  // which live at the true root and must never get locale-prefixed.
  matcher: '/((?!api|trpc|_next|_vercel|icon|apple-icon|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)',
};
