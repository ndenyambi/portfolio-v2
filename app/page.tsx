import { redirect } from 'next/navigation';

// Root page — proxy.ts handles locale redirect, this is a fallback
export default function RootPage() {
  redirect('/en');
}
