import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useLoginStatus } from "../../hooks/useLoginStatus";
import SupportQueryModel from './SupportQueryModel';
import { useRouter } from 'next/router'
 
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const validationSchema = Yup.object().shape({
  email_id: Yup.string().required("Email ID is required").email('Invalid Email')
   .matches(emailRegex, 'Invalid Email'),
  description: Yup.string().required("Description is required")
  .max(255, 'Description cannot be longer that 255 characters'),
});
console.log("validate");

const SupportQueryForm = ({ setIsOpen }) => {
    const [loading, setLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(true);
  
    const { user, loading: userLoading } = useLoginStatus();
  
    const [isErrorEmail, setIsErrorEmail] = useState(false);
    const [errorMessageEmail, setErrorMessageEmail] = useState(null);
  
   
    const contactUsHanlde = async () => {
    //   const { user, loading: userLoading, isLoggedIn } = useLoginStatus();
    //   console.log("isLoggedIn", isLoggedIn)
  
      let email = document.getElementById('email').value;
      let description = document.getElementById('description').value;
      console.log('email:', email);
      console.log('description:', description);
      let emailValidation = emailRegex.test(email);
      console.log('emailValidation:',emailValidation);
      if(!email || email === '' || !emailValidation){
        //setIsErrorEmail(true);
        return;
      }
      if(!description || description === ''){
        //setIsErrorEmail(true);
        return;
      }
      let values = {
        email_id: email.trim(),
        description: description.trim(),
      };
      try{
        const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/support-mail`, values);
        // const result = response.json();
        console.log(response.data);
        if(response?.status === 200){
          console.log('test');
          setIsOpen(false);
          toast.success("Query submitted Successfully");
        }
        else if(response?.status !== 200){
          toast.error("Error Response");
        }
      }
      catch(error) {
        console.log(error);
        if(error?.status !== 200){
          toast.error("Error Response");
        }
      }
      
      
      // After successful submission
      //setIsSubmitted(true);
     
    }
   
    const handleSubmit = async (values, { setSubmitting, setErrors }) => {
      setLoading(true);
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}v1/query-support`,
          {
            email_id: values.organizationId.trim(),
            description: values.description.trim(),
          }
        );
        setIsOpen(false);
        alert("Query submitted successfully");
      } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
          setErrors({ serverError: error.response.data.error });
        } else {
          setErrors({ serverError: "An error occurred. Please try again." });
          alert("Submission failed: Please try again.");
        }
      } finally {
        setLoading(false);
        setSubmitting(false);
      }
    };
  
    return (
      <div id="IE_section" className="relative z-10 sm:m-0">
        <Formik
          initialValues={{
            email_id: user?.organizationId ? user?.organizationId : "",
            description: ""
          }}
          validationSchema={validationSchema}
          // onSubmit={(values) => {
          //   alert('calling');
          //   console.log(values);
          //   const response = axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}users/support-mail`, values);
          //     toast.success("Query submitted Successfully");
          // }}
          enableReinitialize
        >
          {({ errors, isSubmitting }) => (
            <Form className="rounded-3xl bg-white px-4 py-8 lg:px-8">
              {/* <div className="grid gap-10 md:grid-cols-1 mb-10">
                <div className="relative">
                  <Field
                    type="text"
                    name="organizationId"
                    className="w-full rounded-md border border-gray/30 bg-transparent p-2 font-normal text-para text-sm outline-none transition ltr:pr-12 rtl:pl-12"
                    placeholder=" "
                  />
                  <label className="absolute -top-3 bg-white px-2 font-normal left-3 text-sm text-para">
                    Organization ID
                  </label>
                  <ErrorMessage
                    name="organizationId"
                    component="div"
                    className="text-sm mt-2 text-red"
                  />
                </div>
              </div> */}
  
              <div className="grid gap-10 md:grid-cols-1 mb-10">
                <div className="relative">
                  <Field
                    type="text"
                    // name="userName"
                    name="email_id"
                    className="w-1/3 rounded-md border border-gray/30 bg-transparent p-2 font-normal text-para text-sm outline-none transition ltr:pr-12 rtl:pl-12"
                    placeholder=" "
                    id="email"
                  />
                  <label className="absolute -top-3 bg-white px-2 font-normal left-3 text-sm text-para">
                    Email Id
                  </label>
                {
                  isErrorEmail && (
                    <p>{errorMessageEmail}</p>
                  )
                }
                  <ErrorMessage
                    // name="userName"
                    name="email_id"
                    component="div"
                    className="text-sm mt-2 text-red"
                  />
                </div>
              </div>
  
              <div className="grid gap-10 md:grid-cols-1 mb-10">
                <div className="relative">
                  <Field
                    as="textarea"
                    // name="description"
                    name="description"
                    className="w-1/3 rounded-md border border-gray/30 bg-transparent p-2 font-normal text-para text-sm outline-none transition ltr:pr-12 rtl:pl-12"
                    placeholder=" "
                    id="description"
                  />
                  <label className="absolute -top-3 bg-white px-2 font-normal left-3 text-sm text-para">
                    Description
                  </label>
                  <ErrorMessage
                    name="description"
                    component="div"
                    className="text-sm mt-2 text-red"
                  />
                </div>
              </div>
  
              {errors.serverError && (
                <div className="text-red text-sm mb-4">{errors.serverError}</div>
              )}
  
              <div className="mt-10 text-center ltr:lg:text-right rtl:lg:text-left">
                <button
                  //type="submit"
                  onClick={() => contactUsHanlde()}
                  // className="w-full btn bg-bluedark hover:bg-bluelight py-2 px-12 rounded capitalize text-white disabled:opacity-50"
                  className="w-1/6 btn bg-bluedark hover:bg-bluelight py-2 rounded capitalize text-white"
                 
                >
                  {"Submit"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    );
  };

  export default SupportQueryForm;