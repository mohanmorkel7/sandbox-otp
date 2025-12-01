import "@/styles/globals.css";
import Head from "next/head";
import { Provider } from "jotai";


export default function App({ Component, pageProps }) {

  
  return(
    <>
     <Provider>
    <Head>
      <meta name = "viewport" content="width=device-width, initial-scale-1" />
        <link rel="icon" type="icon" href="/fav.png" />
        <title>Mylapay | Developers Portal</title>
      </Head>
  <Component {...pageProps} />
  </Provider>
  </>
  ) ;
}
