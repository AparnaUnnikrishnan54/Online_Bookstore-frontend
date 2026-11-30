import { faHouse } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {routerContext} from '../contextAPI/RouterGuardContext'

function pnf() {
  const {role}=useContext(routerContext)
  const navigate=useNavigate()
  const backToHome=()=>{
    if(role=='admin'){
      navigate('/dashboard')
    }
    else{
      navigate('/')
    }
  }
  return (
    <div className="min-h-screen bg-[#fcf8f3] flex flex-col">
      <div className='flex flex-1 items-center flex-col justify-center text-center'>
        <h1 className="text-8xl md:text-9xl font-extrabold text-[#202d50]">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold text-[#202d50] mb-5">Page Not Found!</h2>
        <p className="text-gray-600 text-lg md:text-xl  mb-8 leading-relaxed">Oops! The page you are looking for doesn't exist or has been moved.</p>

        <button onClick={backToHome} className="inline-flex items-center gap-3 bg-[#202d50] text-white px-8 py-4 rounded-full font-semibold text-lg transition duration-300 hover:bg-orange-500 hover:scale-105">
          <FontAwesomeIcon icon={faHouse} /> Go Back Home
        </button>

      </div>

    </div>
  )
}

export default pnf