import React, { useContext } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link, useNavigate } from 'react-router-dom'
import { homeBookAPI } from '../../api/allAPI'
import { useState } from 'react'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import { searchContext } from '../../contextAPI/ShareContext'


function Home() {

  const [homeBooks,setHomeBooks]=useState([])

  const {searchKey,setSearchKey}=useContext(searchContext)

  const navigate=useNavigate()

  const homeBook=async()=>{
    const res=await homeBookAPI()
    console.log(res.data);  
    setHomeBooks(res.data.homeBooks) //store the books returned by the api in react state
  }
  useEffect(()=>{
    homeBook()
  },[])

const handleSearch=()=>{
  if(!searchKey){
    toast.warning("Enter book title")
  }
  else if(!sessionStorage.getItem("token")){
    toast.warning("Please Login")
    setTimeout(() => {
      navigate('/login')
    }, 2000);
  }
  else if(searchKey && sessionStorage.getItem("token")){
    navigate('/all-books')
  }
  else{
    toast.error("something went wrong")
  }

}
  return (
    <>
      <UserHeader />

      {/* landing page */}
      <div style={{ height: '700px' }} className='flex justify-center items-center flex-col
        bg-[url(/landingimage.png)] bg-cover bg-center text-white'>
        <div style={{ height: '700px' ,backgroundColor:"rgba(0,0,0,0.5)"}} className='w-full flex justify-center items-center flex-col'>
          <h1 className='text-6xl font-bold' style={{ fontFamily: 'Dancing Script' }}>Wonderful Gifts</h1>
          <p className='text-xl mt-5'>Give your family and friends a book</p>
          {/* search bar */}
          <div className='mt-8'>
            <input onChange={(e)=>setSearchKey(e.target.value)} type="text" placeholder='Search book' className='bg-white text-black rounded-2xl w-80 py-2
            placeholder:text-gray-500 placeholder:p-3'/>
            <FontAwesomeIcon onClick={handleSearch} icon={faMagnifyingGlass} className='text-gray-500' style={{ marginLeft: '-40px' }} />
          </div>
        </div>
      </div>

      {/* arrivals */}
      <div className='flex justify-center items-center flex-col p-5'>
        <h1 className='text-4xl font-bold'>NEW ARRIVALS</h1>
        <h1 className='mt-5 text-4xl' style={{fontFamily:'Dancing Script'}}>Explore Our Latest Collections</h1>
        
        {/* books */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5 w-full'>
            {
              homeBooks.map((book)=>(
                <div key={book._id}>
              <div className='border shadow p-3 text-center'>
                <img src={book.imgUrl} alt="" style={{height:'350px'}} className='w-full'/>
                <h2 className='font-semibold mt-3'>{book.title}</h2>
                <h3 className='text-blue-900 font-bold'>{book.author}</h3>
                <h5>Rs.{book.price}</h5>
              </div>
            </div>
              ))
            }
        </div>

        <Link to={'/all-books'} className='bg-blue-800 text-white rounded p-2 my-5'>EXPLORE MORE...</Link>

      </div>


      {/* testimony */}
      <section className='md:px-20 flex justify-center items-center flex-col'>
        <h1 className='text-4xl font-bold'>TESTIMONIALS</h1>
        <h1 className='text-2xl mt-5' style={{fontFamily:'Dancing Script'}}>See What Others Are Saying</h1>
        <div className='flex justify-center items-center flex-col my-5'>
          <img src="https://i.pinimg.com/originals/2c/e0/c8/2ce0c8e9423351561f91c33645141120.jpg" alt="" width={'100px'} style={{borderRadius:'50%'}}/>
          <h4 className='font-bold my-2'>Anna</h4>
          <p className='text-justify'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos ad doloribus inventore quam, alias quaerat esse molestiae iste, reiciendis recusandae ex maiores atque asperiores? Reiciendis aspernatur laborum quod maxime iure.
          Odio corrupti esse natus? Velit quisquam sint odit nulla libero! Officiis quod provident blanditiis fugiat odio repudiandae suscipit modi reiciendis, labore sint, necessitatibus, expedita sit perspiciatis alias. Dolorem, animi blanditiis.
          Ipsam et ipsa impedit neque ratione ducimus tenetur dolorem saepe eligendi necessitatibus repellat modi consequatur, ad cum molestias, id voluptatem unde accusantium? Quaerat, ratione saepe! Repellendus ut facere laboriosam pariatur?</p>
 

        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home