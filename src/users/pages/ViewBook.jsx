import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera, faEye, faXmark } from '@fortawesome/free-solid-svg-icons'
import { paymentAPI, viewBookAPI } from '../../api/allAPI'
import { Link, useParams } from 'react-router-dom'
import axiosInstance from '../../api/axiosinstance'

function ViewBook() {

  const [modalStatus,setModalStatus]=useState(false)

  const [book,setBook]=useState({})
  const {id}=useParams()
  useEffect(()=>{
    getBookDetails()
  },[id])
  const getBookDetails=async()=>{
    const res=await viewBookAPI(id)
    console.log(res);
    setBook(res.data)
  }

  const makePayment=async()=>{
    const res=await paymentAPI(id)
    //console.log(res);
    if(res.status==200){
      const {checkoutUrl}=res.data
      //redirect to payment ui
      window.location.href=checkoutUrl
    }
  }
  return (
    <>
    <UserHeader/>
    <div className='m-5'>
      <div className='border p-5 shadow border-gray-500'>
        <div className='md:grid grid-cols-4 gap-5'>
          {/* image */}
          <div className='col-span-1'>
            <img className='w-full' src={book.imgUrl} alt="" />
          </div>
          {/* details */}
          <div className='col-span-3 mt-5'>

            <div className='flex justify-between'>
              <h1 className='text-3xl font-bold'>{book?.title}</h1>
              <button onClick={()=>setModalStatus(true)} className='text-gray-500'><FontAwesomeIcon icon={faEye}/></button>
            </div>

            <p className='text-blue-800 my-3 font-bold text-xl'>{book?.author}</p>

            <div className='md:grid grid-cols-3 gap-5 my-10'>
              <p className='font-semibold text-lg'>Publisher : {book?.publisher}</p>
              <p className='font-semibold text-lg'>Language : {book?.language}</p>
              <p className='font-semibold text-lg'>No.of pages : {book?.pages}</p>
              <p className='font-semibold text-lg'>Seller Mail : {book?.sellerMail}</p>
              <p className='font-semibold text-lg'>Real price : {book?.price}</p>
              <p className='font-semibold text-lg'>ISBN : {book?.isbn}</p>
            </div>

            <div>
              <p className='text-lg'>{book?.abstract}</p>
            </div>
            <div className='flex justify-end mt-15'>
              <Link to='/all-books' className='bg-blue-700 text-lg font-semibold text-white py-2 px-6 rounded-lg'>Back</Link>
              <button onClick={makePayment} className='bg-green-600 text-white text-lg font-semibold p-2 rounded-lg ms-4'>By @{book?.discountPrice}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    {
        modalStatus &&
        <div className='relative z-10'>
        <div className='bg-gray-500/75 fixed inset-0'>

          {/* modal */}
          <div className='flex items-center justify-center min-h-screen'>
            <div style={{ height: '450px', width: '700px' }} className='rounded-2xl'>

              {/* modal header */}
              <div className='bg-black text-white flex items-center justify-between p-2'>
                <h1 className='font-semibold'>Book Images</h1>
                <button onClick={()=>setModalStatus(false)}><FontAwesomeIcon icon={faXmark} /></button>
              </div>

              {/* modal body */}
            <div className='bg-blue-100 p-5'>
              <p className='text-blue-600 mb-2'>
                <FontAwesomeIcon icon={faCamera}/> Camera Clicks of the book
              </p>
              <div className='grid grid-cols-2 gap-4 md:grid-cols-3'>
                {
                book?.uploadImages?.map(img=>(
                  <img src={`${axiosInstance.defaults.baseURL}/uploads/${img}`} alt="" className='w-full h-full object-cover rounded-md shadow-md '/>
                ))
              }
              </div>
            </div>

            </div>
          </div>

        </div>
      </div>
      }
    <Footer/>
    </>
  )
}

export default ViewBook