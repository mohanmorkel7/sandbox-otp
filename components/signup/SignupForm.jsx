'use client'

import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import CheckIcon from "@heroicons/react/20/solid";
import * as Yup from "yup";
import { Listbox } from "@headlessui/react";
import axios from "axios";
import { Switch } from "@headlessui/react";
import { Checkbox, Button } from "@material-tailwind/react";
import { ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { countryList } from "../../data/countryList";
import RegisterSuccessModel from "./RegisterSuccessModel";
import { FaRegSquare, FaRegCheckSquare } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import "react-datepicker/dist/react-datepicker.css";

// datepicker
import { Dayjs } from "dayjs";
import "dayjs/locale/en-gb";
import TextField from "@mui/material/TextField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

// datepicker
const products = [
  "3DSS - Merchant Plug-ins",
  "Authorization",
  "Network Tokens",
  "Risk",
  "Dispute",
  "Value Added Services",
  "Webhook",
];
const entity_typeOptionsArray = [
  "Cooperatives",
  "Limited Liability Partnership",
  "Partnership",
  "Private Ltd Company",
  "Public Ltd Company",
  "Sec 8 Company",
  "Society",
  "Trust",
];

const validationSchema = Yup.object().shape({

  email_id: Yup.string().email("Invalid Email").required("Email is required"),
  user_name: Yup.string().required("User name is required"),
});


const OTPvalidationSchema = Yup.object().shape({

  otp: Yup.array().of(Yup.string().length(1, "Enter a single digit"))
    .min(6, "enter all 6 digits")
    .required("OTP is required"),

});

const SignupForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setemail] = useState("");
  const [tempDate, setTempDate] = useState(false);
  const [otpSent, setotpSent] = useState(false);
  const [OTPError, setOTPError] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [Submitting, setSubmitting] = useState(false);
  const [Errors, setErrors] = useState('');
  const [checkboxError, setcheckboxError] = useState('');




  const handleSignup = async (values, { setSubmitting }) => {
   
   

    if (!values.terms) {
      setcheckboxError('You must accept the terms and conditions')
      return
    }

    setcheckboxError('')

    try {


      const validateUser=await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/check-user`,values)
      console.log(validateUser,"this is validate user");
      if(!validateUser.data.success){
     
        toast.error(validateUser.data.result)
         return
      }
      setIsOpen(true)
   
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/pa-sign-up`,values)

    
    } catch (err) {
     
      toast.error(err.response)
      if (err.response) {
        toast.error(err.response.data.response.message)
        console.log(err.response.data);
        setErrors({
          serverError:
            err.response.data.error ||
            err.response.data.message ||
            "An error occurred. Please try again.",
        });

        // alert(err.response.data.error || err.response.data.message || 'An error occurred. Please try again.');
      } else if (err.request) {
        alert(
          "No response received from the server. Please check your network connection."
        );
      } else {
        alert("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
      setSubmitting(false);
    }

  };

  const sendOtp = async (email) => {

    console.log("sending otp to email");
  }
  const verifyOtp = async (otp) => {
    console.log(otp, "this is otp");

  }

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

  const handleOtpKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !e.target.value && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  return (
    <div>

      <RegisterSuccessModel isOpen={isOpen} setIsOpen={setIsOpen} />

      <ToastContainer />
      <div className="relative z-10 bg-[#fff] rounded-xl border-gray/20 m-4 sm:m-0">
        <div className="px-4">
                    <p className="text-center mb-4 text-lg text-para max-w-4xl mx-auto">
                        After completing registration, you will be able to test transactions.
                    </p>
                    <p className="text-center mb-4 text-lg text-para max-w-4xl mx-auto">
                        Your information will not be disclosed to third parties.
                    </p>
                </div>

        <Formik
          validationSchema={validationSchema}
          initialValues={{ user_name: '', email_id: '', terms: false }}
          onSubmit={handleSignup}
        >
          {({ errors, values, touched, setFieldValue, isSubmitting, setErrors, handleChange }) => (

            <Form >

              <div className="m-auto w-1/2">


                <div className="relative mb-6">
                  <Field
                    type="text"
                    name="user_name"
                    className="w-full rounded-md border border-gray/30 bg-transparent p-2 font-normal text-sm text-para outline-none transition ltr:pr-12 rtl:pl-12"
                    placeholder=" "
                  />
                  <label className="absolute -top-3 bg-white px-2 font-normal left-3 text-sm text-para">
                    Username
                  </label>
                  <ErrorMessage
                    name="user_name"
                    component="div"
                    className="text-sm mt-2 text-red"
                  />
                </div>


                <div className="relative">
                  <Field
                    type="text"
                    name="email_id"
                    className="w-full rounded-md border border-gray/30 bg-transparent p-2 font-normal text-sm text-para outline-none transition ltr:pr-12 rtl:pl-12"
                    placeholder=" "
                  />
                  <label className="absolute -top-3 bg-white px-2 font-normal left-3 text-sm text-para">
                    Email
                  </label>
                  <ErrorMessage
                    name="email_id"
                    component="div"
                    className="text-sm mt-2 text-red"
                  />
                </div>

                <div className="flex items-center space-x-2 mt-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={values.terms}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600 border-gray-300 rounded"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-700">
                    I agree to the{" "}
                    <a href="https://mylapay.com/terms" className="text-blue-500 hover:underline">
                      Terms and Conditions
                    </a>

                  </label>

                </div>
                {checkboxError && <div className="text-sm text-red mt-2 text-center">{checkboxError}</div>}

              </div>
              {errors.serverError && (
                <div className="text-sm text-red mt-2 text-center">
                  {errors.serverError}
                </div>
              )}
              <div className={`mt-10 text-center ltr:lg:text-right rtl:lg:text-left ${otpSent && 'hidden'}`}>

                <button
                  disabled={isSubmitting || loading}
                  type="submit"
                  className="btn bg-bluedark hover:bg-bluelight py-2 px-12 rounded capitalize text-white disabled:opacity-50"
                >
                  {loading ? " Creating Account..." : "Create Account"}
                </button>
              </div>

            </Form>

          )}

        </Formik>





        {otpSent && <Formik initialValues={{
          otp: Array(6).fill("")
        }}
          validationSchema={OTPvalidationSchema}
          enableReinitialize // Allow initialValues to be updated
          onSubmit={(Values) => { console.log(Values) }}

        >
          {({ values, setFieldValue, errors, validateForm, setTouched }) => (
            <Form onSubmit={(e) => {
              e.preventDefault()
              verifyOtp(values.otp)

            }}>


              <div className="m-auto w-1/2 mt-2 ">
                <label htmlFor="otp" className="block text-black font-normal mb-1 text-para">
                  OTP
                </label>
                <div className='flex gap-2 '>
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
                {
                  OTPError && (
                    <p style={{ color: 'red', marginTop: '10px' }}> OTP is Invalid</p>
                  )
                }
                <ErrorMessage name="otp" component="div" className="text-sm mt-2 text-red" />

              </div>

              <div className='mt-10 text-center ltr:lg:text-right rtl:lg:text-left' >

                <button
                  // disabled={isSubmitting || loading}
                  type="submit"
                  className="btn bg-bluedark hover:bg-bluelight py-2 px-12 rounded capitalize text-white disabled:opacity-50"
                >
                  Verify otp
                </button>
              </div>

            </Form>
          )}

        </Formik>}



        <div className="mt-3 text-center font-normal">
          <span className="mr-2">
            The information provided during sign-up will remain
            confidential and will not be shared with third parties. For
            further details,
          </span>
          <p>
            <span className="mr-2"> please refer to our</span>
            <a
              className="text-primary mt-5 hover:text-bluedark"
              href="https://mylapay.com/terms"
              target="_blank"
            >
              Terms of Use &amp; Privacy Policy.
            </a>
          </p>
        </div>

      </div>
    </div>
  );
};

export default SignupForm;
