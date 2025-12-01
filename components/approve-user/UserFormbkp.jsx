import React, { useState, useRef, useEffect } from 'react';
import * as Yup from 'yup';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import axios from 'axios';
import { useRouter } from 'next/router';
import Image from 'next/image'
import mylapaylogo from '../../public/mylapaylogo.png';
import { values } from 'lodash';
import DescriptionModel from './DescriptionModel';



const validationSchema = Yup.object().shape({
    entity_id: Yup.string().required('Entity ID is required'),
    requestor_email: Yup.string().required('Requestor Email is required').email('Invalid Email'),
    approver_email: Yup.string().required('Approver Email is required').email('Invalid Email')
    .matches(/^[a-zA-Z0-9._%+-]+@mylapay\.com$/, 'Email must be from the mylapay.com domain'),
    otp: Yup.array().of(Yup.string().length(1, "Enter a single digit"))
        .min(6, "enter all 6 digits")
        .required("OTP is required")
});
const ApproveUserForm = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [responseData, setresponseData] = useState({ entityId: "", userEmail: "", approverEmail:"" });
    const [showField, setShowField] = useState(false);
    const [showOtp, setshowOtp] = useState(true);
    const [showVerify, setshowVerify] = useState(false);
    const [showbuttons, setshowbuttons] = useState(false);
    const [approvebutton, setapprovebutton] = useState(false);
    const [declinebutton, setdeclinebutton] = useState(false);
    const [description, setdescription] = useState('');







    const inputRefs = useRef([]);
    const router = useRouter();
    console.log("router", router)



    useEffect(() => {
        console.log("useEffect1 : ", router.isReady)
        if (!router.isReady) return;
        if (router.isReady) {
            const token = router.query.token;
            let user_token = token;
            console.log("usertoken+++++++", token);
            if (user_token) {
                async function fetchToken() {
                    try {
                        console.log("inside the try")
                        console.log("user_token", user_token);
                        const values = {
                            user_token
                        }
                        console.log("payload++++++++++++=", values)
                        const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/signUp/decode-token`, values)
                        console.log(response, "==========");
                        if (response) {
                            console.log("**************", response.data.result.response.
                                entity_id)
                            console.log("**************", response.data.result.response.
                                email)
                            setresponseData({
                                entityId: response.data.result.response.
                                    entity_id,
                                userEmail: response.data.result.response.email
                            })
                        }
                    }
                    catch (error) {
                        console.log("catch error", error);
                    }
                }
                fetchToken();
            } else {
                console.log("token is undefined")
            }
        }


    }, [router.isReady]);


    const handleApprove = async () => {
        console.log('inside the approve api')
        console.log('Approve:', responseData);
        console.log("URL : " + `${process.env.NEXT_PUBLIC_BACKEND_URL}users/approve`)
        try {
            const values = {
                requestor_email:responseData.userEmail,
                approver_email:responseData.approverEmail,
                description:description
            }
            console.log("values",values)
            const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/approve`, values);
            console.log("handleApprove response",response)

        } catch (err) {
          console.log("catch error", err);
        }
    }

    const handleDecline = async (values) => {
        console.log("inside the decline api")
        console.log("Values :" + values);
        console.log("URL : " + `${process.env.NEXT_PUBLIC_BACKEND_URL}users/decline`)
        try {
           
            const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/decline`, values);
           console.log("handledecline response",response)
        } catch (err) {
          console.log("catch error", err);
    }
}

    const handleSendOtp = async (Values) => {
        console.log("inside the handlesendotp", Values)
        try {
            const values = {
                entity_id: responseData.entityId,
                email_id: Values.approver_email
            }
            console.log("payload++++++++++++=", Values)
            const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/send-otp`, values)
            console.log("after the handlesendotp api ......", response)
            console.log('Test:', responseData);
            if (response.status === 200) {
                console.log("responseStatus", response.status);
                setshowOtp(false);
                setShowField(true);
                setshowVerify(true);

                // setShowField(!showField)
            }
            else {
                return;
            }
        }


        catch (error) {
            console.log("catch error from handleSendOtp", error)
        }
    }
    const verifyOtp = async (Values) => {
        console.log("inside the verifyOtp", Values)
        alert("inside the verify");
        try {
            const otp = Values.otp.join('');
            console.log("otp join", otp)
            const values = {
                entity_id: responseData.entityId,
                email_id: Values.approver_email,
                OTP: parseInt(otp)
            }
            console.log("payload++++++++++++=",values)
            const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/verify-otp`, values)
            console.log("after the handlesendotp api ......", response)
            console.log('Test:', responseData);
            if (response.status === 200) {
                console.log("responseStatus", response.status);
                setshowbuttons(true);
                setshowVerify(false);
                setShowField(false);

            }
            else {
                return;
            }
        }


        catch (error) {
            console.log("catch error from handleSendOtp", error)
        }
    }

    // Event handler for changing input
    const handleOtpChange = (e, index, setFieldValue) => {
        const value = e.target.value;

        // Ensure only integers are allowed
        if (/^\d*$/.test(value)) {
            setFieldValue(`otp[${index}]`, value);
            if (value && index < 5) {
                document.getElementById(`otp-input-${index + 1}`).focus();
            }
        }
    };

    // Event handler for handling backspace
    const handleOtpKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !e.target.value && index > 0) {
            document.getElementById(`otp-input-${index - 1}`).focus();
        }
    };

    const handleCancel = () => {
        setIsOpen(false);
    }

   
  const handleChange = (e) => {
    const value = e.target.value;
    console.log("value", value);
    setdescription(value);
    console.log("d", description);
  }


    return (
        <div className="flex items-center justify-center">
            {/* <RegisterSuccessModel isOpen={isOpen} setIsOpen={setIsOpen} /> */}
            <div className="bg-gray-100 flex items-center justify-center p-4 w-1/3">
                {/* Card Container */}
                <div className="rounded-lg p-8 w-full max-w-md">
                    {/* Header */}
                    <h2 className="text-xl font-bold text-bluedark mb-6">Approve User</h2>

                    {/* Form */}
                    <Formik
                        initialValues={
                            {
                                entity_id: responseData.entityId,
                                requestor_email: responseData.userEmail,
                                approver_email: "",
                                otp: Array(6).fill(""),
                                actionType: ""
                            }
                        }
                        validationSchema={validationSchema}
                        enableReinitialize // Allow initialValues to be updated
                        onSubmit={(Values) => {
                            console.log('Values+++:', Values);
                            if (Values.actionType === 'approve') {
                               
                                console.log("approvebutton++",approvebutton)
                                console.log("decline++",declinebutton)
                                console.log("showbuttons",showbuttons)

                                setresponseData({
                                    // entity_id:Values.entity_id,
                                    userEmail:Values.requestor_email,
                                    approverEmail:Values.approver_email
                                })

                                //handleApprove(Values);
                            }
                            else if (Values.actionType === 'decline') {
                               
                                console.log("approvebutton++",approvebutton)
                                console.log("declinebutton++",declinebutton)
                                console.log("showbuttons",showbuttons)
                                //handleDecline(Values);
                                setresponseData({
                                    // entity_id:Values.entity_id,
                                    userEmail:Values.requestor_email,
                                    approverEmail:Values.approver_email
                                })
                            }
                            else if (Values.actionType === 'sendOtp') {
                                console.log("+++++values+++++", Values);
                                if (Values.approver_email) {
                                    console.log("+++++values+++++", Values.approver_email);
                                    handleSendOtp(Values);

                                    // setShowField(!showField)

                                }
                            }
                            else if (Values.actionType === 'verify') {
                                if (Values.otp) {
                                    console.log("verifyotp", Values.otp)
                                    verifyOtp(Values)
                                }

                            }
                        }}
                    >
                        {({ values, setFieldValue, errors }) => (


                            <Form>
                                <div className="mb-4">
                                    <label htmlFor="requesterEmail" className="block text-black font-normal mb-1 text-para">
                                        Entity-ID
                                    </label>
                                    <Field
                                        type="text"
                                        name="entity_id"
                                        id="entity_id"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                                        placeholder="Entity ID"
                                        value={responseData.entityId}
                                        disabled
                                    />

                                    <ErrorMessage name="entity_id" component="div" className="text-sm mt-2 text-red" />
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="requesterEmail" className="block text-black font-normal mb-1 text-para">
                                        Requestor Email-ID
                                    </label>
                                    <Field
                                        type="email"
                                        name="requestor_email"
                                        id="requestor_email"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                                        placeholder="Requester Email"
                                        value={responseData.userEmail}
                                        disabled
                                    />

                                    <ErrorMessage name="requestor_email" component="div" className="text-sm mt-2 text-red" />
                                </div>

                                <div className="mb-6">
                                    <label htmlFor="approverEmail" className="block text-black font-normal mb-1 text-para">
                                        Approver Email
                                    </label>
                                    <Field
                                        type="email"
                                        name="approver_email"
                                        id="approverEmail"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                                        placeholder="Approver Email"
                                    // value = {Formik.values.approver_email}
                                    // onChange ={Formik.handleChange}
                                    />

                                    <ErrorMessage name="approver_email" component="div" className="text-sm mt-2 text-red" />
                                </div>

                                {!errors.approver_email && showField && <div className="mb-6 mt-2">
                                    <label htmlFor="otp" className="block text-black font-normal mb-1 text-para">
                                        OTP
                                    </label>
                                    <div className='flex gap-2 justify-center mt-1'>
                                        {/* {values.otp.map((_, index) => (
                                            <Field
                                                key={index}
                                                type="text"
                                                name={`otp[${index}]`}
                                                maxLength='1'
                                                id={`otp-input-${index}`}
                                                // onChange={(e) => handleOtpChange(e, index, setFieldValue)}
                                                className="w-full p-3 border border-gray-300 text-center rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                            />
                                        )
                                        )} */}
                                        {values.otp.map((_, index) => (
                                            <Field
                                                key={index}
                                                type="text"
                                                name={`otp[${index}]`}
                                                maxLength="1"
                                                id={`otp-input-${index}`}
                                                onChange={(e) => handleOtpChange(e, index, setFieldValue)}
                                                onKeyDown={(e) => handleOtpKeyDown(e, index)}
                                                onFocus={(e) => e.target.select()}
                                                className="w-full p-3 border border-gray-300 text-center rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                            />
                                        ))}
                                    </div>

                                    <ErrorMessage name="otp" component="div" className="text-sm mt-2 text-red" />
                                </div>}

                                {showOtp && <div className="flex justify-center">
                                    <button
                                        type="submit"
                                        className="w-1/2 px-4 py-2 bg-bluedark text-white rounded"
                                        onClick={() => { setFieldValue('actionType', 'sendOtp') }



                                        }
                                    >
                                        Send OTP
                                    </button>
                                </div>}

                                {showVerify && <div className="flex justify-center mt-2">
                                    <button
                                        type="submit"
                                        className="w-1/2 px-4 py-2 bg-bluedark text-white rounded"
                                        onClick={() => { setFieldValue('actionType', 'verify') }



                                        }
                                    >
                                        Verify
                                    </button>
                                </div>}

                                {/* Buttons */}
                                {!errors.approver_email && showbuttons && <div className="flex space-x-4">
                                    <button
                                        type="submit"
                                        className="w-1/2 px-4 py-2 bg-bluedark text-white rounded"
                                        onClick={() => {
                                            setFieldValue('actionType', 'approve')
                                            setIsOpen(true);
                                            setapprovebutton(true);
                                            setdeclinebutton(false);
                                        }

                                            
                                        }
                                    >
                                        Approve
                                    </button>
                                    <button
                                        type="submit"
                                        className="w-1/2 px-4 py-2 bg-bluelight text-white rounded"
                                        onClick={() => {setFieldValue('actionType', 'decline')
                                            setIsOpen(true);
                                            setdeclinebutton(true);
                                            setapprovebutton(false);
                                        }

                                        }
                                             
                                    >
                                        Decline
                                    </button>
                                </div>}
                            </Form>
                        )}
                    </Formik>

                    {/* Back to Sign In Link */}
                    <div className="mt-4 ">
                        <a href="https://sandbox-nonprod.mylapay.com/signup" className="text-[#0F5A95] text-sm hover:underline flex items-center justify-center">
                            Back to Sign In
                        </a>
                    </div>
                </div>

            </div>
            <div className="bg-gray-100 flex flex-col items-center justify-center min-h-screen p-9 w-1/3">
                <div className="flex">
                    <Image className="h-20 w-auto" src={mylapaylogo} alt="" />
                </div>
                <p className='text-center pt-2'>Uncover the next wave in payment tech, partner with us to supercharge your gateway like never before.</p>
            </div>
            <DescriptionModel isOpen={isOpen} setIsOpen={setIsOpen} handleApprove={handleApprove} handleDecline={handleDecline} approvebutton={approvebutton} setapprovebutton={setapprovebutton} declinebutton={declinebutton} setdeclinebutton={setdeclinebutton} handleCancel={handleCancel} handleChange={handleChange} />
        </div>

    );
};

export default ApproveUserForm;
