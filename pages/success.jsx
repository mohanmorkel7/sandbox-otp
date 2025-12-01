import { useState, useEffect, useRef, useCallback } from "react";
import Header from "../components/layout/Header";
import { useRouter } from "next/router";
import Footer from "../components/layout/Footer";
import axios from "axios";
import { data } from "../payload";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-json";
import "prismjs/themes/prism.css";
import Loader from "../components/loader";

export default function PaymentSuccess() {
  const router = useRouter();
  const { id } = router.query;
  const [selectedSandboxTestCodes, setSelectedSandboxTestCodes] = useState({});
  const [error, setError] = useState(null);
  const [authObj, setAuthObj] = useState(null);
  const [captureItems, setCaptureItems] = useState(null);
  const editorRef = useRef(null);
  const [loading, setLoading] = useState(true);

  console.log(id, "rendered id");

  const handleEditorChange = (newCode) => {
    console.log("newcode", newCode);
    const parsedJson = JSON.parse(newCode);
    setSelectedSandboxTestCodes(parsedJson);
  };

  const highlightCode = useCallback((code) => {
    return Prism.highlight(code, Prism.languages.json, "json");
    // return highlight.highlightAuto(code).value
  });

  // console.log(id, "this is id=============")

  useEffect(() => {
    console.log("rendered useefect");

    const fetchPayment = async () => {
      console.log(id, "isnide useffect is id=============");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_SANDBOX_URL}cards/fetch-transaction-details`,
        { id }
      );
      const data = response.data;
      console.log("===response is ", response);
      console.log(data, "======this is data");
      const authObj =
        response.data?.data?.[0]?.authorizationrespone?.result?.response;
      setAuthObj(authObj);
      console.log("authObj is", authObj);
      const capture =
        response.data?.data?.[0]?.captureresponse?.result?.response ||
        response.data?.data?.[0]?.captureresponse?.exception;
      setCaptureItems(capture);
      console.log("captureObj is", capture);
      setSelectedSandboxTestCodes(data);
      console.log(data);
      console.log(selectedSandboxTestCodes, "ldfgjsdlgjsdljlk");
    };

    setTimeout(() => setLoading(false), 1500);

    fetchPayment();
  }, [id]);

  // console.log(id, "after useffect is id=============")

  // let url =`${process.env.NEXT_PUBLIC_SANDBOX_URL}cards/fetch-transaction-details`

  // let call= axios.post(url)

  const handleRedirect = () => {
    router.push("/payment-gateway");
  };

  if (loading) return <Loader />;

  return (
    <>
      <Header />
      {/*  */}
      <div className="w-full min-h-screen flex items-start justify-center px-8 py-10">
        <div className=" grid grid-cols-3 gap-6 w-full max-w-6xl ">
          {/* <div className = 'flex-cols:3 gap-4'>
            <div>
              <div className="editor-container">

                <Editor
                  ref={editorRef}
                  value={JSON.stringify(selectedSandboxTestCodes, null, 2)}
                  onValueChange={
                    handleEditorChange
                  }
                  highlight={highlightCode}
                  padding={10}
                  textareaId="codeArea"
                  className="editor"
                  style={{
                    fontFamily: '"Fira code", "Fira Mono", monospace',
                    fontSize: 16,
                    backgroundColor: '#f5f5f5',
                    borderRadius: 5,
                    outline: 0,
                  }} */}
          {/* />
              </div> */}
          <div className="flex justify-start">
            <div className="bg-gray-300 rounded-lg shadow-md p-6 w-full h-[33rem] max-w-2xl">
              {/* <div style = {{display : 'flex', padding: '2rem'}}> */}
              {/* <div style = {{flex : 1 ,borderRight: '1px solid #ccc',paddingRight: '2rem'}}> */}
              <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                {/* {auth && typeof auth == 'object' && Object.keys(auth).length > 0 ? (
                  Object.entries(auth).map(([key,value])=> {
                    <p key ={key}>
                      <strong>{key}:</strong> {String(value)}
                      </p>
                  })
                ):(
                  <p></p>
                )} */}
                {/* {authObj ? (
                  <pre>{JSON.stringify(authObj, null, 2)}</pre>
                ):(
                  <p></p>
                )} */}

                {authObj && (
                  <Editor
                    ref={editorRef}
                    value={JSON.stringify(authObj, null, 2)}
                    onValueChange={handleEditorChange}
                    highlight={highlightCode}
                    padding={10}
                    textareaId="codeArea"
                    className="editor"
                    style={{
                      fontFamily: '"Fira code", "Fira Mono", monospace',
                      fontSize: 16,
                      backgroundColor: "#f5f5f5",
                      borderRadius: 5,
                      outline: 0,
                    }}
                  />
                )}

                {error && (
                  <div style={{ color: "red", marginTop: "10px" }}>{error}</div>
                )}
              </pre>
            </div>
          </div>
          {/* </div> */}
          {/* </div> */}

          <div className="flex items-center justify-center">
            <div className="bg-white items-center p-10 md:p-14 rounded-2xl shadow-2xl text-center max-w-xl w-full h-full transform transition duration-500 ease-in-out hover:scale-105 ">
              {/* ✅ Tick drops from top */}
              <div className="text-7xl text-green-600 ">✅</div>

              {/* Heading - pops out */}
              <h1 className="text-3xl md:text-3xl font-bold text-green-700 mt-4 ">
                Payment Successful!
              </h1>

              {/* Paragraph - pops out a bit later */}
              <p className="mt-5 text-base md:text-sm text-gray-600 animate__animated animate__zoomIn animate__delay-1s">
                Thank you for your purchase. We’ve received your payment and
                your transaction is now complete.
              </p>

              {/* <a
            href={process.env.RETURN_HOME_URL}
            className="mt-8 inline-block bg-greentext text-white px-8 py-3 rounded-full font-medium text-lg shadow-md hover:bg-green-700 hover:shadow-lg transition-all duration-300 animate__animated animate__fadeInUp animate__delay-3s"
          >
            Go to Home
          </a>
           */}
              <button
                onClick={handleRedirect}
                className="mt-20 inline-block bg-greentext  text-white px-8 py-3 rounded-full font-medium text-lg shadow-md hover:bg-green-700 hover:shadow-lg transition-all duration-300 animate__animated animate__fadeInUp animate__delay-3s"
              >
                Go to Home
              </button>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-gray-300 rounded-lg shadow-md p-6 w-full h-[33rem] max-w-2xl">
              {/* <div style = {{display : 'flex', padding: '2rem'}}> */}
              {/* <div style = {{flex : 1 ,borderRight: '1px solid #ccc',paddingRight: '2rem'}}> */}
              {/* {auth && typeof auth == 'object' && Object.keys(auth).length > 0 ? (
                  Object.entries(auth).map(([key,value])=> {
                    <p key ={key}>
                      <strong>{key}:</strong> {String(value)}
                      </p>
                  })
                ):(
                  <p></p>
                )} */}

              {captureItems && (
                <Editor
                  ref={editorRef}
                  value={JSON.stringify(captureItems, null, 2)}
                  onValueChange={handleEditorChange}
                  highlight={highlightCode}
                  padding={10}
                  textareaId="codeArea"
                  className="editor"
                  style={{
                    fontFamily: '"Fira code", "Fira Mono", monospace',
                    fontSize: 16,
                    backgroundColor: "#f5f5f5",
                    borderRadius: 5,
                    maxHeight: 500,
                    "overflow-y": "auto",
                    outline: 0,
                  }}
                />
              )}
              {/* // ):(
                //   <p className="text-md ml-20 font-bold mt-52  text-red hover:text-blue-500">Capture Failed </p>
                // )} */}
              {error && (
                <div style={{ color: "red", marginTop: "10px" }}>{error}</div>
              )}
              {/* </div> */}
              {/* </div> */}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
