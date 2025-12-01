import { useState } from 'react';
import AnimateHeight from 'react-animate-height';
import Link from 'next/link';
import SupportQueryForm from './SupportForm';

const Faq = ({
    showTitle = true,
    type = 'faq',
    queries = [
        {
            id: 1,
            question: "Is Mylapay a Payment aggregator?",
            answer: 'No, Mylapay is not a payment aggregator; it operates as a payment enabler known as Acquiring side of Processor TSP in the card payment industry. Mylapay provides comprehensive solutions for payment aggregators and Gateway banks to enhance their business. While it works closely with payment aggregators, it does not function as a standalone payment aggregator.',
        },
        {
            id: 2,
            question: "What are the core products that Mylapay has?",
            answer: 'Mylapay has three core products: 3DS Authentication Solution, Authorization Switch, and IntelleEngine(Post auth Processing solution) , offering comprehensive solutions for end-to-end card payment processing.',
        },
        {
            id: 3,
            question: "What are Mylapay's Gateway Products?",
            answer: "Mylapay's Gateway Products comprise a suite of services, including 3DS Authentication Solution, Authorization Switch, and IntelleEngine. Combination of these products enable end-to-end processing of card payments with own bin sponsorship benefits for Payment Aggregators . ",
        },
        {
            id: 4,
            question: "What services does Mylapay Switch offer?",
            answer: 'Mylapay Switch combines core products like 3DS Authentication Solution, Authorization Switch, and IntelleEngine to provide end-to-end card payment processing services. It caters to banks providing gateway services and payment aggregators offering card payment collection platforms.',
        },
        {
            id: 5,
            question: "What is IntelleEngine, and how does it benefit acquirers?",
            answer: 'IntelleEngine is a technology-driven solution designed for acquirers (Banks or Payment Aggregators) to manage end-to-end transaction processing. It includes functions like FRM-Risk, Clearing, Settlements, Reconciliation, Nodal accounting, Transaction level profitability (Interchange, scheme cost calculations), and Dispute management.',
        },
        {
            id: 6,
            question: "Can Mylapay's products handle both card-present and card-not-present transactions?",
            answer: "Yes, Mylapay's Gateway Products and Switch processing services along with IntelleEngine, are designed to handle both card-present (POS) and card-not-present (Payment gateway) transactions.",
        },
    ],


}) => {                             
    const [active, setActive] = useState(0);
    const [expandActive, setExpandActive] = useState(false);
    const [sectionDefault, setsectionDefault] = useState(false);
    const handleContactForm = () => {
        console.log("inside the handle contact form button")
        setsectionDefault(true);  
        setExpandActive(false);
    }
    console.log(sectionDefault);
    if(sectionDefault && !expandActive) {
      setTimeout(() => {
        document.getElementById('IE_section')?.scrollIntoView({behavior: 'smooth'})
      },
      200);
    }

    const expandMenu = (i) => {
        setActive(active === i ? null : i);
        setExpandActive(true);
    } 
    
    return (
        <div>
        <section className="py-5 pb-10">
            <div className="container">
                <div className=" text-center" data-aos="fade-right" data-aos-duration="1000">                     
                    <h2 className="mb-7 text-md font-bold leading-tight text-black dark:text-white md:text-3xl lg:text-[30px]">
                        {/* <p className="mt-5 mb-2 text-sm font-bold uppercase head">Active Campaign Common FAQS</p> */}
                        <span className="text-bluedark">Frequently Asked Questions</span>
                    </h2>                    
                </div>
                <div className="mx-auto lg:w-[730px]" data-aos="fade-left" data-aos-duration="1000"> 
                    {queries.map((faq, i) => {
                        return (
                            <div key={faq.id} className="mt-0 border-0 border-t border-b border-gray/20 bg-transparent">
                                <button
                                    type="button"
                                    className="relative !flex w-full items-center justify-between gap-2 py-2.5 text-md font-normal text-black ltr:text-left rtl:text-right hover:bg-gray/20 px-5 border-gray/20 faq_button"
                                    onClick={() => expandMenu(i)}
                                >
                                    <div>{faq.question}</div>
                                    <div
                                        className={`grid h-6 w-6 flex-shrink-0 place-content-center rounded-full border-2 border-gray text-gray transition ${
                                            active === i ? 'border-black text-black' : ''
                                        }`}
                                    >
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                className={active === i ? 'hidden' : ''}
                                                d="M6.09961 0.500977C6.65189 0.500977 7.09961 0.948692 7.09961 1.50098L7.09961 10.501C7.09961 11.0533 6.65189 11.501 6.09961 11.501H5.89961C5.34732 11.501 4.89961 11.0533 4.89961 10.501L4.89961 1.50098C4.89961 0.948692 5.34732 0.500977 5.89961 0.500977H6.09961Z"
                                                fill="currentColor"
                                            />
                                            <path
                                                d="M0.5 5.90039C0.5 5.34811 0.947715 4.90039 1.5 4.90039H10.5C11.0523 4.90039 11.5 5.34811 11.5 5.90039V6.10039C11.5 6.65268 11.0523 7.10039 10.5 7.10039H1.5C0.947715 7.10039 0.5 6.65268 0.5 6.10039V5.90039Z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                    </div>
                                </button>
                                <AnimateHeight duration={600} height={active === i ? 'auto' : 0}>
                                    <div className="lg:w-4/5 px-5 pt-3">
                                        <p className="px-0 pb-5 pt-0 text-sm font-normal leading-[18px] text-para">{faq.answer}</p>
                                    </div>
                                </AnimateHeight>
                            </div>
                        );
                    })}
                </div>
                </div>
            

                <div className="relative justify-items-center mt-10">
              <div className="text-center lg:max-w-[754px] ltr:lg:text-left rtl:lg:text-right">
                {/* <h6 className="text-sm text-bluelight uppercase font-semibold mb-3" data-aos="fade-up" data-aos-duration="1000">Contact Us</h6> */}
                <h5
                  className="text-center text-xl font-bold text-bluedark xl:text-xl"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                >
                  Still need help?
                </h5>
                <p
                  className="mt-2 text-center text-base xl:text-sm"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                >
                  {/* Simply email at <a href="mailto:contactus@mylapay.com" className="font-bold">contactus@mylapay.com</a> or fill out the form below to help us understand your requirements. */}
                  Our specialists are always happy to help. 
                  Contact us during standard business hours or email us 24/7 and we'll get back to you.
                </p>
              </div>
           
                <div className="m-auto w-1/5 text-center mt-3">
                    <Link href="#" className="" data-aos="fade-up" data-aos-duration="1400">
                        <button onClick={handleContactForm} className="mt-2 mr-1 font-semibold px-5 w-25 text-white sm:mr-5 text-xs rounded-md bg-bluelight  hover:before:bg-bluedark relative h-[50px] overflow-hidden px-3 shadow-2xl transition-all before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 before:transition-all before:duration-500 hover:text-white hover:before:left-0 hover:before:w-full uppercase "><span className="relative z-10">Contact us</span></button>
                    </Link>
                </div>
                </div>

            
          
        </section>
       
        { sectionDefault && <SupportQueryForm /> }
       
        </div>
    );
};

export default Faq;
