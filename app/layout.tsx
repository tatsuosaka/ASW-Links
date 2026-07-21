import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'ASW Airsoft | Acessórios Táticos e Equipamentos',
  description: 'Acessórios táticos, equipamentos e tudo para Airsoft. Entre em contato com a ASW Airsoft e conheça nossos produtos.',
  keywords: ['airsoft', 'acessórios táticos', 'equipamentos airsoft', 'ASW Airsoft', 'loja airsoft'],
  openGraph: {
    title: 'ASW Airsoft | Acessórios Táticos',
    description: 'Acessórios táticos, equipamentos e tudo para Airsoft. Confira nossos produtos.',
    url: 'https://www.instagram.com/aswairsoft/',
    siteName: 'ASW Airsoft',
    images: [
      {
        url: '/logo.jpeg',
        width: 800,
        height: 800,
        alt: 'ASW Airsoft Logo',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
