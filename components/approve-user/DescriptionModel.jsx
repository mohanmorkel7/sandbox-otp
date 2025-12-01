import { Dialog } from '@headlessui/react'
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import Link from 'next/link'
import { useState } from 'react';



// const handleApprove = () => {
//   alert("hi inside the handle approve")
// }
// const handleCancel = () => {
//   alert("hi inside the handle decline ")
//   setIsOpen(false);
// }

function RegisterSuccessModel({ isOpen, setIsOpen, handleApprove, handleDecline, approveBtnDialog, declineBtnDialog, handleCancel, handleChange, descriptionError }) {
  console.log('approveBtnDialog:', approveBtnDialog);
  console.log('declineBtnDialog:', declineBtnDialog);

  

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
        onClose={() => setIsOpen(false)}
        className="bg-bggray fixed top-[50%] left-[50%] z-50 p-5 rounded shadow box"
        style={{ transform: 'translate(-50%,-50%)' }}
      >
        <Dialog.Panel>
          {/* <IoCheckmarkCircleSharp size="4rem" className="mx-auto text-[#22C55E]" /> */}
          <Dialog.Title className="text-xl font-bold text-left mb-4 text-bluedark">
            { `Are You Sure Want To ${approveBtnDialog ? 'Approve?' : 'Decline?'} ` }
          </Dialog.Title>
          {/* <Dialog.Description>
          You will receive an email with a link to generate your password. After setting up your password and 2-Factor Authentication, you will be able to send test transactions in our sandbox environment.
          </Dialog.Description> */}
          <div className='mt-4'>
            <label htmlFor='description' className='block text-lg font-medium text-gray-700'>
              Description :
            </label>
            <textarea id='description' name='description' rows={6} value={FormData.description} onChange={(e) => handleChange(e)} className='mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-md' />
          </div>

          {
            descriptionError && (<p style={{color: 'red', marginTop: '10px'}}>Description Required</p>)
          }  

          <div className='mt-6 flex justify-end space-x-2'>
            {approveBtnDialog && <button
              type="button"
              className="w-1/2 px-4 py-2 bg-bluedark text-white rounded"
              onClick={handleApprove}
            >
              Approve
            </button>}
            {declineBtnDialog && <button
              type="button"
              className="w-1/2 px-4 py-2 bg-bluedark text-white rounded"
              onClick={handleDecline}
            >
              Decline
            </button>}
            <button
              type="button"
              className="w-1/2 px-4 py-2 bg-bluelight text-white rounded"
              onClick={handleCancel}
            >
              Cancel
            </button>

          </div>

          {/* <Link href="/approve-user" className='block mt-4 rounded w-full text-center py-2 bg-bluedark text-white'>
            Close
          </Link> */}
        </Dialog.Panel>
      </Dialog>
    </>

  )
}

export default RegisterSuccessModel