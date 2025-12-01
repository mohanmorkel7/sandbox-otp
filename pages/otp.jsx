import React from 'react';
import Otp from '../components/otpPage/otp'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer';

const OtpPage = () => {
    return (
        <>
        <Header/>
           <Otp/> 
           <Footer/>
        </>
    );
}

export default OtpPage;
