import React, { useEffect, useState } from "react";
import axios from "axios"; // Import axios
import { Box, Grid, Card, Stack } from "@mui/material";
import SearchBar from "./SearchBar";
import Link from "next/link";
import { useRouter } from "next/router";

const FAQItem = ({ question, answer, qid }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="border-b last:border-b-0 py-4">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={toggleOpen}
      >
        <h5 className="font-semibold text-lg">{question}</h5>
        <svg
          className={`w-6 h-6 transform transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 14l-4-4m0 0l4-4m-4 4h8"
          />
        </svg>
      </div>
      {isOpen && (
        <p className="mt-2 text-gray-600">
          {isExpanded || answer.length <= 200
            ? answer
            : `${answer.substring(0, 200)}...`}
          {answer.length > 200 && !isExpanded && (
            <span
              onClick={toggleExpand}
              className="text-blue-500 cursor-pointer ml-1"
            >
              <Link href={`/sandbox?api=FAQ/${qid}`} className="readMore">Read More</Link>
            </span>
          )}
          {isExpanded && (
            <span
              onClick={toggleExpand}
              className="text-blue-500 cursor-pointer ml-1"
            >
              Read Less
            </span>
          )}
        </p>
      )}
    </div>
  );
};

const FAQAllQueries = () => {
  const [faqData, setFaqData] = useState([]);
  const router =useRouter();
 

  
  const handleGetQueries = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}users/fetchAll-FAQ`,
        // "https://apisandbox-nonprod.mylapay.com/v1/users/fetchAll-FAQ",

      );
      console.log("RESPONSE");
      console.log(response)
      console.log("RESULT");
      console.log("RESULT");

      let result =[]
      
      result.push(response.data.result.response)
      console.log(result)
      setFaqData(result);
    } catch (error) {
      console.log("Error");
      console.log(error);
    } finally {
    }
  };


  useEffect(() => {
    
     handleGetQueries();
    
    
    // setFaqData(sampleData);
  }, []);

  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const handleCategoryChange = (index) => {
    setActiveCategoryIndex(index);
  };
  const handleSearch=(query)=>{
    
    router.push(`/sandbox?api=FAQ/${query}`)
  }

  return (
    faqData.length>0 &&
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <h1 className="text-center mb-4 text-2xl font-bold">
            Frequently Asked Questions
          </h1>
        </Grid>
        <Grid item xs={12}>
          
          <SearchBar faqData={faqData} onSearch={handleSearch}/>
        </Grid>
        <Grid item xs={3} sx={{ display: "flex", flexDirection: "column" }}>
          {/* Vertical Tabs using Buttons */}
          <Stack spacing={2}>
            {faqData.length > 0 && Object.entries(faqData[0]).map(([categoryName, questions], index) => (
              <button
                key={categoryName}
                className={`my-3 mx-4 lg:my-0 lg:mx-0 lg:mr-0 text-[12px] py-2 px-3 rounded-md 
                  ${activeCategoryIndex === index ? "text-white bg-bluedark" : "bg-white"}
                  relative overflow-hidden shadow-2xl transition-all before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 before:transition-all before:duration-500  hover:before:left-0 hover:before:w-full uppercase`}
                onClick={() => handleCategoryChange(index)}
                style={{ justifyContent: "flex-start", mb: "8px", padding: 15 }}
              >
                <span className="relative z-10 text-sm">
                  {categoryName}
                </span>
              </button>
            ))}
          </Stack>
        </Grid>

        <Grid item xs={9}>
          <Card sx={{ padding: "16px", height: "80vh", overflow: "auto" }}>
            {faqData.length > 0 && Object.entries(faqData[0])[activeCategoryIndex][1].map((item) => (
              <FAQItem
                key={item.p_id} // Ensure you're using the correct ID for each FAQ item
                question={item.question}
                answer={item.answer}
                qid={item.p_id}
              />
            ))}
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FAQAllQueries;