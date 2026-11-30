import { faL, faPen, faPenToSquare, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { useEffect } from 'react'
import axiosInstance from '../../api/axiosinstance'
import {toast} from 'react-toastify'
import { userUpdateAPI } from '../../api/allAPI'
import { useNavigate } from 'react-router-dom'


function Edit() {
  const [modalStatus,setModalStatus]=useState(false)
  
  // State to store the user's profile details
  const [userDetails,setUserDetails]=useState({
    username:"",
    password:"",
    cPassword:"",
    bio:"",
    picture:""
  })
  // State to store the user's existing profile picture
  const [existingDp,setExistingDp]=useState("")

  //state to store the preview URL of the newly selected profile picture
  const [preview,setPreview]=useState("")

  const [pswrdMatch,setPswrdMatch]=useState(true)
  const [imageFile,setImageFile]=useState(true)

  const navigate=useNavigate()

  useEffect(()=>{
    //check whether user details are available in sessionStorage
    if(sessionStorage.getItem("user")){
      //convert the stored json string back to js object
      const user=JSON.parse(sessionStorage.getItem("user"))
      //update userDetails state with the existing username & bio
      // Spread operator (...) keeps the other existing state properties unchanged
      setUserDetails({...userDetails,
                  id:user._id,
                  username:user.username,
                  bio:user.bio
                })
      //store the user's existing profile picture          
      setExistingDp(user?.picture)
    }
  },[])
 
  //function to handle profile picture selection
  const handlefileUploads=(e)=>{
    //get the first selected file from the input 
    const imageFile=e.target.files[0]

    //Check whether the selected file is an image
    if(imageFile.type.startsWith("image/")){
      // Store the selected image File object in the userDetails state
      setUserDetails({...userDetails,picture:e.target.files[0]})
      // Create a temporary URL for the selected image. This URL is used to display the image preview before uploading it
      setPreview(URL.createObjectURL(e.target.files[0]))
      setImageFile(true)
    }
    else{
      setImageFile(false)
    }
    
  }

  //function to check whether the password and confirm password match
  const checkPasswordMatch=(data)=>{
     // Store the entered confirm password in userDetails state
    setUserDetails({...userDetails, cPassword:data})
    // Compare the original password with the confirm password. If both are equal, set pswrdMatch to true Otherwise, set it to false
    userDetails.password==data?setPswrdMatch(true):setPswrdMatch(false)
  }

  const resetProfileForm=()=>{
      const user=JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({
                  id:user._id,
                  username:user.username,
                  bio:user.bio,
                  picture:"",
                  password:"",
                  cPassword:""
                })
      setExistingDp(user?.picture)
      setPreview("")
      setPswrdMatch(true)
      setImageFile(true)
  }

  //api call
  const handleUpdate=async()=>{
    const {id,username,password,cPassword,bio,picture}=userDetails
    if(username){
      //api call
      // Create FormData to send text fields and an image file together
      const reqBody=new FormData()

      // Loop through each property in userDetails
      for(let key in userDetails){
        // Append all properties except picture
        if(key!='picture'){
          reqBody.append(key,userDetails[key])
        }
        else{
          // If a new image is selected, append the new image, Otherwise, retain the existing profile picture
          preview ? reqBody.append("picture",picture) : reqBody.append("picture",existingDp)
        }
      }
       // Send the updated details to the backend
      const res=await userUpdateAPI(id,reqBody)
      console.log(res);
      if(res.status==200){
        if(res.data.message){
          sessionStorage.clear()
          setTimeout(() => {
            navigate('/login')
          }, 2000);
        }
        toast.success("Profile updated successfully")
        setModalStatus(false)
      }
      
    }
    else{
      toast.warning("username required")
    }
  }

  return (
    <>
      <button className='text-xl bg-blue-900 text-white rounded-md p-2' onClick={()=>setModalStatus(true)}>
        <FontAwesomeIcon icon={faPenToSquare} />EDIT
      </button>

      {
        modalStatus &&
        <div className='relative z-10'>
        <div className='bg-gray-500/75 fixed inset-0'>

          {/* modal */}
          <div className='flex items-center justify-center min-h-screen'>
            <div style={{ height: '450px', width: '700px' }} className='rounded-2xl'>

              {/* modal header */}
              <div className='bg-black text-white flex items-center justify-between p-2'>
                <h1 className='font-semibold'>User Details</h1>
                <button onClick={()=>setModalStatus(false)}><FontAwesomeIcon icon={faXmark} /></button>
              </div>

              {/* modal body */}
              <div className='bg-blue-200 p-5 flex-1 flex flex-col'>

                {/* profile pic and edit icon */}
                <div className=' flex justify-center items-center rounded '>
                  {/* profile pic (Hidden file input to select a new profile picture) */}
                  <input onChange={(e)=>handlefileUploads(e)} type="file" id='userpic' className='hidden' />
                  <label htmlFor="userpic">
                   
                   {
                    //if the user has not set a profile picture, display the default image 
                    // If a new image is selected, display its preview instead.
                    existingDp==""?
                     <img src={preview? preview :"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"} alt=""
                      style={{ height: '100px', width: '100px', borderRadius: '50%' }} />

                      //if the existing profile picture is from google, use its original image url
                      // Display the preview if the user selects a new image.
                      :
                      existingDp?.startsWith("https://lh3.googleusercontent.com")?
                      <img src={preview? preview : existingDp} alt=""
                      style={{ height: '100px', width: '100px', borderRadius: '50%' }} />

                      //otherwise, the picture was uploaded to our backend
                      //construct its url using backend url & stored filename
                      // Display the preview if the user selects a new image.
                      :
                      <img src={preview? preview : `${axiosInstance.defaults.baseURL}/uploads/${existingDp}`} alt=""
                      style={{ height: '100px', width: '100px', borderRadius: '50%' }} />
                   }
                  </label>

                  {/* edit icon */}
                  <FontAwesomeIcon icon={faPen} className='bg-yellow-400 p-1 text-white rounded-sm'
                    style={{ marginTop: '55px', marginLeft: '-20px' }} />

                </div>
                {/* display an warning message if user selected not an image file */}
                    {
                      !imageFile && <div className='text-red-400 mx-auto text-sm'>*Only upload Image files</div>
                    }

                <div className='w-full mt-3'>
                  <input value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} 
                  type="text" placeholder='username' className='bg-white p-2 w-full rounded' />
                </div>

                <div className='w-full mt-3'>
                  <input value={userDetails.password} onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})}
                  type="password" placeholder='New password' className='bg-white p-2 w-full rounded' />
                </div>

                <div className='w-full mt-3'>
                  <input value={userDetails.cPassword} onChange={(e)=>checkPasswordMatch(e.target.value)}
                  type="password" placeholder='Confirm password' className='bg-white p-2 w-full rounded' />
                </div>
                {
                  !pswrdMatch&& <div className='text-red-500 text-sm'>Password and Confirm Password must be the same</div>
                }

                <div className='w-full mt-3 mb-2'>
                  <input value={userDetails.bio} onChange={(e)=>setUserDetails({...userDetails,bio:e.target.value})}
                  type="text" placeholder='bio' className='bg-white p-2 w-full rounded' />
                </div>

              </div>

              {/* modal footer */}
                <div className='bg-gray-200 mt-auto p-3 flex justify-end gap-2'>
                  <button onClick={resetProfileForm} className='btn bg-yellow-400 text-white rounded-md py-2 px-3 me-2'>RESET</button>
                  <button onClick={handleUpdate} className='btn bg-green-600 text-white rounded-md p-2'>UPDATE</button>
                </div>

            </div>
          </div>

        </div>
      </div>
      }
    </>
  )
}

export default Edit