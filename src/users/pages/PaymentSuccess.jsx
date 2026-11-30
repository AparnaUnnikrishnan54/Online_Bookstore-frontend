import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { verifyPaymentAPI } from '../../api/allAPI'


function PaymentSuccess() {
  useEffect(()=>{
    verifyPayment()
  },[])
  const verifyPayment=async()=>{
    const sessionId=new URLSearchParams(window.location.search).get("session_id")
    //console.log(sessionId);
    const res=await verifyPaymentAPI({sessionId})
    console.log(res);
    
    
  }
  return (
    <>
    <UserHeader/>
    <div className='min-h-screen flex justify-center items-center bg-gray-100 p-5'>
        <div className='bg-white shadow-lg rounded-xl p-10 text-center max-w-md w-full'>
            <FontAwesomeIcon icon={faCircleCheck} className='text-green-500 text-7xl mb-5'/>
            <h1 className='text-3xl font-bold text-green-700'>Payment Successful!</h1>
            <p className='text-gray-600 mt-4'>Your payment has been completed successfully.Thank you for purchasing from Bookstore.</p>
            <Link to='/all-books' className='inline-block mt-8 bg-blue-800 text-white px-6 py-3 rounded-lg hover:bg-blue-900'>
            Continue Shopping
            </Link>
        </div>
    </div>
    <Footer/>
    </>
  )
}

export default PaymentSuccess


