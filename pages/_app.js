// _app.js
import '../styles/global.css';
import { appWithTranslation } from 'next-i18next';
import { JetBrains_Mono } from 'next/font/google';
import Head from 'next/head';

const jetbrains = JetBrains_Mono({ subsets: ['latin'] });

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Portfólio</title>
       <link rel="icon" href="/favicon.ico?v=2" />
      </Head>
      <div className={jetbrains.className}>
        <Component {...pageProps} />
      </div>
    </>
  );
}

export default appWithTranslation(MyApp);
