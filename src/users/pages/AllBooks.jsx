import React, { useContext, useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { allBookAPI } from '../../api/allAPI'
import { searchContext } from '../../contextAPI/ShareContext'



function AllBooks() {
  const [listStatus,setListStatus]=useState(false)

  //books contains the filtered result
  const [books,setBooks]=useState([])

  //to check whether the user is loggedin bcz only login user can access the page
  const [token,setToken]=useState("")

  // Store unique book categories
  const [categoryList,setCategoryList]=useState([])
  //console.log(categoryList);
  
  //state for All books fetched from MongoDB
  const [dummyBooks,setDummyBooks]=useState([])

  const {searchKey,setSearchKey}=useContext(searchContext)
  
  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      setToken(sessionStorage.getItem("token"))
    }
    getAllBooks()
  },[searchKey])

// Fetch all books
  const getAllBooks=async()=>{
    const res=await allBookAPI(searchKey)
    //console.log(res);
    if(res.status==200){
      setBooks(res.data)
      setDummyBooks(res.data)
      const tempCategoryList=res.data.map(bk=>bk.category)
      //console.log(tempCategoryList);
      
      const uniqueCategories=[...new Map(tempCategoryList.map(c=>[c.trim().toLowerCase(),c.trim()])).values()]
      setCategoryList(uniqueCategories)
      //Map store values as key-value pair . ["self help", "Self Help"] ->First value is the normalized key,Second value is the original category name (after trimming)
      // .value() extracts only the values from the Map, not the keys.
    }
    
  }

  const filtered=(categ)=>{
    if(categ!='all'){ //filter applied
      setBooks(dummyBooks?.filter(bk => bk.category.trim().toLowerCase() === categ.trim().toLowerCase()))
    }
    else{
      getAllBooks()
    }

  }
  return (
    <>
      <UserHeader/>
      {
        token?
      <>
      <div className='flex justify-center items-center flex-col my-5'>
        <h1 className='text-3xl font-bold'>COLLECTIONS</h1>
        <input value={searchKey} onChange={(e)=>setSearchKey(e.target.value)} type="text" placeholder='Search By Title' className='border border-gray-500 bg-white rounded mt-5 p-2 text-black md:w-100'/>
      </div>

      
      <div className='md:grid grid-cols-5 p-5 md:px-10 gap-5'>

        {/* filters */}
        <div className='col-span-1'>
          <div className='flex justify-between items-center'>
            <h1 className='text-2xl font-semibold'>Filter</h1>
            <button className='text-xl md:hidden'onClick={()=>setListStatus(!listStatus)}>
              <FontAwesomeIcon icon={faBars}/>
            </button>
          </div>

          <div className={`mt-5 block`}>
            {/* ${listStatus?'block':'hidden'} */}
            {
              categoryList?.map(categ=>(
                <div key={categ}>
                  <input onClick={()=>filtered(categ)} type="radio" name='filter' id={categ} />
                  <label className='ms-3' htmlFor={categ}>{categ}</label>
                </div>
              ))
            }
            <div>
                  <input onClick={()=>filtered('all')} type="radio" name='filter' id='no-filter' />
                  <label className='ms-3' htmlFor="no-filter">No Filter</label>
            </div>
          </div>

        </div>

        {/* card */}
        <div className='col-span-4 md:mt-0 mt-10'>
          <div className='md:grid grid-cols-4 gap-4'>
           {
            books.length>0?
            books?.map(bk=>(
              //only display admin approved books
               <div hidden={bk.status=='Pending'||bk.status=='Sold'} className='border rounded shadow p-3 text-center'>
                  <Link to={`/book/${bk?._id}/view`}> 
                    <img src={bk?.imgUrl} alt="" style={{height:'250px'}} className='w-full'/>
                  </Link>
                  <h3 className='text-blue-900 font-bold mt-3'>{bk?.author}</h3>
                  <h3>{bk?.title}</h3>
                  <h5>{bk?.price}</h5>
              </div>
            ))
            :
            <p className='text-center text-xl text-red-600'>No Books Found</p>
           }
          </div>
        </div>

      </div>
      </>
      :
      <div  className='w-full h-screen flex justify-center items-center flex-col'>
        <p className='font-semibold text-3xl'>Please <Link to='/login' className='text-blue-700'>LOGIN</Link> to continue</p>
      </div>
}
      <Footer/>
    </>
  )
}

export default AllBooks