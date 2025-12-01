import { Dialog } from '@headlessui/react'
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import Link from 'next/link'
 
function SupportQueryModel({ isOpen, setisOpen, handleCancel }) {
  const closeModal = () => {
    console.log("outside click won't close the dialog box")
}
  
  console.log("isOpen inside the querymodal", isOpen)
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
        onClose={closeModal}
        className="bg-bggray fixed top-[50%] left-[50%] z-50 p-4 rounded shadow"
        style={{ transform: 'translate(-50%,-50%)' }}
      >
        <Dialog.Panel>
          <IoCheckmarkCircleSharp size="4rem" className="mx-auto text-[#22C55E]" />
          <Dialog.Title className="text-xl font-bold text-center mb-2 text-bluedark mx-2">
          Thank you for contacting Developer Support.Your request has been submitted, and our team will get back to you within 24 hours.
          </Dialog.Title>
          <Dialog.Description>
          {/* <p className='text-center mt-3'></p> */}
          </Dialog.Description>
           <div className="flex justify-center items-center my-3">
          <Link href="#" onClick={handleCancel} className='className="w-1/2 px-6 py-2 bg-bluelight text-white rounded'>
            Close
          </Link>
          </div>
        </Dialog.Panel>
      </Dialog>
    </>
 
  )
}
 
export default SupportQueryModel
 