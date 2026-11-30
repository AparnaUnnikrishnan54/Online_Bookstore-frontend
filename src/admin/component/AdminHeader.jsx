import {faRightToBracket } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import {routerContext} from '../../contextAPI/RouterGuardContext'


function AdminHeader() {
   const {setRole,setIsAuthorized}=useContext(routerContext)
  const navigate=useNavigate()
  const logout=()=>{
    sessionStorage.clear()
    setIsAuthorized(false)
setRole('')
    navigate('/')
  }
  
  return (
    <>
      <div className='grid grid-cols-3'>

            <div className='flex items-center'>
                {/* logo */}
                <img width={'90px'} src="https://st2.depositphotos.com/2586633/10219/v/950/depositphotos_102194092-stock-illustration-books-vector-illustrator-stack-of.jpg" alt="" />
                {/* heading */}
                <h1 className='text-3xl font-bold ms-2 md:hidden'>BOOKSTORE</h1>
            </div>

            <div className='md:flex items-center justify-center hidden'>
                 {/* hidden applies only for small screen */}
                <h1 className='text-3xl font-bold ms-2 '>BOOKSTORE</h1>
            </div>

              {/* logout button */}
            <div className='md:flex items-center justify-end hidden'>
                
                <button onClick={()=>logout()} className='text-xl border rounded p-2'>
                  <FontAwesomeIcon icon={faRightToBracket}/>Logout
                </button>
            </div>

        </div>

        <nav className='w-full p-3 text-white bg-black'>
          <marquee behavior="" direction="">Welcome, Admin! You're all set to manage and monitor the system. Let's get to work!</marquee>
        </nav>

       
    </>
  )
}

export default AdminHeader