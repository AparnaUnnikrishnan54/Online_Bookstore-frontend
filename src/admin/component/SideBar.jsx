import { faBook, faGear, faHome } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axiosInstance from '../../api/axiosinstance'

function SideBar({updatedpstatus}) {
  const [name, setName] = useState("")
  const [adminDp, setadminDp] = useState("")

  useEffect(()=>{
    if(sessionStorage.getItem("user")){
      const admin=JSON.parse(sessionStorage.getItem("user"))
      setName(admin.username)
      setadminDp(admin.picture)
    }
  },[updatedpstatus])
  return (
    <>
      <div className='flex items-center flex-col bg-blue-300  min-h-screen '>
        <img src={
          adminDp == ""
            ? '/default-profile-dp.webp'
              : `${axiosInstance.defaults.baseURL}/uploads/${adminDp}`
        }
          alt="" style={{ width: '120px', height: '120px', borderRadius: '50%' }} className='mt-10'/>
        
        <h1 className='mt-4 font-bold'>{name}</h1>

        <div className='mt-15 '>
            <div className='mt-3'>
              <Link to={'/dashboard'} className='text-lg font-semibold'><FontAwesomeIcon icon={faHome} /> Home</Link>
            </div>
            <div className='mt-3'>
              <Link to={'/resources'} className='text-lg font-semibold'><FontAwesomeIcon icon={faBook} /> All Books</Link>
            </div>
            <div className='mt-3'>
              <Link to={'/settings'} className='text-lg font-semibold'><FontAwesomeIcon icon={faGear} /> Settings</Link>
            </div>
  
        </div>
      </div>
    </>
  )
}

export default SideBar