import React, { useEffect, useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Image from 'next/image';
import { useRouter } from 'next/router';
import mylapaylogo from '../public/mylapaylogo.png';
import axios from 'axios';
import TwoFASuccessModel from '../components/2fa/2FASuccessModel.js'

const validationSchema = Yup.object().shape({
    code: Yup.string()
        .matches(/^\d{6}$/, 'Code must be exactly 6 digits')
        .required('Code is required'),
});

const MFAVerification = () => {
    const router = useRouter();
    const [response1,setResponse1]=useState("");
    const [qrdata,setQrdata]=useState("");
    const [email, setEmail]=useState("");
    const [clientID, setClientID]=useState("");
    const [errors, setErrors]=useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [modelMessage, setModelMessage] = useState("");

    const handleVerifyOtp = async(values, { setSubmitting, setErrors }) => {
        
        
        console.log(values);
        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/otp_verify`, {
                email: email,
                token:values.code            
            }); 
    
            if(response.data.Message=="Token is Valid"){
                // router.push('/login');
                setIsOpen(true)
                setModelMessage("Your 2-Factor Authentication has been set successfully.")
            }
            else{
                setIsOpen(true)
                setModelMessage("You have entered wrong token! Please enter a valid token.")
            }
        }
        catch (error) {
            if(error.response && error.response.data && error.response.data.Message){
                setIsOpen(true)
                setModelMessage("You have entered wrong token! Please enter a valid token.")
            }
            else if (error.response && error.response.data && error.response.data.error) {
                setErrors({ serverError: error.response.data.error });
            } else {
                setErrors({ serverError: 'An error occurred. Please try again.' });
            }
        }
        setSubmitting(false);
        
    }
const handleGenerateQR = async()=>{
    try {
        const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/2fa_gen_qr`, {
            entity_id: sessionStorage.getItem("clientID"),            
        }); 
        setQrdata(response.data.Data)
        setEmail(response.data.EmailID)
    }
    catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            setErrors({ serverError: error.response.data.error });
        } else {
            
            setErrors({ serverError: 'An error occurred. Please try again.' });
        }
    }
    
}

useEffect(()=>{
    console.log(sessionStorage.getItem("clientID"))
    setClientID(sessionStorage.getItem("clientID"));
    handleGenerateQR();
},[])
    

    return (
        <>
            <TwoFASuccessModel isOpen={isOpen} setIsOpen={setIsOpen}  message={modelMessage}/>
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
                <div className="text-center mb-6">
                    <Image
                        src={mylapaylogo}
                        alt="Logo"
                        className="mx-auto w-28 sm:w-36 mb-4"
                    />
                    <h2 className="text-xl font-semibold">Enter Code</h2>
                    <p className="text-gray-600">
                        Scan the QR code using a Multi-Factor Authentication (MFA) app, such
                        as Microsoft Authenticator or Google Authenticator.
                    </p>
                </div>

                <div className="flex justify-center mb-4">
                    <img src={qrdata} alt="QR Code" className="h-30" />
                </div>

                <p className="text-red-500 text-center mb-4">
                    This action will overwrite existing security information for your
                    account
                </p>

                <Formik
                    initialValues={{ code: '' }}
                    validationSchema={validationSchema}
                    onSubmit={handleVerifyOtp}
                >
                    {({ errors, touched, handleChange, handleBlur }) => (
                        <Form>
                            <div className="flex justify-center space-x-2 mb-4">
                                <Field
                                    type="text"
                                    name="code"
                                    maxLength="6"
                                    className="w-full text-center border border-gray-300 rounded py-2 tracking-widest"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    style={{ fontSize: '2rem', letterSpacing: '0.5rem' }}
                                />
                            </div>
                            <ErrorMessage
                                name="code"
                                component="div"
                                className="text-red-500 text-center mb-4"
                            />

                            <div className="flex justify-center mb-6">
                                <button
                                    type="submit"
                                    className="bg-primary text-white px-4 py-2 rounded"
                                    // onClick={()=> }
                                >
                                    Verify
                                </button>
                            </div>
                        </Form>
                    )}
                </Formik>

                <div>
                    <h6>QR Expired?</h6>
                    <div className="flex space-x-4 text-blue-500 mt-2">
                        {/* <button className="underline">Send Email</button> */}
                        <button className="underline" onClick={handleGenerateQR}>Generate New QR</button>
                    </div>
                </div>

            </div>
        </div>
        </>
        
    );
};

export default MFAVerification;
