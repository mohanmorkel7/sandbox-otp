import React from 'react';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import logo from '../../../public/mylapaylogo.png'

const RightSide = () => {

    return (
        <div className=" items-center justify-center mt-48">
            <div className="flex flex-col items-center justify-center gap-2">
                <Image src={logo} alt='logo' width={300} height={200} />
                <div className='text-center'>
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


            {/* <p className="text-[#1D2939] text-center font-medium w-100 text-sm">
                Uncover the next wave in payment tech, partner with us to supercharge your Payment <span id="typed-text" className="text-[#2cade3] font-semibold"></span>like never before.
            </p> */}
        </div>
    );
}

export default RightSide;
