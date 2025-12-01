import React from 'react';
import { Loader } from 'lucide-react'

const LoaderOverLay = () => {
    return (
        <div className='fixed inset-0 bg-black bg-opacity-50  flex items-center justify-center z-50'>
            {/* <Loader className="w-12 h-12 text-bluelight animate-spin"/> */}

            {/* <div className='w-16 h-16 border-4 border-[#00b0f0] border-dashed rounded-full animate-spin'> </div> */}
            <div className='w-16 h-16 animate-spin rounded-full border-8 border-solid  border-[#00b0f0] border-t-transparent'></div> 



        </div>
    );
}

export default LoaderOverLay;
