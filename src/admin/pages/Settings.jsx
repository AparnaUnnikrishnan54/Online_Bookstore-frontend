import React, { useEffect, useState } from 'react'
import SideBar from '../component/SideBar'
import AdminHeader from '../component/AdminHeader'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPen } from '@fortawesome/free-solid-svg-icons'
import axiosInstance from '../../api/axiosinstance'
import { useNavigate } from 'react-router-dom'
import { adminProfileUpdateAPI } from '../../api/allAPI'
import { toast } from 'react-toastify'

function Settings() {
    // State to store the admin's profile details
    const [userDetails,setUserDetails]=useState({
      username:"",
      password:"",
      cPassword:"",
      picture:""
    })
    const [existingDp,setExistingDp]=useState("")
    const [preview,setPreview]=useState("")
    const [pswrdMatch,setPswrdMatch]=useState(true)
  const [imageFile,setImageFile]=useState(true)

  const navigate=useNavigate()

  const [updatedpstatus,setUpdatedpstatus]=useState(false)

    useEffect(()=>{
        if(sessionStorage.getItem("user")){
          const user=JSON.parse(sessionStorage.getItem("user"))
          setUserDetails({...userDetails,
                      id:user._id,
                      username:user.username
                    })
          //store the existing profile picture          
          setExistingDp(user?.picture)
        }
      },[updatedpstatus])

  const handlefileUploads=(e)=>{ 
    const imageFile=e.target.files[0]
    if(imageFile.type.startsWith("image/")){
      setUserDetails({...userDetails,picture:e.target.files[0]})
      setPreview(URL.createObjectURL(e.target.files[0]))
      setImageFile(true)
    }
    else{
      setImageFile(false)
    }
    
  }

  const resetProfileForm=()=>{
      const user=JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({
                  id:user._id,
                  username:user.username,
                  picture:"",
                  password:"",
                  cPassword:""
                })
      setExistingDp(user?.picture)
      setPreview("")
      setPswrdMatch(true)
      setImageFile(true)
  }

   const checkPasswordMatch=(data)=>{
    setUserDetails({...userDetails, cPassword:data})
    userDetails.password==data?setPswrdMatch(true):setPswrdMatch(false)
  }

  //api call
    const handleUpdate=async()=>{
      const {id,username,password,cPassword,picture}=userDetails
      if(username){
        const reqBody=new FormData()
 
        for(let key in userDetails){
          if(key!='picture'){
            reqBody.append(key,userDetails[key])
          }
          else{
            preview ? reqBody.append("picture",picture) : reqBody.append("picture",existingDp)
          }
        }
        const res=await adminProfileUpdateAPI(id,reqBody)
        console.log(res);
        if(res.status==200){
          
          sessionStorage.setItem("user",JSON.stringify(res.data))
          setUpdatedpstatus(true)

          if(res.data.message){
            sessionStorage.clear()
            setTimeout(() => {
              navigate('/login')
            }, 2000);
          }
          toast.success("Profile updated successfully")
        }
        
      }
      else{
        toast.warning("username required")
      }
    }
  return (
    <>
      <AdminHeader />
      <div className='grid grid-cols-5'>

        {/* SIDEBAR */}
        <div className='col-span-1'>
          <SideBar updatedpstatus={updatedpstatus}/>
        </div>

        {/* SETTINGS CONTENT */}
        <div className='col-span-4 p-5'>
          <h1 className='text-center my-4 font-bold text-xl mb-10'>Settings</h1>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>

            {/* description */}
            <div className='text-lg leading-8 text-justify'>
              <p className='mb-8'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto itaque consequuntur quas corrupti accusamus ad, modi impedit voluptates commodi? Reiciendis omnis vero accusantium blanditiis necessitatibus delectus id autem deleniti eligendi.</p>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, reprehenderit facere iste, reiciendis dolor quibusdam ex repellat eos ipsum minima minus totam sunt similique nisi aliquid, unde consequuntur quaerat inventore.Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore adipisci nemo iure distinctio  ducimus  asperiores ut.</p>
            </div>
            {/* setting form */}
            <div className='bg-blue-100 rounded-md p-6'>
                
                {/* profile pic and edit icon */}
                <div className='flex flex-col items-center mb-6'>

                  <div className=' flex justify-center items-center rounded '>
                  <input onChange={(e)=>handlefileUploads(e)} type="file" id='userpic' className='hidden' />
                  <label htmlFor="userpic">
                   
                   {
                    existingDp==""?
                     <img src={preview? preview :"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"} alt=""
                      style={{ height: '100px', width: '100px', borderRadius: '50%' }} />
                      :
                      <img src={preview? preview : `${axiosInstance.defaults.baseURL}/uploads/${existingDp}`} alt=""
                      style={{ height: '100px', width: '100px', borderRadius: '50%' }} />
                   }
                  </label>

                  {/* edit icon */}
                  <FontAwesomeIcon icon={faPen} className='bg-yellow-400 p-1 text-white rounded-sm'
                    style={{ marginTop: '55px', marginLeft: '-20px' }} />

                </div>
                 <p className="mt-2">{userDetails.username}</p>
                </div>

                 {
                      !imageFile && <div className='text-red-400 mx-auto text-sm'>*Only upload Image files</div>
                  }


                {/* admin name  */}
                <input value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})}
                 type="text" placeholder='Admin name' className='bg-white w-full p-2 mb-5 rounded-sm border border-gray-200 outline-none required' />
                
                {/* password */}
                <input value={userDetails.password} onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})}
                type="password" placeholder='New Password' className='bg-white w-full p-2 mb-5 rounded-sm border border-gray-200 outline-none required' />
                {
                  !pswrdMatch&& <div className='text-red-500 text-sm'>Password and Confirm Password must be the same</div>
                }
                {/* confirm password */}
                <input value={userDetails.cPassword} onChange={(e)=>checkPasswordMatch(e.target.value)}
                 type="password" placeholder='Confirm Password' className='bg-white w-full p-2 mb-5 rounded-sm border border-gray-200 outline-none required' />
                
                {/* buttons */}
                <div className='flex gap-3'>
                  <button onClick={resetProfileForm} className='btn flex-1 text-white bg-yellow-500 px-4 py-1 rounded-sm hover:bg-yellow-600'>RESET</button>
                  <button onClick={handleUpdate} className='btn flex-1 text-white bg-green-600 px-4 py-1 rounded-sm hover:bg-green-700'>UPDATE</button>
                </div>

            </div>
          </div>

        </div>

      </div>
    </>
  )
}

export default Settings