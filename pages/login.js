import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/layout/Header'
import Banner from '../components/login/Banner'
import Footer from '../components/layout/Footer'
import Head from 'next/head'

function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      router.push('/sandbox?api=Product-LandingPage');
    }
  }, [router]);

  return (
    <div>
      <Head>
        <title>Mylapay | Developers Portal</title>
      </Head>
      <Header />
      <Banner />
      <Footer />
    </div>
  )
}

export default LoginPage