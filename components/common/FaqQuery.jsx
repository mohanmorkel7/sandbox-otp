import { useRouter } from "next/router";
import Link from "next/link";
import Breadcrumbs from "./Breadcrumbs";
import { useEffect, useState } from "react";
import Image from 'next/image';
// import myImage from "../../assets/img/sample.png";
import axios from "axios";


const FaqQuery = ({ question}) => {
  const router = useRouter();
  const [qID, setQID]=useState(parseInt(question));
  const [faqData, setFaqData]=useState();
  
  
  useEffect(()=>{
    handleGetAnswer(qID);    
    console.log(faqData)
  },[])
  const handleGetAnswer = async (qID) => {
    try {
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}users/fetchById-FAQ`,
            { "p_id": qID }
        );

        // Process and return relevant data from the response
        if (response.data) {
            console.log("Response Data:", response.data.result.response[0]);
            setFaqData(response.data.result.response[0])
            return response.data.result.response[0]; // Return data for further use

        } else {
            console.warn("No data found");
        }
    } catch (error) {
        console.error("Error fetching data:", error.response ? error.response.data : error.message);
    } finally {
        // Optional: Any cleanup or final steps can be added here
    }
};
  

  return (
    faqData && 
    // <h1>
    //   {faqData.question}
    // </h1>
    <div className="container mx-auto px-2 py-8">
      <Breadcrumbs title={faqData.question} />
      <div className="bg-white shadow-xl rounded-lg p-6 m-5">
        <h4 className="font-bold text-bluedark mb-3">
        {faqData.question}
        </h4>
        <p className="text-sm">{faqData.answer}</p>

        <div className="faqImg">
        {/* <Image 
                src="https://faq-screenshots.s3.ap-south-1.amazonaws.com/Screenshot+(2).png" 
                alt="Description of image" 
                width={1200}
                height={800}
            /> */}
        </div>
        
      </div>
    </div>
  );
};

// Generate static paths for each question


export default FaqQuery;



