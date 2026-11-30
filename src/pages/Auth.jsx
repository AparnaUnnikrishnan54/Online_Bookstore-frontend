import { faEye, faEyeSlash, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { googleloginAPI, loginAPI, registerAPI } from '../api/allAPI'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { toast } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import {routerContext} from '../contextAPI/RouterGuardContext'

function Auth({ insideRegister }) {

  const [showPwd, setShowPwd] = useState(false) //false = hidden (dots), true = visible (text)
  const navigate = useNavigate()
 const {role,setRole,isAuthorized,setIsAuthorized}=useContext(routerContext)
  //formik configuration
  const formik = useFormik({
    initialValues: {  //The keys must match the input "name" attributes
      username: "",
      email: "",
      password: ""
    },
    // Validation rules using Yup
    validationSchema: Yup.object({
      // Username is validated only in Register mode; in Login mode any value is accepted
      username: insideRegister ? Yup.string().min(3, 'Username must contain at least 3 characters').required('Username is required') : Yup.string(),
      email: Yup.string().email('Invalid Email').required('Email is required'),
      password: Yup.string().required('Password is required')
    }),
    //runs only when the form is submitted AND all validations pass
    // values = { username, email, password }; resetForm clears the fields
    onSubmit: (values, { resetForm }) => {
      // console.log(values);
      if (insideRegister) {
        console.log("register api");
        // Register page: call the register function
        handleRegister(values)

      }
      else {
        console.log("login api");
        // Login page: call the login function
        handleLogin(values)

      }
      resetForm()
    }
  })

  //api calling function for register api
  // userData = { username, email, password } (the validated form values)
  const handleRegister = async (userData) => {
    // Call the register API function - Send the form data to the backend (POST /register) and wait for the reply
    const res = await registerAPI(userData)
    console.log(res);

    if (res.status == 200) {  // Status 200: the backend created the user
      toast.success("Registration successfull... Please Login")
    }
    else if (res.status == 409) { // Status 409: the backend found an existing user with this email
      toast.warning(res.response)
    }
    navigate("/login")


  }

  // api calling function for login api -> called from formik's onSubmit when insideRegister is false.
  // userData = { username, email, password } (username stays empty in login)
  const handleLogin = async (userData) => {
    // Call the login API function, which sends a POST request to /login on the backend
    const res = await loginAPI(userData)
    console.log(res);

    // Status 200: the email and password matched in loginController
    if (res.status == 200) {
      toast.success("Login successfull!!")
      // Save the user details as a string. sessionStorage can only store strings,so JSON.stringify converts the object to text
      sessionStorage.setItem("user", JSON.stringify(res.data.user))

      // Save the JWT token. It will be sent in the Authorization header of later requests to protected routes
      sessionStorage.setItem("token", res.data.token)
setIsAuthorized(true)
      // Move to the admin page for admin & home page for user
      setTimeout(()=>{
        if(res.data.user.role=='admin'){
          setRole('admin')
          navigate('/dashboard')
        }
        else{
          setRole('user')
          navigate('/')
        }
      },3000)
    }
    else if (res.status == 409){
      toast.warning("Invalid Password")
    }

  }


  //google login
  const handleGoogleLogin=async(credentialResponse)=>{
    const {name,email,picture}=jwtDecode(credentialResponse.credential)
    console.log(name,email,picture);

    //api call
    const res= await googleloginAPI({name,email,password:'Googlepassword',picture})
    console.log(res);
    
    if(res.status==200){
      toast.success("Login successfull!!")
      //store details in backend
      sessionStorage.setItem("user", JSON.stringify(res.data.user))
      //store token
      sessionStorage.setItem("token", res.data.token)

      // Move to the admin page for admin & home page for user
      setTimeout(()=>{
        if(res.data.user.role=='admin'){
          navigate('/dashboard')
        }
        else{
          navigate('/')
        }
      },3000)
    }

  }
  return (
    <div className='w-full min-h-screen flex justify-center items-center flex-col text-white bg-[url(/bookimage.png)] bg-cover bg-center'>
      <div className='p-10 w-150'>
        <h1 className='text-3xl text-black font-bold text-center pb-4'>BOOK STORE</h1>

        {/* Register form */}
        <div className='bg-black flex justify-center items-center flex-col text-white p-5 my-5 w-full'>

          <div style={{ height: '100px', width: '100px', borderRadius: '50%' }}
            className='border border-white mb-5 flex justify-center items-center'>
            <FontAwesomeIcon icon={faUser} className='text-3xl' />
          </div>

          <h1 className='text-2xl'>{insideRegister ? "Register" : "Login"}</h1>

          <form onSubmit={formik.handleSubmit} action="" className='my-5'>

            {
              insideRegister &&
              <>
                <input name='username' value={formik.values.username} onChange={formik.handleChange}
                  type="text" placeholder='Username' className='bg-white p-2 w-full rounded text-black placeholder:gray-500 my-2' />
                {/* validation error message */}
                <div className='text-yellow-300 mb-3'>{formik.errors.username}</div>
              </>
            }
            <input name='email' value={formik.values.email} onChange={formik.handleChange}
              type="email" placeholder='Email' className='bg-white p-2 w-full rounded text-black placeholder:gray-500 my-2' />
            <div className='text-yellow-300 mb-3'>{formik.errors.email}</div>


            <div className='relative w-100'>

              <input name='password' value={formik.values.password} onChange={formik.handleChange}
                type={showPwd ? "text" : "password"} placeholder='Password' className='bg-white p-2 w-full rounded text-black placeholder:gray-500 my-2' />
              {
                !showPwd ?
                  <FontAwesomeIcon icon={faEye} onClick={() => setShowPwd(true)} className='absolute right-3 top-5 text-gray-500' />
                  :
                  <FontAwesomeIcon icon={faEyeSlash} onClick={() => setShowPwd(false)} className='absolute right-3 top-5 text-gray-500' />
              }

            </div>
            <div className='text-yellow-300 mb-3'>{formik.errors.password}</div>

            {
              insideRegister ?
                <button type='submit' className='bg-green-700 text-white font-bold rounded p-2 w-full mt-5'>Register</button>
                :
                <button type='submit' className='bg-green-700 text-white font-bold rounded p-2 w-full mt-5'>Login</button>
            }

            {/* or sign up with google using  @react-oauth/google */}
            <p className='text-center'>or</p>
            <GoogleLogin
              onSuccess={credentialResponse => {
                console.log(credentialResponse);
                handleGoogleLogin(credentialResponse)
              }}
              onError={() => {
                console.log('Login Failed');
              }}
            />
          </form>


          {insideRegister ?
            <p>Are you already a user? <Link className='text-blue-700' to={'/login'}>Login</Link></p>
            :
            <p>Don't have an account yet? <Link className='text-blue-700' to={'/register'}>Register</Link></p>
          }
        </div>
      </div>
    </div>
  )
}

export default Auth


//Formik manages form values, submission and form state.
// Yup validates user inputs and displays validation errors.
// Axios sends the validated form data to your backend.