import { useState } from 'react';
import AnimateHeight from 'react-animate-height';
import Link from 'next/link';
import SupportQueryForm from './SupportForm';

const StillNeedHelpForm = () =>{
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
    return(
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
            Our support team will be happy to help and respond promptly. Ensure you provide as much detail as possible to help us resolve your issue.
          </p>
        </div>
     
          <div className="m-auto w-1/5 text-center mt-3 mb-8">
              <Link href="#" className="" data-aos="fade-up" data-aos-duration="1400">
                  <button onClick={handleContactForm} className="mt-2 mr-1 font-semibold px-5 w-25 text-white sm:mr-5 text-xs rounded-md bg-bluelight  hover:before:bg-bluedark relative h-[50px] overflow-hidden px-3 shadow-2xl transition-all before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 before:transition-all before:duration-500 hover:text-white hover:before:left-0 hover:before:w-full uppercase "><span className="relative z-10">Contact us</span></button>
              </Link>
          </div>
          { sectionDefault && <SupportQueryForm /> }
          </div>

    )
}

export default StillNeedHelpForm;