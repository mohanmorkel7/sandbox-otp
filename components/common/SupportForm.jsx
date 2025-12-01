import { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Listbox } from "@headlessui/react";
import { useLoginStatus } from "../../hooks/useLoginStatus";
import SupportQueryModel from "./SupportQueryModel";
import { useRouter } from "next/router";
import { ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { FaRegSquare, FaRegCheckSquare } from "react-icons/fa";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// const arrayOf_IssueType = ['Login / Access Issue ', 'Technical Bug / Error ', 'Sandbox Setup ', 'Performance Issue ', 'General Inquiry '];
const arrayOf_PriorityLevel = ["Low ", "Medium", "High", "Critical"];
const arrayOf_IssueCategory = ["General", "Technical"];
const arrayOf_IssueType = {
  General: ["Profile Edit", "Product Clarification", "Other"],
  Technical: ["Bug / Error", "Performance", "Sandbox Setup"],
};

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const validationSchema = Yup.object().shape({
  full_name: Yup.string()
    .required("Full Name is required")
    .matches(/^[A-Za-z]+(\s[A-Za-z]+)*$/, "Invalid Full Name")
    .max(30, "Full Name must be at most 30 characters"),
  email_id: Yup.string()
    .required("Email ID is required")
    .email("Invalid Email"),
  issue_type: Yup.string().required("Issue Type is required"),
  issue_category: Yup.string().required("Issue Category is required"),
  priority_level: Yup.string().required("Priority level is required"),
  issue_description: Yup.string()
    .required("Description is required")
    .max(255, "Description cannot be longer than 255 characters"),
  file: Yup.mixed()
    .required("File is required")
    .test("fileSize", "File size is too large, max size is 5MB", (value) => {
      return value && value.size <= 5 * 1024 * 1024; // max size 5MB
    })
    .test("fileType", "Unsupported file type", (value) => {
      return (
        value &&
        [
          "image/jpeg",
          "image/png",
          "application/pdf",
          "text/plain",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(value.type)
      );
    }),
});
console.log("validate");

const SupportQueryForm = () => {
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(true);

  const { user, loading: userLoading } = useLoginStatus();
  const [fetchData, setfetchData] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isFileError, setIsFileError] = useState({});
  const [isError, setIsError] = useState({});
  const [errorMessageEmail, setErrorMessageEmail] = useState(null);
  const [SelectedCategory, setSelectedCategory] = useState("General");
  const [SelectedType, setSelectedType] = useState(
    arrayOf_IssueType["General"] ? arrayOf_IssueType["General"][0] : ""
  );

  const [User, setUser] = useState(null);
  const [initialValues, setinitialValues] = useState({
    full_name: "",
    email_id: "",
    issue_type: "",
    issue_category: "",
    priority_level: "",
    issue_description: "",
    file: null,
    entity_id: "",
    entity_name: "",
  });

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "application/pdf",
    "text/plain",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  // const [FirstName, setFirstName] = useState("");
  // const [LastName, setLastName] = useState("");
  // const [emailId, setemailId] = useState("");

  useEffect(() => {
    console.log("selectedType", SelectedType);
    console.log("SelectedCategory", SelectedCategory);
    if (typeof Window !== "undefined") {
      const userInfo = localStorage.getItem("user");
      if (userInfo) {
        const val = JSON.parse(userInfo);
        const FullName = val.first_name.concat(" ", val.last_name);
        console.log("value", val);
        console.log("value", val.email_id);
        setinitialValues({
          ...initialValues,
          full_name: FullName,
          email_id: val.email_id,
          entity_id: val.entity_id,
          entity_name: val.entity_name,
        });
      } else {
        localStorage.removeItem("user");
      }

      // if (userInfo) {
      //     setUser(JSON.parse(userInfo));
      //     console.log(User);
      // } else {
      //     // localStorage.removeItem('user');
      // }
      console.log("local storage values", userInfo);
    }
  }, [fetchData]);

  console.log("User", User);

  const handleCancel = () => {
    setIsOpen(false);
    document.getElementById("support").style.display = "flex";
    // Formik.resetForm({values : { issue_type : "", issue_category : "", priority_level : "", issue_description : "", file : null}})
  };

  const handleSubmit = async (values, errors) => {
    setinitialValues({
      ...initialValues,
      full_name: "",
      email_id: "",
      issue_type: "",
      issue_category: "",
      priority_level: "",
      issue_description: "",
      file: null,
      entity_id: "",
      entity_name: "",
    });

    //console.log(values);

    // formik.resetForm({
    //     values : {full_name : "", email_id: "",  issue_type : "", issue_category:"", priority_level: "",  issue_description: "",  file: null, entity_id : "", entity_name : ""}
    // })

    console.log("values", values);

    setfetchData(!fetchData);
    console.log("button clicked", values);
    console.log("errors", errors);
    try {
      // const err = await validateForm();
      // console.log("err", err);
      // setIsError(err);
      const fileData = document.getElementById("file").files[0];
      console.log("fileData:", fileData);
      if (fileData && fileData.size > 5 * 1024 * 1024) {
        console.log("File size exceed");
        setIsFileError({ file: "File size exceed, max size is 5MB" });

        return;
      } else if (fileData && !allowedTypes.includes(fileData.type)) {
        console.log("Unsupported file type");
        setIsFileError({ file: "Unsupported file type" });
        return;
      }

      const formValues = new FormData();
      console.log("formValues", formValues);
      formValues.append("file", fileData);
      formValues.append("full_name", values.full_name);
      formValues.append("issue_type", values.issue_type);
      formValues.append("issue_category", values.issue_category);
      formValues.append("priority_level", values.priority_level);
      formValues.append("issue_description", values.issue_description);
      formValues.append("entity_id", values.entity_id);
      formValues.append("entity_name", values.entity_name);
      formValues.append("email_id", values.email_id);

      console.log("formValues", formValues);
      // setIsOpen(true);

      document.getElementById("file").value = "";
      // if (Object.keys(errors).length === 0){
      console.log("Before The Api Call");
      let response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}users/support-mail`,
        formValues,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("response", response);
      if (response.status === 200) {
        alert("Query submitted successfully");
        setIsOpen(true);
        document.getElementById("support").style.display = "none";
      }

      // }

      return;
    } catch (error) {
      console.log("catch error", error);
    }
  };

  return (
    <div id="IE_section" className="relative z-10 sm:m-0">
      <div className="relative z-10 bg-[#fff] rounded-xl border-gray/20 m-4 sm:m-0 pt-10">
        {/* <div className="px-4">
                    <p className="text-center mb-4 text-lg text-para max-w-4xl mx-auto">
                        After completing registration, you will be able to test transactions.
                    </p>
                    <p className="text-center mb-4 text-lg text-para max-w-4xl mx-auto">
                        Your information will not be disclosed to third parties.
                    </p>
                </div> */}
        {/* <div className="text-center lg:max-w-[754px] ltr:lg:text-left rtl:lg:text-right pb-7"> */}
        <h4
          className="text-center text-xl font-bold text-bluedark xl:text-2xl mb-5"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Contact Us Form
        </h4>
        {/* </div> */}

        <Formik
          // initialValues={{
          //     full_name:"",
          //     email_id: "",
          //     Issue_Type: "",
          //     Priority_level: "",
          //     description: "",
          //     attachment: null,
          // }}
          initialValues={initialValues}
          enableReinitialize={true}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
          // onSubmit={(values) => {
          //   console.log(values);
          // }}
        >
          {({
            errors,
            touched,
            values,
            setFieldValue,
            isSubmitting,
            validateForm,
            resetForm,
          }) => (
            <Form className="rounded-3xl bg-[#fff] px-4 py-8 lg:px-8">
              <div className="grid gap-10 md:grid-cols-2 mb-10">
                <div className="relative">
                  <Field
                    type="text"
                    name="full_name"
                    className="w-full rounded-md border border-gray/30 bg-transparent p-2 font-normal text-para text-sm outline-none transition ltr:pr-12 rtl:pl-12"
                    // className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                    placeholder=" "
                    value={values.full_name}
                    disabled
                  />
                  <label className="absolute -top-3 bg-white px-2 font-normal left-3 text-sm text-para">
                    Full Name
                  </label>

                  <ErrorMessage
                    name="full_name"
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
                    disabled
                    value={values.email_id}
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

                <div className="relative md:-mt-7">
                  <label className="block font-normal text-sm text-para">
                    Issue Category
                  </label>
                  <Listbox
                    as="div"
                    value={values.issue_category}
                    onChange={(selectedOption) => {
                      setSelectedCategory(selectedOption);
                      setSelectedType(arrayOf_IssueType[selectedOption][0]);
                      setFieldValue("issue_category", selectedOption);
                    }}
                  >
                    {({ open }) => (
                      <>
                        <div className="mt-2 relative">
                          <Listbox.Button className="relative w-full py-2 pl-3 pr-10 text-left bg-white rounded-lg border border-gray/30 cursor-default focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 focus:ring-offset-2 focus:ring-offset-gray-100 sm:text-sm">
                            <span className="block truncate">
                              {values.issue_category
                                ? values.issue_category
                                : "Select a Type of Issue Category"}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                              <ChevronUpDownIcon
                                className="w-5 h-5 text-gray-400"
                                aria-hidden="true"
                              />
                            </span>
                          </Listbox.Button>
                          <Listbox.Options className="absolute z-10 mt-1 w-full bg-white max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                            {arrayOf_IssueCategory.map((product, index) => (
                              <Listbox.Option
                                key={index}
                                className={({ active }) =>
                                  `cursor-default select-none relative py-2 pl-10 pr-4 ${
                                    active ? "" : ""
                                  }`
                                }
                                value={product}
                              >
                                {({ selected }) => (
                                  <>
                                    <span
                                      className={`block truncate text-bluedark ${
                                        selected ? "font-medium" : "font-normal"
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
                  </Listbox>

                  {errors.issue_category && touched.issue_category && (
                    <div className="text-sm mt-2 text-red">
                      {errors.issue_category}
                    </div>
                  )}
                </div>

                <div className="relative md:-mt-7">
                  <label className="block font-normal text-sm text-para">
                    Issue Type
                  </label>
                  <Listbox
                    as="div"
                    value={values.issue_type}
                    onChange={(selectedOption) => {
                      setSelectedType(selectedOption);

                      setFieldValue("issue_type", selectedOption);
                    }}
                  >
                    {({ open }) => (
                      <>
                        <div className="mt-2 relative">
                          <Listbox.Button className="relative w-full py-2 pl-3 pr-10 text-left bg-white rounded-lg border border-gray/30 cursor-default focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 focus:ring-offset-2 focus:ring-offset-gray-100 sm:text-sm">
                            <span className="block truncate">
                              {values.issue_type
                                ? values.issue_type
                                : "Select a Type of Issue"}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                              <ChevronUpDownIcon
                                className="w-5 h-5 text-gray-400"
                                aria-hidden="true"
                              />
                            </span>
                          </Listbox.Button>
                          <Listbox.Options className="absolute z-10 mt-1 w-full bg-white max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                            {arrayOf_IssueType[SelectedCategory].map(
                              (product, index) => (
                                <Listbox.Option
                                  key={index}
                                  className={({ active }) =>
                                    `cursor-default select-none relative py-2 pl-10 pr-4 ${
                                      active ? "" : ""
                                    }`
                                  }
                                  value={product}
                                >
                                  {({ selected }) => (
                                    <>
                                      <span
                                        className={`block truncate text-bluedark ${
                                          selected
                                            ? "font-medium"
                                            : "font-normal"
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
                              )
                            )}
                          </Listbox.Options>
                        </div>
                      </>
                    )}
                  </Listbox>
                  {/* <ErrorMessage name="Issue_Type" component="div" className="text-sm mt-2 text-red" /> */}
                  {/* {isError&& isError.issue_type &&(
                                        <div className="text-sm mt-2 text-red">{isError.issue_type}</div>
                                    )} */}
                  {errors.issue_type && touched.issue_type && (
                    <div className="text-sm mt-2 text-red">
                      {errors.issue_type}
                    </div>
                  )}
                </div>

                <div className="relative md:-mt-7">
                  <label className="block font-normal text-sm text-para">
                    Priority Level
                  </label>

                  <Listbox
                    as="div"
                    value={values.priority_level}
                    onChange={(selectedOption) =>
                      setFieldValue("priority_level", selectedOption)
                    }
                  >
                    {({ open }) => (
                      <>
                        <div className="mt-2 relative">
                          <Listbox.Button className="relative w-full py-2 pl-3 pr-10 text-left bg-white rounded-lg border border-gray/30 cursor-default focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 focus:ring-offset-2 focus:ring-offset-gray-100 sm:text-sm">
                            <span className="block truncate">
                              {values.priority_level
                                ? values.priority_level
                                : "Select a Type of Priority Level"}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                              <ChevronUpDownIcon
                                className="w-5 h-5 text-gray-400"
                                aria-hidden="true"
                              />
                            </span>
                          </Listbox.Button>
                          <Listbox.Options className="absolute z-10 mt-1 w-full bg-white max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                            {arrayOf_PriorityLevel.map((product, index) => (
                              <Listbox.Option
                                key={index}
                                className={({ active }) =>
                                  `cursor-default select-none relative py-2 pl-10 pr-4 ${
                                    active ? "" : ""
                                  }`
                                }
                                value={product}
                              >
                                {({ selected }) => (
                                  <>
                                    <span
                                      className={`block truncate text-bluedark ${
                                        selected ? "font-medium" : "font-normal"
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
                  </Listbox>
                  {/* <ErrorMessage name="Priority_level" component="div" className="text-sm mt-2 text-red" /> */}
                  {/* {isError&& isError.priority_level &&(
                                        <div className="text-sm mt-2 text-red">{isError.priority_level}</div>
                                    )} */}
                  {errors.priority_level && touched.priority_level && (
                    <div className="text-sm mt-2 text-red">
                      {errors.priority_level}
                    </div>
                  )}
                </div>

                <div className="relative">
                  <input
                    name="file"
                    type="file"
                    className="w-full rounded-md border border-gray/30 bg-transparent p-2 font-normal text-para text-sm outline-none transition ltr:pr-12 rtl:pl-12"
                    id="file"
                    onChange={(event) => {
                      const file = event.currentTarget.files[0];
                      console.log("file", file);
                      setFieldValue("file", file); // Set the file in Formik state
                    }}
                  />
                  <label className="absolute -top-3 bg-white px-2 font-normal left-3 text-sm text-para">
                    Attachment
                  </label>
                  {/* Display error message for the file input */}
                  {errors.file && touched.file && (
                    <div className="text-sm mt-2 text-red">{errors.file}</div>
                  )}
                </div>
              </div>
              <div className="grid gap-10 md:grid-cols-1 mb-10">
                <div className="relative">
                  <Field
                    as="textarea"
                    // name="description"
                    name="issue_description"
                    className="w-full rounded-md border border-gray/30 bg-transparent p-2 font-normal text-para text-sm outline-none transition ltr:pr-12 rtl:pl-12"
                    placeholder="Provide a detailed description of the problem, including steps to reproduce, error messages, and screenshots if available"
                    id="description"
                  />
                  <label className="absolute -top-3 bg-white px-2 font-normal left-3 text-sm text-para">
                    Issue Description
                  </label>
                  {/* <ErrorMessage
                                        name="issue_description"
                                        component="div"
                                        className="text-sm mt-2 text-red"
                                    /> */}

                  {errors.issue_description && touched.issue_description && (
                    <div className="text-sm mt-2 text-red">
                      {errors.issue_description}
                    </div>
                  )}
                  {/* {isError&& isError.issue_description &&(
                                        <div className="text-sm mt-2 text-red">{isError.issue_description}</div>
                                    )} */}
                </div>
              </div>

              <div className="mt-10 text-center ltr:lg:text-right rtl:lg:text-left">
                <button
                  //onClick={() => handleSubmit(values, errors, validateForm, resetForm)}
                  type="submit"
                  className="btn bg-bluedark hover:bg-bluelight py-2 px-12 rounded capitalize text-white disabled:opacity-50"
                >
                  Submit
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
      <SupportQueryModel
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        handleCancel={handleCancel}
      />
    </div>
  );
};

export default SupportQueryForm;
