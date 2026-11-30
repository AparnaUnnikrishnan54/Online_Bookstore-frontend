import React, { useContext, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { faBars, faUser } from '@fortawesome/free-solid-svg-icons'
import axiosInstance from '../../api/axiosinstance'
import {routerContext} from '../../contextAPI/RouterGuardContext'


function UserHeader() {

    const [listStatus, setListStatus] = useState(false) // Controls the mobile menu: false = links hidden, true = links shown

    const [token, setToken] = useState("") //stores the jwt token read from sessionstorage. empty string = user not logged in , so login btn is shown
    const [userDp, setUserDp] = useState("")  // stores the profile picture URL of the logged-in user

    // console.log("Token:", token);


    const {role,setRole,isAuthorized,setIsAuthorized}=useContext(routerContext)
    //profile pic dropdown  (Profile & logout)   
    const [toggleDropdown, setToggleDropdown] = useState(false) //false = hidden 

    // useEffect runs once on first load: reads the saved token and user from sessionStorage and stores them in state to show the profile picture instead of the Login button
    useEffect(() => {
        //check whether both token & user were saved at login
        if (sessionStorage.getItem("token") && sessionStorage.getItem("user")) {
            
            //put the saved token into state, which re-render the header & switches the login btn to the profile pic
            setToken(sessionStorage.getItem("token"))

            //user was saved as text with json.stringify, so json.parse converts it back into an object
            const user = JSON.parse(sessionStorage.getItem("user"))
            //take the profile url from user object and store it in state
            setUserDp(user.picture)
        }
    }, [])

    const navigate=useNavigate()
    //logout
    const logout=()=>{
        sessionStorage.clear()
        setToken("")
        setUserDp("")
setIsAuthorized(false)
setRole('')
        //navigate to home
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

                {/* login block */}
                <div className='md:flex items-center justify-end hidden'>
                    <FontAwesomeIcon icon={faInstagram} className='text-2xl' />
                    <FontAwesomeIcon icon={faTwitter} className='text-2xl' />
                    <FontAwesomeIcon icon={faFacebook} className='text-2xl' />

                    {/* login btn before login , profile dp after login */}
                    {
                        !token ?
                            <Link to={'/login'} className='bg-black text-white rounded-xl font-bold ms-3 p-2
                             hover:bg-white hover:text-black hover:border hover:border-black'>
                                <FontAwesomeIcon icon={faUser} />Login
                            </Link>
                            :
                            <div className='relative'>
                                <button onClick={() => setToggleDropdown(!toggleDropdown)}>
                                    {/* Display the user's profile picture */}
                                    <img src={
                                         // If the user has not set a profile picture, display the default image
                                        userDp=="" 
                                        ? '/default-header-dp.avif' 
                                        // If the profile picture is from Google, use its original URL
                                        : userDp?.startsWith("https://lh3.googleusercontent.com")
                                            ?userDp
                                             // Otherwise, the image is uploaded to our backend.
                                            // Construct the image URL using the backend URL and stored filename
                                            :`${axiosInstance.defaults.baseURL}/uploads/${userDp}`
                                        }
                                        alt="" style={{ width: '50px', height: '50px', borderRadius: '50%' }} className='mx-3' />
                                </button>
                                {/* when clicking dp a modal should be appears  */}
                                {toggleDropdown &&
                                    <div className='py-5 px-10 shadow-lg rounded-sm bg-gray-100 absolute right-10 font-semibold'>
                                        <Link to={'/profile/5'}>Profile</Link>
                                        <button className='cursor-pointer my-1' onClick={logout}>Logout</button>
                                    </div>
                                }
                            </div>
                    }
                </div>
            </div>

            <nav className='w-full p-3 text-white bg-slate-800'>
                <div className='flex justify-between items-center md:hidden'>
                    {/* menu icon & login visible only on small screens  */}
                    <button onClick={() => setListStatus(!listStatus)}><FontAwesomeIcon icon={faBars} /></button>
                    <Link to={'/login'} className='border border-white rounded px-3 py-2 ms-3'>Login</Link>
                </div>
                <ul className={listStatus ? 'flex flex-col' : 'md:flex justify-center items-center hidden'}>
                    <Link to={'/'} className='font-bold md:mx-4 mt-3 md:mt-0'>HOME</Link>
                    <Link to={'/all-books'} className='font-bold md:mx-4 mt-3 md:mt-0'>BOOKS</Link>
                    <Link to={'/contact'} className='font-bold md:mx-4 mt-3 md:mt-0'>CONTACT</Link>
                </ul>
            </nav>
        </>
    )
}

export default UserHeader