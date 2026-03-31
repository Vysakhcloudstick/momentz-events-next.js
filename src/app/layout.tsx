import type { Metadata } from 'next';
import { Providers } from '@/components/Providers';
import { ClientLayout } from '@/components/ClientLayout';
import '@/index.css';
import { Caveat, Dancing_Script, Playfair_Display } from 'next/font/google';
import Script from 'next/script'

const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' });
const dancingScript = Dancing_Script({ subsets: ['latin'], variable: '--font-dancing' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Momentz Events - Luxury Event Planning Australia',
  description: 'Creating unforgettable moments through luxury event planning and production services across Australia. Where every detail tells your story.',
  icons: {
    icon: 'https://res.cloudinary.com/dxzwbzdtj/image/upload/v1761894497/momentz-logo_3_clodhq.png'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${caveat.variable} ${dancingScript.variable} ${playfair.variable}`}>
      <body>
        <Providers>
          <ClientLayout>
            {children}
          </ClientLayout>
        </Providers>
        <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-55105EZTJ7"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-55105EZTJ7');
        `}
      </Script>
      </body>
      
    </html>
  );
}
