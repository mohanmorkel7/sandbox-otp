import { Dialog } from '@headlessui/react'
// import { IoIosCloseCircle } from "react-icons/io";
import { IoCheckmarkCircleSharp, IoCloseCircleSharp  } from "react-icons/io5";
import Link from 'next/link'

function TwoFASuccessModel({ isOpen, setIsOpen, message }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed top-0 left-0 w-full h-full bg-black opacity-50 z-40"
          // onClick={() => setIsOpen(true)}
        ></div>
      )}
      <Dialog 
        open={isOpen} 
        onClose={() => {}} 
        className="bg-bggray fixed top-[50%] left-[50%] z-50 p-4 rounded shadow" 
        style={{ transform: 'translate(-50%,-50%)' }}
      >
        <Dialog.Panel>
          {message && message == "Your 2-Factor Authentication has been set successfully." ? 
          <IoCheckmarkCircleSharp size="4rem" className="mx-auto text-[#22C55E]" /> : 
          <IoCloseCircleSharp  size="4rem" className="mx-auto text-[red]" />
          }
          
          <Dialog.Title className="text-xl font-bold text-center mb-2 text-bluedark">
            2FA Setup
          </Dialog.Title>
          {/* <button className='absolute top-4 right-4' onClick={() => setIsOpen(false)}>
            <IoIosCloseCircle size="1.5rem" />
          </button> */}
          <Dialog.Description>
            {message}<br />
          </Dialog.Description>
            {/* {message && message != "You have entered wrong token! Please enter a valid token." ?  */}
            {message && message == "Your 2-Factor Authentication has been set successfully." ? 
            <Link href="/login" className='block mt-4 rounded w-full text-center py-2 bg-bluedark text-white'>
              Go to login
            </Link>
            :
            <Link href="/2FA" onClick={()=> setIsOpen(false)} className='block mt-4 rounded w-full text-center py-2 bg-bluedark text-white'>
              Try Again
            </Link>
          }
          
        </Dialog.Panel>
      </Dialog>
    </>

  )
}

export default TwoFASuccessModel