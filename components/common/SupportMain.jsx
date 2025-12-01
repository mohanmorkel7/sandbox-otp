import { useEffect, useState } from "react";
import Image from 'next/image';
import Card from "./SupportCard";
import FAQPage from "./SupportFaqPage";
import StillNeedHelpForm from "./SupportHelpForm";
import axios from "axios";
import SearchBar from "./SearchBar";
import { useRouter } from "next/router";

const SupportMain = () => {
  const [faqData, setFaqData] = useState();
  const [popularfaqData, setpopularFaqData] = useState();
  const router = useRouter();
  const handleGetQueries = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}users/fetchAll-FAQ`
        // "https://apisandbox-nonprod.mylapay.com/v1/users/fetchAll-FAQ",
      );
      console.log("RESPONSE");
      console.log(response);
      let result = [];

      result.push(response.data.result.response);
      console.log(result);
      setFaqData(result);

      const popularQuery = Object.values(result[0]).flatMap((category) =>
        category
          .filter((q) => q.popular_faq === 1) // Filter for popular FAQs
          .map((q) => ({
            id: q.p_id, // Use the id from the question object
            question: q.question, // Use the question text as name
            answer: q.answer, // Use the answer from the question object
          }))
      );
      console.log("POPULAR QUERY");
      console.log(popularQuery);
      setpopularFaqData(popularQuery);
    } catch (error) {
      console.log("Error");
      console.log(error);
    } finally {
    }
  };

  useEffect(() => {
    handleGetQueries();
  }, []);
  const popularContents = [
    {
      id: "q1",
      question: "What is Next.js?",
      answer:
        "Next.js is a powerful framework built on top of React that enables developers to create server-rendered applications with ease. It provides a range of features such as static site generation, server-side rendering, and API routes, making it versatile for various web development needs. By using Next.js, developers can enhance the performance of their applications, improve SEO, and provide a better user experience. The framework simplifies routing and offers built-in support for CSS and Sass, which streamlines the development process.",
      title: "Understanding Next.js",
    },
    {
      id: "q2",
      question: "How does SSR work?",
      answer:
        "Server-Side Rendering (SSR) is a technique where the HTML of a web page is generated on the server rather than in the browser. This means that when a user requests a page, the server processes the request and sends back a fully rendered page. This approach enhances performance and SEO since search engines can easily crawl the content. In Next.js, SSR can be implemented using the `getServerSideProps` function, allowing developers to fetch data at request time and render it before sending it to the client. This results in faster initial load times and improved user engagement.",
      title: "Exploring Server-Side Rendering (SSR)",
    },
    {
      id: "q3",
      question: "What is an FAQ page?",
      answer:
        "An FAQ (Frequently Asked Questions) page is a dedicated section on a website that addresses common queries from users. It serves as a resource for visitors looking for quick answers about products, services, or policies. By consolidating information in one place, an FAQ page enhances user experience and reduces repetitive inquiries to customer support. A well-structured FAQ page not only helps users find answers faster but also improves the overall accessibility of information on your site, making it an essential part of effective customer communication.",
      title: "Defining an FAQ Page",
    },
  ];

  const handleSearch = (query) => {
    router.push(`/sandbox?api=FAQ/${query}`);
  };

  return (
    <div>
      <div>
        <h3 className="text-center text-lg font-bold text-bluedark xl:text-xl mb-5">
          Hello,how can we help?
        </h3>
        {faqData && (
          <>
            {" "}
            <SearchBar faqData={faqData} onSearch={handleSearch} />
            <div className="container mx-auto px-4 py-8">
              {/* <h4 className="text-center text-xl font-bold text-bluedark xl:text-2xl mb-5">Popular Articles</h4> */}
              <h4 className="text-3xl font-bold text-center text-bluedark mb-8">
                Popular Articles
              </h4>
            
              {popularfaqData &&<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {popularfaqData.slice(0, 3).map((pc) => (
                  <Card
                    title={pc.question}
                    content={pc.answer}
                    key={pc.id}
                    qid={pc.id}
                  />
                ))}
              </div>}
            </div>
            <FAQPage faqData={faqData} />
          </>
        )}
      </div>

      <StillNeedHelpForm />
    </div>
  );
};

export default SupportMain;
// const faqData = [
//   {
//       "category": "Category 1",
//       "questions": [
//           {
//               "id": "q1",
//               "question": "What is Next.js?",
//               "answer": "Next.js is a powerful framework built on top of React that enables developers to create server-rendered applications with ease. It provides a range of features such as static site generation, server-side rendering, and API routes, making it versatile for various web development needs. By using Next.js, developers can enhance the performance of their applications, improve SEO, and provide a better user experience. The framework simplifies routing and offers built-in support for CSS and Sass, which streamlines the development process.",
//               "title": "Understanding Next.js"
//           },
//           {
//               "id": "q2",
//               "question": "How does SSR work?",
//               "answer": "Server-Side Rendering (SSR) is a technique where the HTML of a web page is generated on the server rather than in the browser. This means that when a user requests a page, the server processes the request and sends back a fully rendered page. This approach enhances performance and SEO since search engines can easily crawl the content. In Next.js, SSR can be implemented using the `getServerSideProps` function, allowing developers to fetch data at request time and render it before sending it to the client. This results in faster initial load times and improved user engagement.",
//               "title": "Exploring Server-Side Rendering (SSR)"
//           },
//           {
//               "id": "q3",
//               "question": "What is an FAQ page?",
//               "answer": "An FAQ (Frequently Asked Questions) page is a dedicated section on a website that addresses common queries from users. It serves as a resource for visitors looking for quick answers about products, services, or policies. By consolidating information in one place, an FAQ page enhances user experience and reduces repetitive inquiries to customer support. A well-structured FAQ page not only helps users find answers faster but also improves the overall accessibility of information on your site, making it an essential part of effective customer communication.",
//               "title": "Defining an FAQ Page"
//           },
//           {
//               "id": "q4",
//               "question": "Why are FAQ pages important to have?",
//               "answer": "FAQ pages are crucial for several reasons. Firstly, they help streamline communication by providing immediate answers to common questions, which can significantly reduce the workload on customer service teams. Secondly, they enhance user experience by making information readily available, thereby increasing customer satisfaction. Furthermore, well-optimized FAQ pages can improve SEO by targeting specific keywords related to user queries, leading to higher visibility in search engine results. Overall, they serve as an effective tool for both users and businesses.",
//               "title": "Importance of FAQ Pages"
//           },
//           {
//               "id": "q5",
//               "question": "What are you selling?",
//               "answer": "We offer a range of products designed to meet diverse customer needs. Our primary offerings include high-quality software solutions tailored for businesses looking to enhance their operational efficiency. Additionally, we provide consulting services aimed at helping organizations navigate digital transformation effectively. Each product is crafted with user feedback in mind to ensure it addresses real-world challenges and delivers tangible value. Our goal is to empower businesses with tools that drive growth and innovation.",
//               "title": "Clarifying Our Offerings"
//           },
//           {
//               "id": "q6",
//               "question": "Where can I find you?",
//               "answer": "You can find us online through our official website, where we provide comprehensive information about our products and services. Additionally, we are active on various social media platforms such as Twitter, LinkedIn, and Facebook, where we share updates and engage with our community. For direct inquiries or support requests, feel free to reach out via our contact form on the website or through our dedicated customer service email. We also participate in industry events and conferences where you can meet us in person.",
//               "title": "Locating Us"
//           },
//           {
//             "id": "q7",
//             "question": "What is React?",
//             "answer": "React is an open-source JavaScript library developed by Facebook for building user interfaces, particularly single-page applications where dynamic content changes without refreshing the entire page. It allows developers to create reusable UI components that manage their own state efficiently. React's virtual DOM optimizes rendering performance by updating only parts of the UI that have changed rather than reloading the entire page. This results in faster user interactions and a smoother experience overall.",
//             "title": "Introduction to React"
//         },
//         {
//             "id": "q8",
//             "question": "What is JSX?",
//             "answer": "JSX stands for JavaScript XML; it is a syntax extension for JavaScript that allows developers to write HTML-like code within JavaScript files. This makes it easier to visualize the structure of components in React applications. JSX compiles down to JavaScript function calls that create React elements. Although using JSX is not mandatory in React development, it significantly enhances readability and maintainability of code by providing a familiar syntax for those who are accustomed to HTML.",
//             "title": "Understanding JSX"
//         },
//         {
//             "id": "q9",
//             "question": "What is React?",
//             "question": "What is React?",
//             "answer": "React is an open-source JavaScript library developed by Facebook for building user interfaces, particularly single-page applications where dynamic content changes without refreshing the entire page. It allows developers to create reusable UI components that manage their own state efficiently. React's virtual DOM optimizes rendering performance by updating only parts of the UI that have changed rather than reloading the entire page. This results in faster user interactions and a smoother experience overall.",
//             "title": "Introduction to React"
//         },

//         {
//           "id": "q10",
//           "question": "What is JSX?",
//           "answer": "JSX stands for JavaScript XML; it is a syntax extension for JavaScript that allows developers to write HTML-like code within JavaScript files. This makes it easier to visualize the structure of components in React applications. JSX compiles down to JavaScript function calls that create React elements. Although using JSX is not mandatory in React development, it significantly enhances readability and maintainability of code by providing a familiar syntax for those who are accustomed to HTML.",
//           "title": "Understanding JSX"
//       },
//       {
//           "id": "q11",
//           "question": "What is React?",
//           "question": "What is React?",
//           "answer": "React is an open-source JavaScript library developed by Facebook for building user interfaces, particularly single-page applications where dynamic content changes without refreshing the entire page. It allows developers to create reusable UI components that manage their own state efficiently. React's virtual DOM optimizes rendering performance by updating only parts of the UI that have changed rather than reloading the entire page. This results in faster user interactions and a smoother experience overall.",
//           "title": "Introduction to React"
//       },
//       {
//         "id": "q12",
//         "question": "What is JSX?",
//         "answer": "JSX stands for JavaScript XML; it is a syntax extension for JavaScript that allows developers to write HTML-like code within JavaScript files. This makes it easier to visualize the structure of components in React applications. JSX compiles down to JavaScript function calls that create React elements. Although using JSX is not mandatory in React development, it significantly enhances readability and maintainability of code by providing a familiar syntax for those who are accustomed to HTML.",
//         "title": "Understanding JSX"
//     },
//     {
//       id: 'q13',
//       question: 'What is Next.js?',
//       answer: 'Next.js is a powerful framework built on top of React that enables developers to create server-rendered applications with ease. It provides a range of features such as static site generation, server-side rendering, and API routes, making it versatile for various web development needs.',
//       title: 'Understanding Next.js'
//   },
//   {
//       id: 'q14',
//       question: 'Is your site secure?',
//       answer: 'Yes, we prioritize security across all aspects of our website and services. We implement industry-standard security measures such as SSL encryption to protect data transmitted between users and our servers. Additionally, we regularly update our systems and perform security audits to identify potential vulnerabilities.',
//       title: 'Assessing Site Security'
//   },
//   {
//      id: 'q15',
//      question: 'Who measures my installment?',
//      answer: 'The measurement of your installment typically depends on various factors including your payment method and any applicable terms agreed upon during your purchase process. We ensure transparency by providing detailed information regarding installment plans at the time of purchase.',
//      title: 'Understanding Installment Measurement'
//  },
//  {
//      id: 'q16',
//      question: 'How does SSR work?',
//      answer: 'Server-Side Rendering (SSR) allows web pages to be rendered on the server before being sent to the client. This means when users request a page, they receive fully rendered HTML instead of just JavaScript files that need processing in their browsers.',
//      title: 'Exploring Server-Side Rendering (SSR)'
//  },
//  {
//      id: 'q17',
//      question: 'How would I know my details are secure?',
//      answer: 'You can be assured that your details are secure through various security measures we implement such as encryption protocols and regular security audits. We also provide clear privacy policies detailing how your data is handled.',
//      title: 'Ensuring Your Data Security'
//  },
//  {
//      id: 'q18',
//      question: 'How does SSR work?',
//      answer: 'Server-Side Rendering (SSR) allows web pages to be rendered on the server before being sent to the client. This means when users request a page, they receive fully rendered HTML instead of just JavaScript files that need processing in their browsers.',
//      title: 'Exploring Server-Side Rendering (SSR)' // Duplicate
//  }
//       ]
//   },
//   {
//       "category": "Category 2",
//       "questions": [
//           {
//               "id": "q7",
//               "question": "What is React?",
//               "answer": "React is an open-source JavaScript library developed by Facebook for building user interfaces, particularly single-page applications where dynamic content changes without refreshing the entire page. It allows developers to create reusable UI components that manage their own state efficiently. React's virtual DOM optimizes rendering performance by updating only parts of the UI that have changed rather than reloading the entire page. This results in faster user interactions and a smoother experience overall.",
//               "title": "Introduction to React"
//           },
//           {
//               "id": "q8",
//               "question": "What is JSX?",
//               "answer": "JSX stands for JavaScript XML; it is a syntax extension for JavaScript that allows developers to write HTML-like code within JavaScript files. This makes it easier to visualize the structure of components in React applications. JSX compiles down to JavaScript function calls that create React elements. Although using JSX is not mandatory in React development, it significantly enhances readability and maintainability of code by providing a familiar syntax for those who are accustomed to HTML.",
//               "title": "Understanding JSX"
//           },
//           {
//               "id": "q9",
//               "question": "What is React?",
//               "question": "What is React?",
//               "answer": "React is an open-source JavaScript library developed by Facebook for building user interfaces, particularly single-page applications where dynamic content changes without refreshing the entire page. It allows developers to create reusable UI components that manage their own state efficiently. React's virtual DOM optimizes rendering performance by updating only parts of the UI that have changed rather than reloading the entire page. This results in faster user interactions and a smoother experience overall.",
//               "title": "Introduction to React"
//           },

//           {
//             "id": "q10",
//             "question": "What is JSX?",
//             "answer": "JSX stands for JavaScript XML; it is a syntax extension for JavaScript that allows developers to write HTML-like code within JavaScript files. This makes it easier to visualize the structure of components in React applications. JSX compiles down to JavaScript function calls that create React elements. Although using JSX is not mandatory in React development, it significantly enhances readability and maintainability of code by providing a familiar syntax for those who are accustomed to HTML.",
//             "title": "Understanding JSX"
//         },
//         {
//             "id": "q11",
//             "question": "What is React?",
//             "question": "What is React?",
//             "answer": "React is an open-source JavaScript library developed by Facebook for building user interfaces, particularly single-page applications where dynamic content changes without refreshing the entire page. It allows developers to create reusable UI components that manage their own state efficiently. React's virtual DOM optimizes rendering performance by updating only parts of the UI that have changed rather than reloading the entire page. This results in faster user interactions and a smoother experience overall.",
//             "title": "Introduction to React"
//         },
//         {
//           "id": "q12",
//           "question": "What is JSX?",
//           "answer": "JSX stands for JavaScript XML; it is a syntax extension for JavaScript that allows developers to write HTML-like code within JavaScript files. This makes it easier to visualize the structure of components in React applications. JSX compiles down to JavaScript function calls that create React elements. Although using JSX is not mandatory in React development, it significantly enhances readability and maintainability of code by providing a familiar syntax for those who are accustomed to HTML.",
//           "title": "Understanding JSX"
//       },

//       ]
//   },
//   {
//       category: 'Category 3',
//       questions: [
//           {
//               id: 'q13',
//               question: 'What is Next.js?',
//               answer: 'Next.js is a powerful framework built on top of React that enables developers to create server-rendered applications with ease. It provides a range of features such as static site generation, server-side rendering, and API routes, making it versatile for various web development needs.',
//               title: 'Understanding Next.js'
//           },
//           {
//               id: 'q14',
//               question: 'Is your site secure?',
//               answer: 'Yes, we prioritize security across all aspects of our website and services. We implement industry-standard security measures such as SSL encryption to protect data transmitted between users and our servers. Additionally, we regularly update our systems and perform security audits to identify potential vulnerabilities.',
//               title: 'Assessing Site Security'
//           },
//           {
//              id: 'q15',
//              question: 'Who measures my installment?',
//              answer: 'The measurement of your installment typically depends on various factors including your payment method and any applicable terms agreed upon during your purchase process. We ensure transparency by providing detailed information regarding installment plans at the time of purchase.',
//              title: 'Understanding Installment Measurement'
//          },
//          {
//              id: 'q16',
//              question: 'How does SSR work?',
//              answer: 'Server-Side Rendering (SSR) allows web pages to be rendered on the server before being sent to the client. This means when users request a page, they receive fully rendered HTML instead of just JavaScript files that need processing in their browsers.',
//              title: 'Exploring Server-Side Rendering (SSR)'
//          },
//          {
//              id: 'q17',
//              question: 'How would I know my details are secure?',
//              answer: 'You can be assured that your details are secure through various security measures we implement such as encryption protocols and regular security audits. We also provide clear privacy policies detailing how your data is handled.',
//              title: 'Ensuring Your Data Security'
//          },
//          {
//              id: 'q18',
//              question: 'How does SSR work?',
//              answer: 'Server-Side Rendering (SSR) allows web pages to be rendered on the server before being sent to the client. This means when users request a page, they receive fully rendered HTML instead of just JavaScript files that need processing in their browsers.',
//              title: 'Exploring Server-Side Rendering (SSR)' // Duplicate
//          }
//       ]
//   }
// ];
