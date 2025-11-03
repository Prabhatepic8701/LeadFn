import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LeadsBN - Contact Form',
  description: 'Submit your contact details for LeadsBN',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


