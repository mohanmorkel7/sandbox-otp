import { useState, useEffect, useRef, useCallback } from "react"
import Header from '../components/layout/Header';
import { useRouter } from 'next/router';
import Footer from '../components/layout/Footer';
import axios from "axios"
import { data } from '../payload';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-json'
import 'prismjs/themes/prism.css'
import Loader from "../components/loader"

export default function PaymentFailure() {
    const router = useRouter()
    const { id } = router.query;
    const [selectedSandboxTestCodes, setSelectedSandboxTestCodes] = useState({});
    const [error, setError] = useState(null);
    const [authObj, setAuthObj] = useState(null);
    const [loading,setLoading] = useState(true);
    const [captureItems, setCaptureItems] = useState(null)
    const editorRef = useRef(null);

    const handleEditorChange = (newCode) => {
        console.log('newcode', newCode);
        const parsedJson = JSON.parse(newCode);
        setSelectedSandboxTestCodes(parsedJson);
    }




    const highlightCode = useCallback((code) => {
        return Prism.highlight(code, Prism.languages.json, 'json')
        // return highlight.highlightAuto(code).value
    })


    useEffect(() => {

        console.log("rendered useefect")

        const fetchPayment = async () => {
            console.log(id, "isnide useffect is id=============")
            const response = await axios.post(`${process.env.NEXT_PUBLIC_SANDBOX_URL}cards/fetch-transaction-details`, { id })
            const data = response.data;
            // console.log(data,'this is data');
            const authObj =  await response?.data?.data?.[0]?.authorizationrespone?.exception;
            // console.log(response.data,"ttttttt")
            setAuthObj(authObj)
            console.log("authObj is", authObj)
            const capture =  response.data?.data?.[0]?.captureresponse?.result?.response
            setCaptureItems(capture)
            console.log("captureObj is", capture)
            setSelectedSandboxTestCodes(data)
            console.log(data)
            console.log(selectedSandboxTestCodes, "ldfgjsdlgjsdljlk")
        }

         setTimeout(() => setLoading(false),2000);

        fetchPayment();
    }, [id])





    const handleRedirect = () => {
        router.push('/payment-gateway')

    }

      if (loading) return  <Loader/>

    return (
        <>
        {}
            <Header />
           <div className="w-full min-h-screen flex items-start justify-center px-8 py-10">
         <div className=" grid grid-cols-3 gap-6 w-full max-w-6xl ">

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

                {authObj ? (<Editor
                  ref={editorRef}
                  value={JSON.stringify(authObj, null, 2)}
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
                  }}
                />
            ):(
                <p className="text-md ml-20 font-bold mt-52  text-red hover:text-blue-500">Authorization Response Failed </p>
            )}


                {error && <div style={{ color: 'red', marginTop: '10px' }}>{error}</div>}
              </pre>
            </div>
          </div>
          {/* </div> */}
          {/* </div> */}


          <div className="flex items-center justify-center">
            <div className="bg-white items-center p-10 md:p-14 rounded-2xl shadow-2xl text-center max-w-xl w-full  transform transition duration-500 ease-in-out hover:scale-105 ">

                    {/* ❌ Error Icon */}
                    <div className="text-7xl text-red-600  drop-shadow-lg">

                        ❌
                    </div>

                    {/* Heading */}
                    <h1 className="text-4xl md:text-5xl font-bold text-red-700 mt-4 ">

                        Payment Failed
                    </h1>

                    {/* Message */}
                    <p className="mt-5 mb-5 text-base md:text-lg text-gray-600">

                        Unfortunately, your payment could not be processed. Please try again.
                    </p>
            
                    <button onClick={handleRedirect} className='className="mt-10 inline-block bg-red text-white px-8 py-3 rounded-full font-medium text-lg shadow-md hover:bg-red-700 hover:shadow-lg transition-all duration-300 animate__animated animate__fadeInUp animate__delay-3s"'> Try Again</button>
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
            
                          {captureItems ? (<Editor  
                              ref={editorRef}
                              value={JSON.stringify(captureItems, null, 2)}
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
                              }}
                              />
                            ):(
                              <p className="text-md ml-20 font-bold mt-52  text-red hover:text-blue-500">Capture Failed </p>
                            )}
            
            
                          {error && <div style={{ color: 'red', marginTop: '10px' }}>{error}</div>}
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

