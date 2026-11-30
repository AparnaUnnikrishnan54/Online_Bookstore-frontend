import { faEnvelope, faLocationDot, faPaperPlane, faPhone } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useRef } from 'react'
import { toast } from 'react-toastify'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import emailjs from '@emailjs/browser'

function Contact() {
  const form=useRef()
  //reply mail
  const sendEmail = (e) => {
    e.preventDefault();

    const {name,email,title}=form.current
    if(name.value&&email.value&&title.value){
      emailjs.sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, form.current, {
        publicKey: import.meta.env.VITE_PUBLIC_KEY,
      })
      .then(
        () => {
          console.log('SUCCESS!');
          toast.success("Thank you for contacting us")
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
    }
    else{
      toast.warning("fill the form completely")
    }
  };
  return (
    <>
    <UserHeader/>
    {/* contact secion */}
    <div className='p-5'>
      <div className='text-center'>
        <h1 className='text-3xl font-semibold'>Contact Us</h1>
          <p className='text-gray-500 mt-4 max-w-3xl mx-auto'>We'd love to hear from you! Whether you have questions about our books, orders or services, feel free to contact us.Our team is always happy to help.</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-8 my-10'>
        {/* address */}
        <div className='flex items-center justify-center gap-3'>
            <div className='bg-gray-200 w-12 h-12 rounded-full flex items-center justify-center'>
              <FontAwesomeIcon icon={faLocationDot}/>
            </div>
            <div>
              <p className='font-semibold'>Address</p>
              <p className='text-gray-600 text-sm'>123 Main Street, Calicut , Kerala</p>
            </div>
        </div>
        {/* Phone */}
        <div className='flex items-center justify-center gap-3'>
            <div className='bg-gray-200 w-12 h-12 rounded-full flex items-center justify-center'>
              <FontAwesomeIcon icon={faPhone}/>
            </div>
            <div>
              <p className='font-semibold'>Phone</p>
              <p className='text-gray-600 text-sm'>+91 637258125</p>
            </div>
        </div>
        {/* email */}
        <div className='flex items-center justify-center gap-3'>
            <div className='bg-gray-200 w-12 h-12 rounded-full flex items-center justify-center'>
              <FontAwesomeIcon icon={faEnvelope}/>
            </div>
            <div>
              <p className='font-semibold'>Email</p>
              <p className='text-gray-600 text-sm'>bookstore@gmail.com</p>
            </div>
          
        </div>
      </div>
      {/* form,map */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 items-center'>
              
              <div className='bg-gray-200 p-5 md:p-8 rounded-lg shadow-md'>
                <h2 className='text-center font-semibold mb-5'>Send me a Message</h2>
                <form ref={form} onSubmit={sendEmail}>
                  <input type="text" name='name' placeholder='Name' required className='w-full bg-white p-3 rounded outline-none border border-gray-200 mb-2' />
                  <input type="email" name='email'  placeholder='Email id' required className='w-full bg-white p-3 rounded outline-none border border-gray-200 mb-2' />
                  <textarea name='title'  rows={4} placeholder='Message' required className='w-full bg-white p-3 rounded outline-none border border-gray-200 mb-2'></textarea>
                  <button type='submit' className='w-full bg-gray-800 text-white py-3 rounded hover:bg-gray-900'>
                    Send <FontAwesomeIcon icon={faPaperPlane} className='ms-2'/>
                  </button>
                </form>
              </div>

              <div className='w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-md'>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125218.54684728598!2d75.72841388898563!3d11.255555506905731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65938563d4747%3A0x32150641ca32ecab!2sKozhikode%2C%20Keralam!5e0!3m2!1sen!2sin!4v1795420311722!5m2!1sen!2sin" className='w-full h-full border-0' allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
              </div>
            </div>
    </div>
    <Footer/>
    </>
  )
}

export default Contact