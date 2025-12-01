import React, { useState, useEffect } from 'react';
import axios from 'axios'
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { useRouter } from 'next/router.js';
import toast, { Toaster } from 'react-hot-toast';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import logo from '../public/mylapaylogo.png'




const fetchIds = async () => {


    const response = await fetch(`${process.env.NEXT_PUBLIC_ONBOARDING_URL}onboarding/pa/fetchall`, {
        method: 'GET'
    });
    return response.json();
};

const fetchSubIds = async (id) => {
    try {
        const response = await axios.post(`${process.env.NEXT_PUBLIC_ONBOARDING_URL}onboarding/pa/fetchmerbypa`, { pa_id: id });
        return response.data.result.response

    } catch (error) {
        toast.error(error.response.data.exception)
        console.log(error)

    }

};




const CascadingSelect = () => {
    const [ids, setIds] = useState([]);
    let router = useRouter()
    const [subIds, setSubIds] = useState([]);
    const [subSubIds, setSubSubIds] = useState([]);
    const [selectedId, setSelectedId] = useState('');
    const [selectedSubId, setSelectedSubId] = useState('');
    const [setTId, setsetTId] = useState([]);
    const [selectedTID, setselectedTID] = useState('');

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadIds = async () => {
            setLoading(true);
            const data = await fetchIds();
            setIds(data);
            setLoading(false);
        };
        loadIds();
    }, []);

    useEffect(() => {
        if (selectedId) {
            const loadSubIds = async () => {
                setLoading(true);
                const data = await fetchSubIds(selectedId);

                setSubIds(data);
                setLoading(false);
            };
            loadSubIds();
        } else {
            setSubIds([]);
        }
    }, [selectedId]);

    useEffect(() => {

        let value = selectedSubId


        let Tid = subIds?.filter((item) => {
        

            return value === item.mer_mid
        })

        setsetTId(Tid)



    }, [selectedSubId]);


    const handleSubmit = () => {
     

        router.push(`/payment-gateway?paid=${selectedId}&mid=${selectedSubId}&tid=${selectedTID}`)

    }



    return (

        <>
            <Header />
            <div className='flex items-center justify-center min-h-screen '>

                <div className='flex w-3/4 '>

                    <div className=' flex justify-center mt-36'>
                        <div className=' '>
                            <Image className='ml-44' src={logo} alt='logo' width={300} height={200} />
                            <div className='text-center '>
                                <span className='text-lg font-medium text-[#1D2939]'> Uncover the next wave in payment tech, partner with us to supercharge  </span>
                                <br />
                                <span className='text-lg font-medium text-[#1D2939]' >your Payment </span>

                                <TypeAnimation
                                    sequence={[
                                        '  Gateway',
                                        2000,
                                        "TMS",
                                        2000,
                                        "Infrastructure",
                                        2000
                                    ]}
                                    wrapper="span"
                                    speed={200}
                                    cursor={true}
                                    repeat={Infinity}
                                    style={{ color: "#2cade3", fontSize: '1rem', fontWeight: 'bold' }}


                                />
                                <span className='text-lg font-medium text-[#1D2939]'>Like never before .</span>

                            </div>
                        </div>
                    </div>




                    <div className="max-w-lg mx-auto p-10  shadow-lg rounded-lg py-10 w-3/4 border ">
                        <h2 className="text-2xl font-semibold text-gray-800"></h2>
                        <Toaster position='top-right' toastOptions={{
                            style: {
                                background: '#fee2e2',
                                color: '#b91c1c',
                                border: '1px solid #fca5a5',
                                padding: '12px 16px'
                            }, iconTheme: {
                                primary: '#b91c1c',
                                secondary: '#fee2e2'
                            }
                        }} />

                        {/* {loading && <div className="text-center text-gray-500">Loading...</div>} */}



                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Select PA_ID</label>
                            <select
                                className="block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                value={selectedId}
                                onChange={(e) => {
                                    setSelectedId(e.target.value);
                                    setSelectedSubId('');

                                }}
                            >
                                <option value="">-- Choose an PA-ID --</option>
                                {ids?.result?.response?.Active_Pa_Id.map((id) => (
                                    <option key={id.pa_id} value={id.pa_id}>{` ${id.pa_id}`}</option>
                                ))}
                            </select>
                        </div>

                        {!subIds?.length > 0 ?
                            <div className='mt-6' >
                                <label className="block text-sm font-medium text-gray-700 mb-1">Select MID</label>

                                <div className="block  h-10 w-full px-4 py-2 bg-black border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">  </div>
                            </div>
                            :
                            <div className='mt-6'>
                                <label className="block text-sm font-medium text-gray-700 ">Select MID</label>
                                <select
                                    className="block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    value={selectedSubId}
                                    onChange={(e) => {
                                        console.log(e.target.value, "this is mid")
                                        setSelectedSubId(e.target.value);

                                    }}
                                >
                                    <option value="">-- Choose MID --</option>
                                    {subIds.map((subId) => (
                                        <option key={subId.mer_mid} value={subId.mer_mid}>{`${subId.mer_mid}`}</option>
                                    ))}
                                </select>
                            </div>

                        }



                        {!setTId?.length > 0 ?
                            <div className='mt-6' >
                                <label className="block text-sm font-medium text-gray-700 mb-1">Select TID</label>

                                <div className="block  h-10 w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">  </div>
                            </div> :

                            <div className='mt-6'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Select TID</label>
                                <select
                                    className="block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    value={selectedTID}
                                    onChange={(e) => setselectedTID(e.target.value)}
                                >
                                    <option value="">-- Choose TID --</option>
                                    {setTId[0]?.mer_tid?.map((subSubId) => (
                                        <option key={subSubId.mer_tid} value={subSubId.mer_tid}>{`TID ${subSubId.mer_tid}`}</option>
                                    ))}
                                </select>
                            </div>


                        }









                        {selectedId && selectedSubId && selectedTID ? <button className='bg-bluedark mt-4 text-white w-20 h-10 rounded-md  ' onClick={handleSubmit}>Submit</button> : ''}

                    </div>
                </div>
            </div>


            <Footer />
        </>
    );
};

export default CascadingSelect;
