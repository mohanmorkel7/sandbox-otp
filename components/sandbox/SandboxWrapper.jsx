import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import axios from "axios";
import { Disclosure } from "@headlessui/react";
import { IoMenuSharp, IoShieldCheckmarkOutline } from "react-icons/io5";
import { IoMdClose, IoMdHome } from "react-icons/io";
import { GoDatabase} from "react-icons/go";
// import  SiMicrosoftaccess from "react-icons/si/index";
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from "react-icons/fa";
// import { SiAuthelia } from "react-icons/si";
import { MdOutlineToken, MdOutlinePayments } from "react-icons/md";
import { LiaFighterJetSolid } from "react-icons/lia";
import { GrBusinessService } from "react-icons/gr";
import { PiWebhooksLogo } from "react-icons/pi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
// import { BsPlugin } from "react-icons/bs";
import { HiOutlineHome } from "react-icons/hi";
import Sandbox from "./SandboxForm";
import ProfileDropDown from "./ProfileDropDown";
import { useLoginStatus } from "../../hooks/useLoginStatus";
import mylapaylogo from "../../public/mylapaylogo.png";
import ProductLandingPage from "../product-landingpage/ProductLandingPage";
import ProductManagement from "../product-management/ProductManagement";
import KeyManagement from "./KeyManagement";
import PaymentGatewayForm from "./PaymentGatewayForm";
import SupportQueryForm from "../common/SupportForm";
import Faq from "../common/SupportFaq";
import SupportMain from "../common/SupportMain";
import FaqQuery from "../common/FaqQuery";
import FAQPage from "../common/SupportFaqPage";
import FAQAllQueries from "../common/FAQAllQueries";
import PaymentGatewayInput from "../Payment Gatway/PaymentGateway-backup";
// import PaymentGateway from "../Payment Gatway/PaymentGateway";


function SandboxWrapper() {
  const [showSidebar, setShowSidebar] = useState(false);
  const [sandboxPageData, setSandboxPageData] = useState({});
  const [productManagementData, setProductManagementData] = useState({});
  const [selectedProducts, setSelectedProducts] = useState({});
  const [dataLoading, setDataLoading] = useState(true);
  const [isOnboarding, setisOnboarding] = useState(false);
  const [is3DS, setis3DS] = useState(false);
  const [isAuthorization, setisAuthorization] = useState(false);
  const [isPaymentGateway, setisPaymentGateway] = useState(false);
  const [isNetworkToken, setisNetworkToken] = useState(false);
  const [isRisk, setisRisk] = useState(false);
  const [isDispute, setisDispute] = useState(false);
  const [isVAS, setisVAS] = useState(false);
  const [isWebHook, setisWebHook] = useState(false);
  const [isSupportOpen, setisSupportOpen] = useState(false);
  const { user, token } = useLoginStatus();
  const router = useRouter();
  const { query } = router;
  const [qno, setQno] = useState([]);
  const [faqPage, setFaqPage] = useState(false);

  useEffect(() => {
    setQno([]);
    setFaqPage(false);
    const dataLoadNotRequiredRoutes = [
      "Product-Management",
      "Key-Management",
      "Product-LandingPage",
      "Payment-Gateway",
      "Contact-Support",
      "FAQ",
    ];
    if (query?.api && !dataLoadNotRequiredRoutes.includes(query?.api)) {
      // FETCHING SANDBOX API Page Data from Database
      if (query.api.includes("FAQ")) {
        const q = query.api.split("/");
        setQno(q);
        setFaqPage(true);
      }
      setDataLoading(true);
      axios
        .get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}sandbox-page-data/${query?.api}`
        )
        .then((res) => {
          setSandboxPageData(res.data.data);
          setDataLoading(false);
        })
        .catch((err) => {
          console.log("catch error", err);
          setSandboxPageData({});
          setDataLoading(false);
        });
    } else {
      setDataLoading(false);
    }
  }, [query?.api]);

  useEffect(() => {
    if (token) {
      // axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}product-management`, {
      //     headers: {
      //         Authorization: token
      //     }
      // })
      // .then(res => {
      //     setProductManagementData(res.data);
      // })
      // .catch(err => {
      //     setSandboxPageData({})
      //     console.log(err)
      // })

      const user = JSON.parse(localStorage.getItem("user"));
      axios
        .get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}product-management/fetch-selected-products`,
          {
            headers: {
              Authorization: "JWT " + token,
              entityid: user.entity_id,
            },
          }
        )
        .then((res) => {
          const response = res.data;
          setSelectedProducts(response);
          const selectApplications = res.data;
          const ds = "3DSSecure";
          if (selectApplications) {
            if (selectApplications.products.risk) {
              setisRisk(true);
            }
            if (selectApplications.products["3DSSecure"]) {
              setis3DS(true);
            }
            // if(selectApplications[0].onboarding){
            //     setisOnboarding(true)
            // }
            if (selectApplications.products.authorization) {
              setisAuthorization(true);
            }
            // if(selectApplications[0].paymentGateway){
            //     setisPaymentGateway(true)
            // }
            if (selectApplications.products.networkTokens) {
              setisNetworkToken(true);
            }
            if (selectApplications.products.dispute) {
              setisDispute(true);
            }
            if (selectApplications.products.valueAddedServices) {
              setisVAS(true);
            }
            if (selectApplications.products.webhooks) {
              setisWebHook(true);
            }
          }
        })
        .catch((err) => {
          setSelectedProducts({});
        });
    }
  }, [token]);

  useEffect(() => {
    console.log("inside useEffect");
    if (token) {
      console.log("inside if");
    }
  }, [token]);

  // useEffect(() => {
  //     console.log("token : ",token)
  //     if (!token) return;
  //     const user=JSON.parse(localStorage.getItem('user'));
  //     console.log("====user======",user.entity_id)
  //     axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}product-management/fetch-selected-products`,
  //         {
  //         "client_id":user.entity_id,
  //     },{
  //         headers: {
  //             Authorization: token,
  //             // Authorization: 'JWT '+token,
  //             entityid : user.entity_id

  //         },
  //     })
  //         .then(res => {
  //             setSelectedProducts(res.data);
  //             console.log("=====selectedProducts=======",selectedProducts);
  //             console.log("=====response=======",res)

  //         })
  //         .catch(err => {
  //             setSelectedProducts({})
  //             console.log("====err======",err)
  //         })

  //     // const selectApplications=[
  //     //     {
  //     //         "Risk":true,
  //     //         "threeDs":true,
  //     //         // "onboarding":true
  //     //     }
  //     // ]

  //     const selectApplications={
  //         "success": true,
  //         "message": "Produtcs selected by user: ACERTEC_97947029 fetched successfully",
  //         "products": {
  //             "DSSecure": true,
  //             "authorization": true,
  //             "dispute": false,
  //             "networkTokens": false,
  //             "risk": false,
  //             "valueAddedServices": false,
  //             "webhooks": false
  //         }
  //     }

  //     if(selectApplications){
  //         if(selectApplications.products.risk){
  //             setisRisk(false)
  //         }
  //         if(selectApplications.products.DSSecure){
  //             setis3DS(false)
  //         }
  //         // if(selectApplications[0].onboarding){
  //         //     setisOnboarding(false)
  //         // }
  //         if(selectApplications.products.authorization){
  //             setisAuthorization(false)
  //         }
  //         // if(selectApplications[0].paymentGateway){
  //         //     setisPaymentGateway(false)
  //         // }
  //         if(selectApplications.products.networkTokens){
  //             setisNetworkToken(false)
  //         }
  //         if(selectApplications.products.dispute){
  //             setisDispute(false)
  //         }
  //         if(selectApplications.products.valueAddedServices){
  //             setisVAS(false)
  //         }
  //         if(selectApplications.products.webhooks){
  //             setisWebHook(false)
  //         }
  //     }
  // }, [token])

  const handleSupport = () => {
    console.log("support Button clicked");
  };

  const apisAndcontentNotReadyPages = [
    "Status",
    "Network-Tokens",
    "Risk-Check",
    "Report-Fraud",
    "Dispute-Check",
    "Dispute-Action",
    "Fx-Checker",
    "BIN-Checker",
    "MCC-Checker",
    "Cost-Checker",
    "Disputes",
    "Risky-transaction",
  ];

  return (
    <div>
      <div className=" flex min-h-screen relative">
        <div
          className={`${showSidebar ? "block" : "hidden"
            } sm:block h-screen fixed sm:sticky top-0 bg-primary text-white`}
        >
          <div className="flex flex-row bg-gray-100"
            style={{
              height: "85vh",
              overflow: "auto"
            }}
          >
            <div className="flex flex-col w-56 bg-white overflow-hidden">
              <div className="flex items-center sm:justify-center p-4 gap-x-5 bg-white">
                <div className="block sm:hidden">
                  {showSidebar ? (
                    <button onClick={() => setShowSidebar(false)}>Close</button>
                  ) : (
                    <button onClick={() => setShowSidebar(true)}>Open</button>
                  )}
                </div>

                <Link href="/" className="-m-1.5 p-1.5">
                  <img className="h-8 w-auto" src={mylapaylogo.src} alt="" />
                </Link>
              </div>
              <ul
                className="flex flex-col py-4 bg-white"
                style={{
                  maxHeight: "85vh",
                  overflowY: "auto",
                  overflowX: "hidden",
                }}
              >
                <li>
                  <button
                    className={`
                                            flex w-full pr-4 flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                            ${query?.api === "Payment-Gateway"
                        ? "text-primary"
                        : "text-bluedark"
                      } 
                                       `}
                    onClick={() =>
                      router.push("/sandbox?api=Product-LandingPage")
                    }
                  >
                    <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                      <HiOutlineHome size="1.3rem" />
                    </span>
                    <span className="text-sm font-medium text-left">Home</span>
                  </button>
                </li>

                <li>
                  <button
                    className={`
                                            flex w-full pr-4 flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                            ${query?.api === "Network-Tokens"
                        ? "text-primary"
                        : "text-bluedark"
                      } 
                                       `}
                    onClick={() =>
                      router.push("/sandbox?api=Product-Management")
                    }
                  >
                    <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                      <GrBusinessService />
                    </span>
                    <span className="text-sm font-medium text-left">
                      Product Management
                    </span>
                  </button>
                </li>
                <Disclosure as="li" defaultOpen={false}>
                  {({ open }) => (
                    <>
                      <Disclosure.Button
                        disabled={isOnboarding}
                        className={`
                                            flex w-full pr-4 flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                            ${["Payment-Aggregator"].includes(
                          query?.api
                        )
                            ? "text-primary"
                            : "text-bluedark "
                          }
                                       `}
                      >
                        <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                          <MdOutlineToken />
                        </span>
                        <span className="text-sm font-medium">Onboarding</span>

                        <span className="inline-block ml-auto">
                          {open ? (
                            <FaChevronUp className="inline-flex items-center justify-center h-5 w-5" />
                          ) : (
                            <FaChevronDown className="inline-flex items-center justify-center h-5 w-5" />
                          )}
                        </span>
                      </Disclosure.Button>
                      <Disclosure.Panel className="text-gray-500 pl-10">
                        <button
                          onClick={() =>
                            router.push("/sandbox?api=Payment-Aggregator")
                          }
                          // disabled={!productManagementData?.authorization?.capture}
                          className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api ===
                              "Payment-Aggregator"
                              ? "text-primary"
                              : "text-bluedark"
                            }
                                             disabled:opacity-50
                                        `}
                        >
                          <span className="text-sm font-medium">
                            Payment Aggregator
                          </span>
                        </button>

                        <button
                          onClick={() =>
                            router.push(
                              "/sandbox?api=Payment-Aggregator-Update"
                            )
                          }
                          // disabled={!productManagementData?.authorization?.capture}
                          className={`flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api ===
                              "Payment-Aggregator-Update"
                              ? "text-primary"
                              : "text-bluedark"
                            }
                                             disabled:opacity-50
                                        `}
                        >
                          <span className="align-left-custom text-sm font-medium">
                            Payment Aggregator Update
                          </span>
                        </button>

                        <button
                          onClick={() => router.push("/sandbox?api=Merchant")}
                          // disabled={!productManagementData?.authorization?.capture}
                          className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Merchant"
                              ? "text-primary"
                              : "text-bluedark"
                            }
                                             disabled:opacity-50
                                        `}
                        >
                          <span className="text-sm font-medium">Merchant</span>
                        </button>

                        <button
                          onClick={() =>
                            router.push("/sandbox?api=Merchant-Update")
                          }
                          // disabled={!productManagementData?.authorization?.capture}
                          className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Merchant-Update"
                              ? "text-primary"
                              : "text-bluedark"
                            }
                                             disabled:opacity-50
                                        `}
                        >
                          <span className="text-sm font-medium">
                            Merchant Update
                          </span>
                        </button>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
{/* 
                <li>
                  <button
                    className={`
                                            flex w-full pr-4 flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                            ${query?.api === "Payment-Gateway"
                        ? "text-primary"
                        : "text-bluedark"
                      } 
                                       `}
                    onClick={() =>
                      router.push("/sandbox?api=Payment-Gateway")
                    }
                  >
                    <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                      <HiOutlineHome size="1.3rem" />
                    </span>
                    <span className="text-sm font-medium text-left">Payment Gateway</span>
                  </button>
                </li> */}

                {is3DS && (
                  <Disclosure as="li" defaultOpen={false}>
                    {({ open }) => (
                      <>
                        <Disclosure.Button
                          className={`
                                            flex w-full pr-4 flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                            ${query?.api === "3DSS-v2.3" ||
                              query?.api === "3DSS-v2.2"
                              ? "text-primary"
                              : "text-bluedark"
                            }
                                       `}
                        >
                          <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                            <IoShieldCheckmarkOutline />
                          </span>
                          <span className="text-sm font-medium">
                            3DS Secure
                          </span>

                          <span className="inline-block ml-auto">
                            {open ? (
                              <FaChevronUp className="inline-flex items-center justify-center h-5 w-5" />
                            ) : (
                              <FaChevronDown className="inline-flex items-center justify-center h-5 w-5" />
                            )}
                          </span>
                        </Disclosure.Button>
                        <Disclosure.Panel className="text-gray-500 pl-10">
                          <button
                            onClick={() =>
                              router.push("/sandbox?api=3DSS-v2.3")
                            }
                            // disabled={!productManagementData?.risk?.riskCheck}
                            className={`
        flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
        ${query?.api === "3DSS-v2.3" ? "text-primary" : "text-bluedark"}
        disabled:opacity-50
    `}
                          >
                            <span className="text-sm font-medium">
                              3DSS-v2.3
                            </span>
                          </button>

                          <button
                            onClick={() =>
                              router.push("/sandbox?api=3DSS-v2.2")
                            }
                            // disabled={!productManagementData?.risk?.reportFraud}
                            className={`
        flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
        ${query?.api === "3DSS-v2.2" ? "text-primary" : "text-bluedark"}
        disabled:opacity-50
    `}
                          >
                            <span className="text-sm font-medium">
                              3DSS-v2.2
                            </span>
                          </button>
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>
                )}

                {isAuthorization && (
                  <Disclosure as="li" defaultOpen={false}>
                    {({ open }) => (
                      <>
                        <Disclosure.Button
                          className={`
                                            flex w-full pr-4 flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                            ${query?.api === "Payments" ||
                              query?.api === "Reversal" ||
                              query?.api === "Capture" ||
                              query?.api === "Refund" ||
                              query?.api === "Void" ||
                              query?.api === "Status"
                              ? "text-primary"
                              : "text-bluedark"
                            }
                                       `}
                        >
                          <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                            <GoDatabase />
                          </span>
                          <span className="text-sm font-medium text-left">
                            Authorization
                          </span>

                          <span className="inline-block ml-auto">
                            {open ? (
                              <FaChevronUp className="inline-flex items-center justify-center h-5 w-5" />
                            ) : (
                              <FaChevronDown className="inline-flex items-center justify-center h-5 w-5" />
                            )}
                          </span>
                        </Disclosure.Button>
                        <Disclosure.Panel className="text-gray-500 pl-10">
                          <button
                            onClick={() => router.push("/sandbox?api=Payments")}
                            // disabled={!productManagementData?.authorization?.payments}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Payments"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="text-sm font-medium">
                              Payments
                            </span>
                          </button>

                          <button
                            onClick={() => router.push("/sandbox?api=Reversal")}
                            // disabled={!productManagementData?.authorization?.reversal}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Reversal"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="text-sm font-medium">
                              Reversal
                            </span>
                          </button>

                          <button
                            onClick={() => router.push("/sandbox?api=Capture")}
                            // disabled={!productManagementData?.authorization?.capture}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Capture"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="text-sm font-medium">Capture</span>
                          </button>

                          <button
                            onClick={() => router.push("/sandbox?api=Refund")}
                            // disabled={!productManagementData?.authorization?.refund}
                            className={`
        flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
        ${query?.api === "Refund" ? "text-primary" : "text-bluedark"}
        disabled:opacity-50
    `}
                          >
                            <span className="text-sm font-medium">Refund</span>
                          </button>

                          <button
                            onClick={() => router.push("/sandbox?api=Void")}
                            // disabled={!productManagementData?.authorization?.void}
                            className={`
        flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
        ${query?.api === "Void" ? "text-primary" : "text-bluedark"}
        disabled:opacity-50
    `}
                          >
                            <span className="text-sm font-medium">Void</span>
                          </button>

                          <button
                            onClick={() => router.push("/sandbox?api=Status")}
                            // disabled={!productManagementData?.authorization?.status}
                            className={`
        flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
        ${query?.api === "Status" ? "text-primary" : "text-bluedark"}
        disabled:opacity-50
    `}
                          >
                            <span className="text-sm font-medium">Status</span>
                          </button>
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>
                )}


                {isAuthorization && (
                  <Disclosure as="li" defaultOpen={false}>
                    {({ open }) => (
                      <>
                        <Disclosure.Button
                          className={`
                                            flex w-full pr-4 flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                            ${query?.api === "Payments" ||
                              query?.api === "Reversal" ||
                              query?.api === "Capture" ||
                              query?.api === "Refund" ||
                              query?.api === "Void" ||
                              query?.api === "Status"
                              ? "text-primary"
                              : "text-bluedark"
                            }
                                       `}
                        >
                          <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                            <HiOutlineHome size="1.3rem" />
                          </span>
                          <span className="text-sm font-medium text-left">
                            Payment Gateway
                          </span>

                          <span className="inline-block ml-auto">
                            {open ? (
                              <FaChevronUp className="inline-flex items-center justify-center h-5 w-5" />
                            ) : (
                              <FaChevronDown className="inline-flex items-center justify-center h-5 w-5" />
                            )}
                          </span>
                        </Disclosure.Button>
                        <Disclosure.Panel className="text-gray-500 pl-10">
                          <button
                            onClick={() => router.push("/sandbox?api=Payment-Gateway")}
                            // disabled={!productManagementData?.authorization?.payments}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Payment-Gateway"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="text-sm font-medium">
                              Payments
                            </span>
                          </button>

                          <button
                            onClick={() => router.push("/sandbox?api=Reversal")}
                            // disabled={!productManagementData?.authorization?.reversal}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Reversal"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="text-sm font-medium">
                              Reversal
                            </span>
                          </button>

                          <button
                            onClick={() => router.push("/sandbox?api=Capture")}
                            // disabled={!productManagementData?.authorization?.capture}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Capture"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="text-sm font-medium">Capture</span>
                          </button>

                          <button
                            onClick={() => router.push("/sandbox?api=Refund")}
                            // disabled={!productManagementData?.authorization?.refund}
                            className={`
        flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
        ${query?.api === "Refund" ? "text-primary" : "text-bluedark"}
        disabled:opacity-50
    `}
                          >
                            <span className="text-sm font-medium">Refund</span>
                          </button>

                          <button
                            onClick={() => router.push("/sandbox?api=Void")}
                            // disabled={!productManagementData?.authorization?.void}
                            className={`
        flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
        ${query?.api === "Void" ? "text-primary" : "text-bluedark"}
        disabled:opacity-50
    `}
                          >
                            <span className="text-sm font-medium">Void</span>
                          </button>


                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>
                )}









                {/* Payment Gateway */}

                {isNetworkToken && (
                  <li>
                    <button
                      className={`
                                            flex w-full pr-4 flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                            ${query?.api === "Network-Tokens"
                          ? "text-primary"
                          : "text-bluedark"
                        }
                                       `}
                      onClick={() => router.push("/sandbox?api=Network-Tokens")}
                    >
                      <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                        <MdOutlineToken />
                      </span>
                      <span className="text-sm font-medium text-left">
                        Network Tokens
                      </span>
                    </button>
                  </li>
                )}

                {isRisk && (
                  <Disclosure as="li" defaultOpen={false}>
                    {({ open }) => (
                      <>
                        <Disclosure.Button
                          className={`
                                            flex w-full pr-4 flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                            ${query?.api === "Risk-Check" ||
                              query?.api === "Report-Fraud"
                              ? "text-primary"
                              : "text-bluedark"
                            }
                                       `}
                        >
                          <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                            <IoShieldCheckmarkOutline />
                          </span>
                          <span className="text-sm font-medium">FRM</span>

                          <span className="inline-block ml-auto">
                            {open ? (
                              <FaChevronUp className="inline-flex items-center justify-center h-5 w-5" />
                            ) : (
                              <FaChevronDown className="inline-flex items-center justify-center h-5 w-5" />
                            )}
                          </span>
                        </Disclosure.Button>
                        <Disclosure.Panel className="text-gray-500 pl-10">
                          <button
                            onClick={() =>
                              router.push(
                                "/sandbox?api=Payment-Aggregator-Risk"
                              )
                            }
                            // disabled={!productManagementData?.authorization?.capture}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api ===
                                "Payment-Aggregator-Risk"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="align-left-custom align-left-custom text-sm font-medium">
                              Payment Aggregator Risk
                            </span>
                          </button>

                          <button
                            onClick={() =>
                              router.push(
                                "/sandbox?api=Payment-Aggregator-Risk-Update"
                              )
                            }
                            // disabled={!productManagementData?.authorization?.capture}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api ===
                                "Payment-Aggregator-Risk-Update"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="align-left-custom align-left-custom text-sm font-medium">
                              Payment Aggregator Risk Update
                            </span>
                          </button>

                          <button
                            onClick={() =>
                              router.push("/sandbox?api=Merchant-Risk")
                            }
                            // disabled={!productManagementData?.authorization?.capture}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Merchant-Risk"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="text-sm font-medium">
                              Merchant Risk
                            </span>
                          </button>

                          <button
                            onClick={() =>
                              router.push("/sandbox?api=Merchant-Risk-Update")
                            }
                            // disabled={!productManagementData?.authorization?.capture}
                            className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api ===
                                "Merchant-Risk-Update"
                                ? "text-primary"
                                : "text-bluedark"
                              }
                                             disabled:opacity-50
                                        `}
                          >
                            <span className="text-sm font-medium">
                              Merchant Risk Update
                            </span>
                          </button>
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>
                )}
              </ul>
            </div>
          </div>
          <div className=" flex flex-row bg-gray-100"
            style={{
              height: "15vh"
            }}
          >
            <div className="flex flex-col w-56 bg-white overflow-hidden">
              <ul
                className="flex flex-col py-4 bg-white"
                style={{
                  maxHeight: "15vh",
                  overflowY: "auto",
                  overflowX: "hidden",
                }}
              >
                <Disclosure as="li" defaultOpen={false} className="">
                  <>
                    {/* <Disclosure.Button> */}
                    <button
                      onClick={() =>
                        router.push("/sandbox?api=Contact-Support")
                      }
                      // disabled={!productManagementData?.authorization?.capture}
                      className={`
                                             flex flex-row items-center h-12 transform hover:translate-x-2 disabled:hover:translate-x-0 transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800
                                             ${query?.api === "Contact-Support"
                          ? "text-primary"
                          : "text-bluedark"
                        }
                                             disabled:opacity-50
                                        `}
                    >
                      <span className="inline-flex items-center justify-center h-12 w-12 text-lg text-gray-400">
                        <FaQuestionCircle />
                      </span>
                      <span className="text-sm font-medium ">Support</span>
                    </button>

                    {/* </Disclosure.Button> */}
                  </>
                </Disclosure>
              </ul>
            </div>
          </div>
          <button
            className="fixed top-5 right-5 sm:hidden"
            onClick={() => setShowSidebar(false)}
          >
            CLOSE
          </button>
        </div>

        <div className="flex-grow">
          {/* Header mobile */}
          <div className="p-4  sm:hidden flex items-center gap-x-5">
            {showSidebar ? (
              <button onClick={() => setShowSidebar(false)}>
                <IoMdClose className="text-2xl" />
              </button>
            ) : (
              <button onClick={() => setShowSidebar(true)}>
                <IoMenuSharp className="text-2xl" />
              </button>
            )}

            <Link href="/" className="-m-1.5 p-1.5">
              <img className="h-8 w-auto" src={mylapaylogo.src} alt="" />
            </Link>
          </div>

          {/* Header desktop */}
          <div
            id="support"
            className="p-4 pr-14 hidden sm:flex justify-end items-center gap-x-5 sticky top-0 right-0 bg-white left-0 z-50"
          >
            <Link
              href="/"
              className="-m-1.5 p-1.5"
              style={{ visibility: "hidden" }}
            >
              <img className="h-8 w-auto" src={mylapaylogo.src} alt="" />
            </Link>

            <Link
              href="/"
              className="flex flex-row items-center h-12 transform transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800"
            >
              <span className="inline-flex items-center justify-center h-12 mr-1 text-lg text-gray-400">
                <IoMdHome
                  size="1.7rem"
                  className="text-bluedark"
                  style={{ marginBottom: "5px" }}
                />
              </span>
              {/* <span className="text-sm font-medium">Home</span> */}
            </Link>
            <ProfileDropDown />
            <Link
              href="/Golive"
              className="flex flex-row items-center h-12 transform transition-transform ease-in duration-200 text-gray-500 hover:text-gray-800"
            >
              <button className="w-fit my-3 mx-4 lg:my-0 lg:mx-0 lg:mr-0 text-[12px] py-2 px-3 font-bold text-white rounded-md bg-bluedark hover:before:bg-bluelight relative overflow-hidden shadow-2xl transition-all before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 before:transition-all before:duration-500 hover:text-white hover:before:left-0 hover:before:w-full uppercase">
                <span className="relative z-10">Go Live</span>
              </button>
              {/* <span className="text-sm font-medium">Home</span> */}
            </Link>
          </div>

          <div className="p-8 bg-bggray min-h-screen">
            {dataLoading && (
              <div className="h-52 flex flex-col justify-center items-center bg-white">
                <AiOutlineLoading3Quarters
                  size="2rem"
                  className="text-bluedark animate-spin"
                />
                <span className="text-bluedark mt-2">Loading...</span>
              </div>
            )}

            {!dataLoading &&
              !apisAndcontentNotReadyPages.includes(query?.api) &&
              query?.api !== "Product-Management" &&
              query?.api !== "Product-LandingPage" &&
              query?.api !== "Payment-Gateway" &&
              query?.api !== "Contact-Support" &&
              query?.api !== "Key-Management" &&
              query?.api !== "All-Queries" &&
              Object.entries(sandboxPageData).length > 0 && (
                <>
                  <div className="bg-white rounded py-6 px-8 mb-8">
                    {/* <p>{JSON.stringify(sandboxPageData)}</p> */}
                    <h2 className="text-xl font-semibold text-bluedark sm:text-2xl md:text-2xl mb-2">
                      Overview
                    </h2>

                    {sandboxPageData?.overview?.map((text, index) => (
                      <p key={index} className=" text-para mb-4">
                        {text}
                      </p>
                    ))}
                  </div>

                  {/* <pre>
                                    {JSON.stringify(sandboxPageData.requestParams, null, 2)}
                                </pre> */}

                  <Sandbox
                    apiEndPoint={sandboxPageData?.apiEndPoint}
                    requestParams={sandboxPageData?.requestParams}
                    apiResponseData={sandboxPageData?.response}
                    setSandboxPageData={setSandboxPageData}
                  />
                </>
              )}

            {!dataLoading && query?.api === "API-Authentication" && (
              <div className="min-h-screen flex flex-col items-center justify-center">
                <div className=" bg-white shadow-lg rounded-lg p-8 ">
                  <h2 className="text-2xl font-bold mb-6 text-bluedark">
                    Mylapay API Authentication Process and Sandbox Setup
                  </h2>
                  <p className="mb-4 text-gray-700">
                    Mylapay uses HTTP Signature as an authentication method.
                  </p>
                  <p className="mb-4 text-gray-700">
                    After logging into Mylapay’s Developer Account, the
                    following credentials are required to successfully
                    authenticate and setup the sandbox environment:
                  </p>
                  <ul className="list-decimal list-inside mb-6 text-gray-700">
                    <li className="mb-2">
                      <span className="font-semibold">Organization ID</span> –
                      The unique ID that is generated by Mylapay for the user.
                      This is non-editable and non-transferable.
                    </li>
                    <li className="mb-2">
                      <span className="font-semibold">API URL</span> – Each of
                      Mylapay’s products has a unique API URL that will be used
                      in sandbox testing.
                    </li>
                    <li className="mb-2">
                      <span className="font-semibold">API Keys</span> – Two keys
                      will be generated and shared with the User, viz., Key &
                      Shared Secret Key that will be used to authenticate the
                      user in the sandbox environment.
                    </li>
                    <li className="mb-2">
                      <span className="font-semibold">Password</span> – A random
                      password will be generated for the user during the time of
                      account creation, and it will be sent along with the
                      account confirmation email.
                    </li>
                  </ul>
                  <div className="bg-bluedark border-l-4 border-primary p-4 mb-6">
                    <p className="text-primary font-semibold">Note:</p>
                    <ul className="list-disc list-inside text-primary">
                      <li className="mb-2">
                        If the API keys are lost, they can be generated again
                        using “Generate Keys”. If the password is lost or needs
                        to be changed, “Forgot my Password” option can be used.
                      </li>
                      <li className="mb-2">
                        Do not share your API Key and Secret Key with anyone or
                        on any public platforms. This can pose serious threats
                        for your Mylapay Account.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}


            {!dataLoading && query?.api === "Product-LandingPage" && (
              <ProductLandingPage />
            )}

            {!dataLoading && query?.api === "Product-Management" && (
              <ProductManagement />
            )}

            {!dataLoading && query?.api === "Key-Management" && (
              <KeyManagement />
            )}

            {!dataLoading && query?.api === "Payment-Gateway" && (
              <PaymentGatewayInput />
            )}
            {!dataLoading && query?.api === "Contact-Support" && (
              <SupportMain />
            )}

            {!dataLoading && faqPage && <FaqQuery question={qno[1]} />}
            {!dataLoading && query?.api === "All-Queries" && <FAQAllQueries />}

            {!dataLoading &&
              !(Object.entries(sandboxPageData).length > 0) &&
              query?.api !== "API-Authentication" &&
              query?.api !== "Product-LandingPage" &&
              query?.api !== "Product-Management" &&
              query?.api !== "Key-Management" &&
              query?.api !== "Payment-Gateway" &&
              query?.api !== "Contact-Support" &&
              query?.api !== "All-Queries" &&
              faqPage === false && (
                <div className="bg-white p-8 rounded-lg shadow-lg w-full text-center">
                  <h2 className="text-2xl font-semibold mb-4">Coming Soon!</h2>
                  <p className="text-gray-700 mb-4">
                    Our team is working on the relevant APIs for testing. Please
                    reach out to{" "}
                    <Link
                      className="text-primary mt-5 hover:text-bluedark"
                      href="/customer-support"
                    >
                      Customer Support
                    </Link>{" "}
                    for any urgent information.
                  </p>
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SandboxWrapper;
