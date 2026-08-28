import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://gastro-flow.simon-keller.chatgpt.site'),
  title: 'Gastro Flow | Digitales Bestellsystem für Restaurants',
  description: 'Mit Gastro Flow bestellen Gäste per QR-Code direkt am Tisch. Digitale Speisekarte, Bestellannahme und Verkaufsübersichten für 249 € im Monat.',
  openGraph: {
    title: 'Gastro Flow | Mehr Bestellungen. Weniger Warten.',
    description: 'Das digitale QR-Bestellsystem für moderne Restaurants – inklusive Verkaufsdaten und Auswertungen.',
    type: 'website',
    images: [
      {
        url: 'https://gastro-flow.simon-keller.chatgpt.site/og.png',
        width: 1200,
        height: 630,
        alt: 'Gastro Flow – Mehr Bestellungen. Weniger Warten.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gastro Flow | Mehr Bestellungen. Weniger Warten.',
    description: 'Das digitale QR-Bestellsystem für moderne Restaurants – inklusive Verkaufsdaten und Auswertungen.',
    images: ['https://gastro-flow.simon-keller.chatgpt.site/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
