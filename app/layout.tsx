import type { Metadata } from 'next';
import { ChakraProvider } from '@chakra-ui/react';
import NProgressProvider from './providers';
import Layout from '@/components/Layout';
import Locator from './locator';
import './globals.css';

export const metadata: Metadata = {
  title: 'Realtor',
  description: 'Real Estate Properties Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/nprogress/0.2.0/nprogress.min.css"
          integrity="sha512-42kB9yDlYiCEfx2xVwq0q7hT4uf26FUgSIZBK8uiaEnTdShXjwr8Ip1V4xGJMg3mHkUt9nNuTDxunHF0/EgxLQ=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>
        <Locator />
        <NProgressProvider>
          <ChakraProvider>
            <Layout>
              {children}
            </Layout>
          </ChakraProvider>
        </NProgressProvider>
      </body>
    </html>
  );
}
