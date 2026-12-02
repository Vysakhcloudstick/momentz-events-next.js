import type { Metadata } from 'next';
import { Providers } from '@/components/Providers';
import { ClientLayout } from '@/components/ClientLayout';
import '@/index.css';
import { Caveat, Dancing_Script, Playfair_Display } from 'next/font/google';
import { buildOrganizationJsonLd } from '@/lib/servicePageSeo';

async function getFooterData() {
  try {
    const response = await fetch(
      'https://strapi.momentzevents.com.au/api/footer-section?populate[footerDetail][populate][socialIcons][populate]=*&populate[quickLinks][populate]=*&populate[ourServices][populate]=*&populate[getInTouch][populate]=*&populate[businessHour]=true',
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) return null;
    const json = await response.json();
    return json?.data || null;
  } catch (error) {
    console.error('Error fetching footer data:', error);
    return null;
  }
}

const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' });
const dancingScript = Dancing_Script({ subsets: ['latin'], variable: '--font-dancing' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  metadataBase: new URL('https://momentzevents.com.au'),
  title: 'Momentz Events - Luxury Event Planning Australia',
  description: 'Creating unforgettable moments through luxury event planning and production services across Australia. Where every detail tells your story.',
  icons: {
    icon: 'https://res.cloudinary.com/dxzwbzdtj/image/upload/v1761894497/momentz-logo_3_clodhq.png'
  },
  verification: {
    google: 'mzPL6g2QOWmZDi4kfpdMeLMdjvNwctwdGYDYRd4OHak'
  }
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = buildOrganizationJsonLd();
  const initialFooterData = await getFooterData();

  return (
    <html lang="en" className={`${caveat.variable} ${dancingScript.variable} ${playfair.variable}`}>
      <head>
        {/* Sitewide Organization/LocalBusiness structured data — anchors every page's
            Service JSON-LD and helps disambiguate from unrelated same-named businesses. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-EV00SPBRGW"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-EV00SPBRGW');
            `,
          }}
        />
      </head>
      <body>
        <Providers>
          <ClientLayout initialFooterData={initialFooterData}>
            {children}
          </ClientLayout>
        </Providers>
      </body>
    </html>
  );
}
