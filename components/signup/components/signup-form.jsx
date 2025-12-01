
import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';



const validationSchema = Yup.object().shape({

    email_id: Yup.string().email('Invalid email_id').required('email_id is required'),

});

const SignupForm = () => {

    const [loading, setLoading] = useState(false);
    return (
        <div  >
            <Formik
                initialValues={{

                    email_id: "",

                }}
                validationSchema={validationSchema}
            // onSubmit={handleSignup}
            >
                {({ errors, touched, values, setFieldValue, isSubmitting }) => (
                    <Form className="rounded-3xl bg-[#fff] px-4 py-8 lg:px-8 h-full">

                    <div className='py-52 px-28 border-2  rounded border-[#babebf]'>
                        <div >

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
                                <ErrorMessage name="email_id" component="div" className="text-sm mt-2 text-red" />
                            </div>


                        </div>
                        <div className="mt-10 text-center ltr:lg:text-right rtl:lg:text-left">
                            <button disabled={isSubmitting || loading} type="submit" className="btn bg-bluedark hover:bg-bluelight py-2 px-12 rounded capitalize text-white disabled:opacity-50">
                                {loading ? ' Creating Account...' : 'Create Account'}
                            </button>
                        </div>
                        <div className="mt-3 text-center font-normal">
                            <span className="mr-2">By signing up, you agree to our </span>
                            <a className="text-primary mt-5 hover:text-bluedark" href="#">
                                Terms of Use &amp; Privacy Policy.
                            </a>
                        </div>
                        </div>
                    </Form>
                    
                )}
            </Formik>

        </div>
    );
}

export default SignupForm;
