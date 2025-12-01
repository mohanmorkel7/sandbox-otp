import React from 'react';
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer';
import Keytable from '@/components/key-management';

const KeyTable = () => {
    return (
        <>
         <Header/>
           <Keytable />
           <Footer/>
        </>
    );
}

export default KeyTable;
