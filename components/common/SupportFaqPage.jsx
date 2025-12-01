import Link from "next/link";
import { ChevronRightIcon, ArrowRightIcon, RectangleGroupIcon } from "@heroicons/react/20/solid";

const FAQPage = ({ faqData }) => {
  console.log("FAQ DATA");
  console.log(faqData);

  // Extract categories from faqData
  const categories = Object.entries(faqData[0]); // Access the first object and get entries

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center text-bluedark mb-8">
        Frequently Asked Questions
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(([categoryName, questions]) => (
          <div
            key={categoryName} // Using category name as key
            className="bg-white shadow-2xl rounded-lg p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <span className="inline-flex items-center text-bluedark h-12 w-7 text-lg text-gray-400 mb-4 mr-3">
                <RectangleGroupIcon />
              </span>

              <span className="text-xl font-semibold text-bluedark mb-4">
                {categoryName}
              </span>
            </div>
            <ul className="space-y-2">
              {questions.slice(0, 10).map((faq) => (
                <li key={faq.p_id}>
                  <Link
                    href={`/sandbox?api=FAQ/${faq.p_id}`}
                    className="flex items-center text-blue-600 hover:underline"
                  >
                    <span className="flex-1">{faq.question}</span>
                    <ChevronRightIcon className="ml-2 w-5 h-5 text-blue-600 opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
            {/* See All Questions Link */}
            <div className="mt-4">
              <Link
                href={`/sandbox?api=All-Queries`}
                className="flex items-center text-blue-600"
              >
                <span className="mr-2 font-semibold text-bluedark hover:text-bluelight">
                  See All {questions.length} Questions
                </span>
                <ArrowRightIcon className="w-5 h-5 font-bold text-bluedark hover:text-bluelight" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQPage;