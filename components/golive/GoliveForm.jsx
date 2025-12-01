import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Listbox } from "@headlessui/react";
import axios from "axios";
import Select from 'react-select'
import { ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { countryList } from "../../data/countryList";

import { FaRegSquare, FaRegCheckSquare } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import GoliveSuccessModel from "../golive/GoliveSuccessModel";

const products = [
  "3DSS - Merchant Plug-ins",
  "Authorization",
  "Network Tokens",
  "Risk",
  "Dispute",
  "Value Added Services",
  "Webhook",
];


const MylapyaProducts = [
  {value:'Mylapay Secure'},
  {value:'Mylapay Switch'},
  {value:'Mylapay intelleEngine'}
  
]




const type_of_entityOptionsArray = [
  "Cooperatives",
  "Limited Liability Partnership",
  "Partnership",
  "Private Ltd Company",
  "Public Ltd Company",
  "Sec 8 Company",
  "Society",
  "Trust",
];

const productsOptionsArray = [
   "Mylapay-IntelleEngine",
   "IntelleWatch",
   "IntelleSquare",
   "IntelleRecon",
   "IntelleProfit",
   "IntelleSolve",
   "IntelleAdd-ons"
  ];
  const validationSchema = Yup.object().shape({
    description: Yup.string().required("Description is required"),
    email: Yup.string().email("Invalid Email").required("Email is required"),
  });

const GoliveForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tempDate, setTempDate] = useState(false);
  const [description, setdescription] = useState("Hi, I would like to Go Live!");
  const [initialValues, setInitialValues] = useState({
    email: '',
    description: '',
    products:[]
  });

  useEffect(() => {
    const fetchProfileData = async () => {
        try {
        const user=JSON.parse(localStorage.getItem('user'));
        console.log(user)
            setInitialValues({
                email: user.email_id,
                entity_name: user.entity_name,
                entity_id: user.entity_id,
                first_name: user.first_name,
                last_name: user.last_name,
                entity_type: user.entity_type,
                contact_number: user.contact_number,
                country: user.country,
                zip_code: user.zip_code,
                description: description,
            });
        } catch (error) {
            // toast.error('Error while fetching profile data')
        }
    };
 
    fetchProfileData();
}, []);

  const handleGoLive = async (values, setErrors, validateForm, setTouched) => {
    console.log("Values :",values);
    // console.log(initialValues)
    const errors = await validateForm();
    console.log(errors)
    
    console.log("URL : " + `${process.env.NEXT_PUBLIC_BACKEND_URL}users/go-live`);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}users/go-live`,
        values
      );
      console.log("Values ::" + JSON.stringify(values));
      console.log(JSON.stringify(response));
      setIsOpen(true);
    } catch (err) {
      console.log("Error : " + JSON.stringify(err));
      if (err.response) {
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
      //setLoading(false);
      //setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    console.log('description value:', value);
    setdescription(value);
    setInitialValues({...initialValues, description:value});
  }

  return (
    <div>
      <GoliveSuccessModel isOpen={isOpen} setIsOpen={setIsOpen} />
      <div className="pt-12 pb-8">
        <h2 className="text-xl font-bold text-bluedark sm:text-3xl md:text-3xl text-center mb-8 px-2">
          Reach Out To Our Product Manager
        </h2>
        <div className="relative z-10 bg-[#fff] rounded-xl border-gray/20 m-4 sm:m-0">
          {/* <div className="px-4">
                    <p className="text-center mb-4 text-lg text-para max-w-4xl mx-auto">
                        After completing registration, you will be able to test transactions.
                    </p>
                    <p className="text-center mb-4 text-lg text-para max-w-4xl mx-auto">
                        Your information will not be disclosed to third parties.
                    </p>
                </div> */}
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            enableReinitialize
            onSubmit={(values) => {}}
          >
            {({ errors, isSubmitting,values, setFieldValue, setErrors,validateForm, setTouched }) => (
              <Form className="rounded-3xl bg-[#fff] px-4 py-8 lg:px-8">
                <div className="grid gap-10 md:grid-cols-1 mb-10 max-w-md mx-auto ">

                <div className="relative">
                    <Field
                      type="text"
                      name="email"
                      className="w-full rounded-md border border-gray/30 bg-transparent p-2 font-normal text-sm text-para outline-none transition ltr:pr-12 rtl:pl-12"
                      placeholder=" "
                      //values={setInitialValues}
                      disabled
                    />
                    <label className="absolute -top-3 bg-white px-2 font-normal left-3 text-sm text-para">
                      Email
                    </label>
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-sm mt-2 text-red"
                    />
                  </div>
 
                  <div className="relative">
                    <textarea
                      type="text"
                      name="description"
                      className="w-full rounded-md border border-gray/30 bg-transparent p-2 font-normal text-sm text-para outline-none transition ltr:pr-12 rtl:pl-12"
                      placeholder=" "
                      onChange={(e) => handleChange(e)}
                      value={description}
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

                  <div className="relative md:-mt-7">
                    <label className="block font-normal text-sm text-para">
                      Product List
                    </label>
                 
                    <Select isMulti
                    options={MylapyaProducts}
                    value={values.products}
                    onChange={(selected)=>setFieldValue('products',selected)}
                    getOptionLabel={(e)=>e.value}
                    className="text-grayfooter"
                    />

                    {/* <Listbox
                      as="div"
                      value={values.products}
                      onChange={(selectedOption) =>
                        setFieldValue("products", selectedOption)
                      }
                    >
                      {({ open }) => (
                        <>
                          <div className="mt-2 relative">
                            <Listbox.Button className="relative w-full py-2 pl-3 pr-10 text-left bg-white rounded-lg border border-gray/30 cursor-default focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 focus:ring-offset-2 focus:ring-offset-gray-100 sm:text-sm">
                              <span className="block truncate">
                                {values.products
                                  ? values.products
                                  : "Select a product"}
                              </span>
                              <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                <ChevronUpDownIcon
                                  className="w-5 h-5 text-gray-400"
                                  aria-hidden="true"
                                />
                              </span>
                            </Listbox.Button>
                            <Listbox.Options className="absolute z-10 mt-1 w-full bg-white max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                              {MylapyaProducts.map((product, index) => (
                                <Listbox.Option
                                  key={index}
                                  className={({ active }) =>
                                    `cursor-default select-none relative py-2 pl-10 pr-4 ${active ? "" : ""
                                    }`
                                  }
                                  value={product}
                                >
                                  {({ selected }) => (
                                    <>
                                      <span
                                        className={`block truncate text-bluedark ${selected ? "font-medium" : "font-normal"
                                          }`}
                                      >
                                        {product}
                                      </span>
                                      {selected ? (
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-indigo-600">
                                          <FaRegCheckSquare
                                            className="w-5 h-5 text-bluedark"
                                            aria-hidden="true"
                                          />
                                        </span>
                                      ) : (
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-indigo-600">
                                          <FaRegSquare
                                            className="w-5 h-5 text-bluedark"
                                            aria-hidden="true"
                                          />
                                        </span>
                                      )}
                                    </>
                                  )}
                                </Listbox.Option>
                              ))}
                            </Listbox.Options>
                          </div>
                        </>
                      )}
                    </Listbox> */}
                    <ErrorMessage
                      name="entity_type"
                      component="div"
                      className="text-sm mt-2 text-red"
                    />
                  </div>




                </div>
                {errors.serverError && (
                  <div className="text-sm text-red mt-2 text-center">
                    {errors.serverError}
                  </div>
                )}
                <div className="mt-10 text-center ltr:lg:text-right rtl:lg:text-left">
                  <button
                    disabled={isSubmitting || loading}
                    type="button"
                    onClick={() => handleGoLive(values, setErrors, validateForm, setTouched)}
                    className="btn bg-bluedark hover:bg-bluelight py-2 px-12 rounded capitalize text-white disabled:opacity-50"
                  >
                    {loading ? "Loading..." : "Request"}
                  </button>
                </div>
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
                {/* <div className="mt-3 text-center font-normal">
                                <span className="mr-2">By signing up, you agree to our </span>
                                <a className="text-primary mt-5 hover:text-bluedark" href="https://mylapay.com/terms" target="_blank">
                                    Terms of Use &amp; Privacy Policy.
                                </a>
                            </div> */}
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default GoliveForm;
