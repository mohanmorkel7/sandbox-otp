import Image from 'next/image'
import mylapaylogoW from '../../public//mylapaylogoW.png'
import pciSssCertified from '../../public/pci-dss_certified.png'
import so1 from '../../public/so1.png'
import so3 from '../../public/so3.png'
import so4 from '../../public/so4.png'

function Footer() {
    return (
        <footer className="mt-auto bg-[#000]">
            <div className="container-xl container">
                <div className="grid gap-y-10 gap-x-4 py-14 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-9 lg:py-[100px]">
                    <div className="col-span-2 sm:col-span-1 xl:col-span-2">
                        <a target="_blank" className="group" href="/">
                            <Image
                                className="max-w-[150px] sm:max-w-[150px] xl:max-w-[150px] m-auto sm:ml-0 mb-3"
                                src={mylapaylogoW}
                                alt="Mylapay"
                            />
                            <Image
                                className="max-w-[100px] sm:max-w-[100px] xl:max-w-[100px] m-auto sm:ml-0"
                                src={pciSssCertified}
                                alt="Pci-dss"
                            />
                        </a>
                    </div>
                    <div
                        className="col-span-1"
                    >
                        <ul className="flex flex-col gap-3 text-sm">
                            <li className="mb-3 text-xs font-semibold uppercase text-white">
                                Resources
                            </li>
                            <li className="">
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/casestudy"
                                    target="_blank"
                                >
                                    Case Study
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/blog"
                                    target="_blank"
                                >
                                    Blog
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/faq"
                                    target="_blank"
                                >
                                    FAQ
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div
                        className="col-span-1 md:col-span-1"
                        data-aos="fade-up"
                        
                    >
                        <ul className="flex flex-col gap-3 text-sm">
                            <li className="mb-3 text-xs font-semibold uppercase text-white">
                                Developers
                            </li>
                            {/* <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="/developer"
                                >
                                    Documentation
                                </a>
                            </li> */}
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="/api-reference"
                                    target="_blank"

                                >
                                    API Reference
                                </a>
                            </li>
                            {/* <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="/developer"
                                >
                                    Changelog
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="/developer"
                                >
                                    Status
                                </a>
                            </li> */}
                        </ul>
                    </div>
                    <div
                        className="col-span-1 md:col-span-1 xl:col-span-1"
                        data-aos="fade-up"
                        
                    >
                        <ul className="flex flex-col gap-3 text-sm">
                            <li className="mb-3 text-xs font-semibold uppercase text-white">
                                Company
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/about"
                                    target="_blank"
                                >
                                    About
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/careers"
                                    target="_blank"
                                >
                                    Careers
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/contact"
                                    target="_blank"
                                >
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div
                        className="col-span-1 sm:col-span-2 md:col-span-2 xl:col-span-2"
                    >
                        <ul className="flex flex-col gap-3 text-sm">
                            <li className="mb-3 text-xs font-semibold uppercase text-white">
                                Products
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/mylapaysecure"
                                    target="_blank"
                                >
                                    Mylapay Secure
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/paymentauthorizationswitch"
                                    target="_blank"
                                >
                                    Mylapay Switch
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/mylapayintelleengine"
                                    target="_blank"
                                >
                                    Mylapay-IntelleEngine
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/frmriskmitigation"
                                    target="_blank"
                                >
                                    IntelleWatch
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/clearingsettlements"
                                    target="_blank"
                                >
                                    IntelleSquare
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/reconciliationnodalaccounting"
                                    target="_blank"
                                >
                                    IntelleRecon
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/transactionprofitability"
                                    target="_blank"
                                >
                                    IntelleProfit
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/cbkdisputemanagement"
                                    target="_blank"
                                >
                                    IntelleSolve
                                </a>
                            </li>
                            <li>
                                <a
                                    className="inline-block transition text-grayfooter hover:text-slate-500"
                                    href="https://mylapay.com/binmanagement"
                                    target="_blank"
                                >
                                    IntelleAdd-ons
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div
                        className="col-span-2 md:col-span-2 xl:col-span-2"
                    >
                        <div className="text-sm text-grayfooter">
                            <h3 className="text-xs font-semibold uppercase mb-5 text-white">
                                Our Location
                            </h3>
                            <div className="relative">
                                <p className="mb-5 px-8 grayfooter">
                                    Pembroke, No.17/3, IIF, (8C) Second Floor,
                                    <br />
                                    Shaffe Mohammed Road, Thousand Lights, Chennai,
                                    <br />
                                    Tamil Nadu 600006.
                                </p>
                                <svg
                                    width={20}
                                    height={22}
                                    viewBox="0 0 20 22"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="absolute top-4 -translate-y-1/2 rtl:left-0"
                                >
                                    <path
                                        d="M5.89416 2.31259C7.20149 1.48625 8.75475 1.00732 10.4211 1.00732C15.0719 1.00732 18.8421 4.73828 18.8421 9.34066C18.8421 15.0541 12.1053 21.0073 10.4211 21.0073C8.73684 21.0073 2 15.0541 2 9.34066C2 7.87581 2.38193 6.49924 3.05263 5.30315"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M13.4571 9.77392C13.5365 9.49702 13.579 9.20456 13.579 8.90216C13.579 7.15811 12.1651 5.74427 10.4211 5.74427C8.67702 5.74427 7.26318 7.15811 7.26318 8.90216C7.26318 10.6462 8.67702 12.0601 10.4211 12.0601C10.6633 12.0601 10.8991 12.0328 11.1256 11.9812"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                            <div className="">
                                <div className="relative">
                                    <span className="font-bold px-8"> +91 8925461317 </span>
                                    <svg
                                        width={22}
                                        height={21}
                                        viewBox="0 0 22 21"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="absolute top-1/2 -translate-y-1/2 rtl:left-0"
                                    >
                                                                                <path
                                            d="M6.45241 1.40806C5.45292 0.783702 4.14202 0.887138 3.2983 1.73086L1.86856 3.1606C-0.302899 5.33207 1.73747 10.8931 6.42586 15.5815C11.1142 20.2699 16.6753 22.3102 18.8467 20.1388L20.2765 18.709C21.2635 17.722 21.2374 16.0956 20.2182 15.0764L18.0036 12.8619C16.9844 11.8426 15.358 11.8165 14.371 12.8036L14.0639 13.1107C13.531 13.6436 12.6713 13.6957 12.0713 13.2005C11.4925 12.7229 10.9159 12.208 10.3576 11.6497C9.79933 11.0914 9.28441 10.5149 8.80678 9.93607C8.31161 9.33601 8.36374 8.47631 8.89666 7.9434L9.20375 7.63631C9.98187 6.85819 10.1303 5.68271 9.65898 4.72062"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <div className="">
                                <div className="relative mt-3">
                                    <span className="font-bold px-8"> contactus@mylapay.com </span>
                                    <svg
                                        width={22}
                                        height={22}
                                        viewBox="0 0 22 22"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="absolute top-1/2 -translate-y-1/2 rtl:left-0"
                                    >
                                                                                <path
                                            d="M1 8.00732V7.00732C1 4.2459 3.23858 2.00732 6 2.00732H16C18.7614 2.00732 21 4.2459 21 7.00732V13.0073C21 15.7687 18.7614 18.0073 16 18.0073H6C3.23858 18.0073 1 15.7687 1 13.0073V12.0073"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M5 7.00732L9.8 10.6073C10.5111 11.1407 11.4889 11.1407 12.2 10.6073L17 7.00732"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />

                                    </svg>
                                </div>
                                <div className="mt-5 social_icon">
                                    <ul className="grid grid-cols-7 gap-1 text-sm">
                                        <li className="">
                                            <a
                                                target="_blank"
                                                className="group social"
                                                href="https://www.facebook.com/mylapay?mibextid=9R9pXO"
                                            >
                                                <Image
                                                    className=" icon"
                                                    src={so1}
                                                    alt="facebook"
                                                />
                                            </a>
                                        </li>
                                        <li className="">
                                            <a
                                                target="_blank"
                                                className="group social"
                                                href="https://www.linkedin.com/company/mylapay/mycompany/"
                                            >
                                                <Image
                                                    className=" icon"
                                                    src={so3}
                                                    alt="linkedin"
                                                />
                                            </a>
                                        </li>
                                        <li className="">
                                            <a
                                                target="_blank"
                                                className="group social"
                                                href="https://www.youtube.com/@mylapay6480"
                                            >
                                                <Image
                                                    className=" icon"
                                                    src={so4}
                                                    alt="youtube"
                                                />
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-none ">
                <div className="container-xl container ">
                    <div className="py-2 footer-border-t border-white">
                        <div className="grid gap-y-10 gap-x-4 sm:grid-cols-2 lg:grid-cols-2 head">
                            <div className="text-[12px] text-grayfooter">
                                Copyright© {/* */}2024{" "}
                                <a className="text-white transition " href="/">
                                    Mylapay.com
                                </a>
                                <p>
                                    For grievance resolution, please contact our Grievance Officer at
                                    grievance@mylapay.com.
                                </p>
                            </div>
                            <div className="text-right ">
                                <a
                                    className="text-[12px] text-grayfooter transition  pr-4"
                                    href="https://mylapay.com/terms"
                                    target="_blank"
                                >
                                    Acceptance policy
                                </a>
                                <a
                                    className="text-[12px] text-grayfooter transition "
                                    href="https://mylapay.com/privacy"
                                    target="_blank"
                                >
                                    Privacy
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer