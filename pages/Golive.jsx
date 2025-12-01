import Header from '../components/layout/Header'

import Footer from '../components/layout/Footer';
// import { Head } from "next/document";
import Head from 'next/head'
import GoliveForm from '@/components/golive/GoliveForm';

function Golive() {
  return (
    <div>
      <Header />
      <Head>
          <title>Mylapay | Developers Portal</title>
      </Head>
      <div style={{width:"100%", display:"flex", justifyContent:"center"}}>
      <GoliveForm/>
      </div>
      <Footer />
    </div>
  )
}

export default Golive