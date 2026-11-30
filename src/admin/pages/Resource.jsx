import React, { useEffect, useState } from 'react'
import SideBar from '../component/SideBar'
import AdminHeader from '../component/AdminHeader'
import { Link } from 'react-router-dom'
import { adminBooksAPI, allUserAPI, updateStatusAPI } from '../../api/allAPI'
import axiosInstance from '../../api/axiosinstance'

function Resource() {
  const [activeTab,setActiveTab]=useState(1)

  //display all books
  const [books,setBooks]=useState([])
  const getAllBooks=async()=>{
    const res=await adminBooksAPI("") // search key as ""
    if(res.status==200){
      setBooks(res.data)
    }
  }
  const [users,setUsers]=useState([])
  const getUserList=async()=>{
    const res=await allUserAPI()
    if(res.status==200){
      setUsers(res.data)
    }
  }
  useEffect(()=>{
    if(activeTab==1){
      getAllBooks()
    }
    else if(activeTab==2){
      getUserList()
    }
  },[activeTab])

  


  const approveBook=async (id)=>{
    const res=await updateStatusAPI(id)
    console.log(res);
    
    if(res.status==200){
      getAllBooks()
    }
  }
  return (
    <>
    <AdminHeader/>
    <div className='grid grid-cols-5'>

      {/* SIDEBAR */}
      <div className='col-span-1'>
        <SideBar/>
      </div>

      {/* RESOURCE CONTENT */}
      <div className='col-span-4'>
        <h1 className='text-center my-4 font-bold text-xl'>All Resources</h1>
        <div className='md:px-15'>

          <div className='flex justify-center items-center my-15'>
            <p onClick={() => setActiveTab(1)} className={activeTab === 1 ? 'text-blue-400 p-4 cursor-pointer border-l border-t border-r border-gray-300' : 'p-4 cursor-pointer border-b border-gray-300'}>Book List</p>
            <p onClick={() => setActiveTab(2)} className={activeTab === 2 ? 'text-blue-400 p-4 cursor-pointer border-l border-t border-r border-gray-300' : 'p-4 cursor-pointer border-b border-gray-300'}>UserList</p>
          </div>

          {/* tabs */}
          {
            activeTab==1&& 
          <div className='md:grid grid-cols-4 gap-5'>
            {
              books?.length>0 &&
              books?.map(book=>(
                <div key={book._id} className='border rounded shadow p-3 text-center flex flex-col'>
                  <Link to={`/book/${book._id}/view`}> 
                    <img src={book?.imgUrl} alt="" style={{height:'250px'}} className='w-full'/>
                  </Link>
                  <h3 className='text-blue-900 font-bold mt-3'>{book?.author}</h3>
                  <h3>{book?.title}</h3>
                  <h5>{book?.price}</h5>
                  {
                    book?.status=='Pending' ? 
                    <div className='mt-auto'>
                    <button onClick={()=>approveBook(book?._id)} className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700'>Approve</button>
                  </div>
                  :
                  <img src="/approved_badge-removebg-preview.png" alt="" width={75} />
                  }
              </div>
              ))
            }
          </div>

          }

          {
            activeTab==2&&
            <div className='md:grid grid-cols-3 gap-3'>
              {
                users?.length>0 &&
                users?.map(user=>(
                  <div className='border rounded shadow p-3 text-center bg-gray-300'>
                    <h6 className='text-red-600 font-bold'>ID : {user?._id}</h6>

                    <div className='flex justify-evenly items-center'>
                      
                      <img src={
          user.picture == ""
            ? '/default-profile-dp.webp'
            : user.picture?.startsWith("https://lh3.googleusercontent.com")
              ? user.picture
              : `${axiosInstance.defaults.baseURL}/uploads/${user.picture}`
        } alt=""
                      style={{ width: '120px', height: '120px', borderRadius: '50%' ,objectFit:'cover' }}/>
                    
                      <div>
                        <h3>Name : {user?.username}</h3>
                        <p>Email : {user?.email}</p>
                      </div>

                    </div>
              </div>
                ))
              }
          </div>
          }

        </div>
      </div>

    </div>
    </>
  )
}

export default Resource