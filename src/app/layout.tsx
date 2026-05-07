
import type {Metadata} from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';
import {Toaster} from '@/components/ui/toaster';

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: 'Danhajiya Home and Apartment LTD',
  description: 'Manage your real estate business with Danhajiya Home and Apartment LTD',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} font-sans`}>
      <body className={`antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
