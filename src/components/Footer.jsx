import { faFacebook, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function Footer() {
  return (
    <footer className=" mb-4 text-white">
      <div className='bg-slate-800 grid grid-cols-1 md:grid-cols-3 items-start gap-8 px-6 py-12 md:px-12'>
        {/* About Us */}
        <div>
          <h2 className="text-lg mb-4">ABOUT US</h2>
          <p className='text-sm leading-relaxed max-w-md'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Modi veniam porro a ipsam incidunt quam obcaecati, consectetur aspernatur beatae ipsum commodi optio recusandae ut eaque harum nostrum, magni dolorem non!</p>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-lg mb-4">NEWSLETTER</h2>
          <p className='text-sm mb-4'>Stay updated with our latest trends</p>
              {/* input and button */}
          <form className='flex w-full max-w-sm'>
            <input type="email" placeholder='Enter your email' className='bg-white text-black px-3 py-2 outline-none min-w-0 w-full'/>
            <button type='submit' className='bg-yellow-300 text-black px-4 hover:bg-yellow-400'>
              <FontAwesomeIcon icon={faArrowRight}/>
            </button>
          </form>
        </div>

        {/* Follow Us */}
        <div>
          <h1 className="text-2xl mb-2">FOLLOW US</h1>
          <p className='text-sm mb-4'>Let us be social</p>
          {/* icons */}
          <div className='flex text-2xl gap-4'>
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faLinkedin} />
          </div>
        </div>

      </div>


      {/* copyright part */}
      <div className='bg-black text-center text-white py-5 px-3'>
        <h5>Copyright © 2023 All rights reserved | This website is made with by Aparna</h5>
      </div>
    </footer>
  )
}

export default Footer