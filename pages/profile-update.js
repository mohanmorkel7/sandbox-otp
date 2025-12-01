import Header from '../components/layout/Header'
import ProfileUpdate from '../components/profile-update/ProfileUpdate'
import Footer from '../components/layout/Footer';
// import { Head } from "next/document";
import Head from 'next/head'

function SignupPage() {
  return (
    <div>
      <Header />
      <Head>
          <title>Mylapay | Developers Portal</title>
      </Head>
      <ProfileUpdate />
      <Footer />
    </div>
  )
}

export default SignupPage