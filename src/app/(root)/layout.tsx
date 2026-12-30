import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { defaultLocale, site } from '@/config/site';
import '../globals.css';

export const metadata: Metadata = {
  title: site.name,
  robots: { index: false, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={defaultLocale}>
      <body>{children}</body>
    </html>
  );
}
