import { useRouter } from "next/router";
import Link from "next/link";
import usePreviousRoute from "../../hooks/usePreviousRoute";
import { useEffect, useState } from "react";

const Breadcrumbs = ({ title }) => {
  const router = useRouter();
  const previousPath = usePreviousRoute();
  const path = router.asPath.split("/").filter((x) => x);
  const [allQueries, setAllQueries] = useState(false);

  useEffect(() => {
    console.log(previousPath);
    console.log(path);
    if (previousPath.includes("All-Queries")) {
      setAllQueries(true);
    }
  }, []);
  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-500">
      <Link href={"/sandbox?api=Product-LandingPage"} className="text-blue-600 hover:text-blue-800">
        Home
      </Link>

      <div className="flex items-center">
        <span className="mx-2 text-gray-400">/</span>
        <Link
          href="/sandbox?api=Contact-Support"
          className="text-blue-600 hover:text-blue-800"
        >
          FAQ
        </Link>
      </div>
      {/* <div className="flex items-center">
        <span className="mx-2 text-gray-400">/</span>
        <Link
          href="/sandbox?api=All-Queries"
          className="text-blue-600 hover:text-blue-800"
        >
          All Queries
        </Link>
      </div> */}
      {previousPath && (
        <div className="flex items-center">
          <span className="mx-2 text-gray-400">/</span>
          <Link
            href="/sandbox?api=All-Queries"
            className="text-blue-600 hover:text-blue-800"
          >
            All Queries
          </Link>
        </div>
      )}
      <div className="flex items-center">
        <span className="mx-2 text-gray-400">/</span>
        <Link href="#" className="text-blue-600 hover:text-blue-800">
          {title}
        </Link>
      </div>

      {/* Displaying the previous path for demonstration */}
      {/* {previousPath && (
        <div className="flex items-center">
          <span className="mx-2 text-gray-400">/</span>
          <Link
            href={previousPath}
            className="text-blue-600 hover:text-blue-800"
          >
            {title}
          </Link>
        </div>
      )} */}
    </nav>
  );
};

export default Breadcrumbs;
