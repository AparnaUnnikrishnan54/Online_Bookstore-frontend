import { faXmarkCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'

function PaymentFail() {
  return (
    <>
    <UserHeader/>
    <div className='min-h-screen flex justify-center items-center bg-gray-100 p-5'>
        <div className='bg-white shadow-lg rounded-xl p-10 text-center max-w-md w-full'>
            <FontAwesomeIcon icon={faXmarkCircle} className='text-red-500 text-7xl mb-5'/>
            <h1 className='text-3xl font-bold text-red-700'>Payment Failed!</h1>
            <p className='text-gray-600 mt-4'>Unfortunately, your payment could not be processed. Please try again.</p>
            <Link to='/all-books' className='inline-block mt-8 bg-blue-800 text-white px-6 py-3 rounded-lg hover:bg-blue-900'>
            Try Again
            </Link>
        </div>
    </div>
    <Footer/>
    </>
  )
}

export default PaymentFail