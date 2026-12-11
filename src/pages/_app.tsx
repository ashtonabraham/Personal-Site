import type { AppProps } from 'next/app';
import Head from 'next/head';
import Layout from '@/components/Layout';
import '@/styles/globals.scss';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      <Head>
        {/* initial-scale=1 keeps phones at 100% when rotated instead of zooming
            in; viewport-fit=cover lets the page use the full width in landscape,
            with side padding keeping text clear of the notch. */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <Component {...pageProps} />
    </Layout>
  );
}
