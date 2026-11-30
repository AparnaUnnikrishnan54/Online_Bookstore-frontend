import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons'
import Edit from '../components/Edit'
import axiosInstance from '../../api/axiosinstance'
import { addBookAPI, getAbstractAPI, removeUserBookAPI, userBookAPI, userBoughtBookAPI } from '../../api/allAPI'
import { toast } from 'react-toastify'
import useDebounce from '../../hooks/useDebounce'


function Profile() {
  // Sell Books / Book Status /Purchase History
  const [activeTab, setActiveTab] = useState(1)


  const [token, setToken] = useState("")
  const [userDp, setUserDp] = useState("")
  const [name, setName] = useState("")
  const [bio, setBio] = useState("")

  //for 'sell books' part
  const [bookDetails, setBookDetails] = useState({
    title: "", author: "", pages: "", imgUrl: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: []
  })
  //console.log(bookDetails);

  //state for selected image preview url storing
  const [preview, setPreview] = useState("")

  const [previewList, setPreviewList] = useState([])

  const [userBooks,setUserBooks]=useState([])

  const [purchasedBooks,setPurchasedBooks]=useState([])

  const debouncedTitleSearch=useDebounce(bookDetails.title,500)

  const generateAbstract=async()=>{
    const res=await getAbstractAPI({title:debouncedTitleSearch})
    if(res.status(200)){
      //displays in the abstract field
      setBookDetails({ ...bookDetails, abstract: res.data.content })
    }
  }
  useEffect(()=>{
    if(debouncedTitleSearch){
      //api call
      generateAbstract()
    }
  },[debouncedTitleSearch])


  useEffect(() => {
    //check whether user were saved at login
    if (sessionStorage.getItem("user")) {

      // Convert the stored text back into an object: { username: "Aparna", ... }
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDp(user.picture)
      //read the key that actually exists in the object(username), and store it in the state variable called "name"
      setName(user.username)
      setBio(user.bio)
    }
  }, [])

//the function must be called only when the activetab==2 (book status)
useEffect(()=>{
  if(activeTab==2){
    getUserSoldBooks()
  }
},[activeTab])

useEffect(()=>{
  if(activeTab==3){
    getUserPurchesedBooks()
  }
},[activeTab])
  //image selected should be shown as prreview and should be stored in uploads
  const handleFileUpload = (e) => {
    const imageFile = e.target.files[0]
    //store it in the bookDetails state so call setBookDetails()
    setBookDetails({ ...bookDetails, uploadImages: [...bookDetails.uploadImages, imageFile] })
    const url = URL.createObjectURL(imageFile)
    setPreview(url)
    setPreviewList([...previewList, url])
  }

  const resetForm=()=>{
    setBookDetails({title: "", author: "", pages: "", imgUrl: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: []})
    setPreview("")
    setPreviewList([])
  }


  const handleAddBook=async()=>{
    const {title,author,pages,imgUrl,price,discountPrice,abstract,publisher,isbn,language,category,uploadImages}=bookDetails
    if(title&&author&&pages&&imgUrl&&price&&discountPrice&&abstract&&publisher&&isbn&&language&&category&&uploadImages?.length){
      const reqBody=new FormData()
      
      for (let key in bookDetails){
        if(key!='uploadImages'){
          reqBody.append(key,bookDetails[key])
        }
        else{
          uploadImages?.forEach(imgfile=>{
            reqBody.append('uploadImages',imgfile)
          })
        }
      }
      const res=await addBookAPI(reqBody)
      console.log(res);
      // alert(res.data.message)
      if(res.status==201){
        toast.success("Book added succesfully")
      }
      else{
        toast.error(res.response?.data || "Something went wrong")
      }
      
    }
    else{
      toast.warning("Fill the fields completely")
    }
  }

  const getUserSoldBooks=async()=>{
    const res=await userBookAPI()
    console.log(res);
    if(res.status==200){
      setUserBooks(res.data)
    }
    
  }

  const getUserPurchesedBooks=async()=>{
    const res=await userBoughtBookAPI()
    console.log(res);
    if(res.status==200){
      setPurchasedBooks(res.data)
    }
    
  }

  const removeBook=async(id)=>{
    const res=await removeUserBookAPI(id)
    if(res.status==200){
      getUserSoldBooks()
    }
  }

  
  return (
    <>
      <UserHeader />
      {/* profile pic */}
      <div className='bg-blue-900' style={{ height: '200px' }}></div>

      <div className='p-3 bg-white' style={{ width: '200px', height: '200px', borderRadius: '50%', marginTop: '-130px', marginLeft: '70px' }}>

        <img src={
          userDp == ""
            ? '/default-profile-dp.webp'
            : userDp?.startsWith("https://lh3.googleusercontent.com")
              ? userDp
              : `${axiosInstance.defaults.baseURL}/uploads/${userDp}`
        }
          alt="" style={{ width: '170px', height: '170px', borderRadius: '50%' }} />

      </div>

      <div className='md:flex justify-between px-20 mt-5'>

        <div className='flex items-center'>
          <h1 className='font-bold  md:text-3xl text-2xl text-black'>{name}</h1>
          <FontAwesomeIcon icon={faCircleCheck} className='text-blue-400 ms-3' />
        </div>


        {/* Edit */}
        <div>
          <Edit />
        </div>

      </div>


      <div className='md:px-20 px-5 my-5 text-justify'>
        <p>{bio}</p>
      </div>


      <div className='md:px-40'>
        <div className='flex justify-center items-center my-15'>
          <p onClick={() => setActiveTab(1)} className={activeTab === 1 ? 'text-blue-400 p-4 cursor-pointer border-l border-t border-r border-gray-300' : 'p-4 cursor-pointer border-b border-gray-300'}>Sell Books</p>
          <p onClick={() => setActiveTab(2)} className={activeTab === 2 ? 'text-blue-400 p-4 cursor-pointer border-l border-t border-r border-gray-300' : 'p-4 cursor-pointer border-b border-gray-300'}>Book Status</p>
          <p onClick={() => setActiveTab(3)} className={activeTab === 3 ? 'text-blue-400 p-4 cursor-pointer border-l border-t border-r border-gray-300' : 'p-4 cursor-pointer border-b border-gray-300'}>Purchase History</p>
        </div>
      </div>

      {/* sell books */}
      {
        activeTab === 1 &&
        <form className='bg-blue-100 max-w-5xl mx-auto rounded-2xl shadow-lg mb-5'>
          <h1 className='text-black text-2xl font-bold text-center p-5'>Book Details</h1>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 p-4'>

            <div className='flex flex-col gap-4 '>
              {/* title */}
              <input type="text" value={bookDetails?.title} onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })} placeholder='Title' className='bg-white p-3  rounded-lg w-full placeholder:text-gray-400' />
              {/* author */}
              <input type="text" value={bookDetails?.author} onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })} placeholder='Author' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />
              {/* no.of pages */}
              <input type="text" value={bookDetails?.pages} onChange={(e) => setBookDetails({ ...bookDetails, pages: e.target.value })} placeholder='No.Of Pages' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />
              {/* image url */}
              <input type="text" value={bookDetails?.imgUrl} onChange={(e) => setBookDetails({ ...bookDetails, imgUrl: e.target.value })} placeholder='Image URL' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />
              {/* price */}
              <input type="text" value={bookDetails?.price} onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })} placeholder='Price' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />
              {/* discount price */}
              <input type="text" value={bookDetails?.discountPrice} onChange={(e) => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} placeholder='Discount Price' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />

            </div>

            <div className='flex flex-col gap-4'>
              {/* publisher */}
              <input type="text" value={bookDetails?.publisher} onChange={(e) => setBookDetails({ ...bookDetails, publisher: e.target.value })} placeholder='Publisher' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />
              {/* Language */}
              <input type="text" value={bookDetails?.language} onChange={(e) => setBookDetails({ ...bookDetails, language: e.target.value })} placeholder='Language' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />
              {/* ISBN */}
              <input type="text" value={bookDetails?.isbn} onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })} placeholder='ISBN' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />
              {/* Category */}
              <input type="text" value={bookDetails?.category} onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })} placeholder='Category' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />
              {/* abstract */}
              <textarea type="text" value={bookDetails?.abstract} onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })} placeholder='Abstract' className='bg-white p-3 rounded-lg w-full placeholder:text-gray-400' />


              <div className='flex flex-col items-center justify-center'>
                {/* upload from file */}
                <div>
                  {/*currently selected image preview */}
                  <label htmlFor="bkimg">
                    <input onChange={(e) => handleFileUpload(e)} type="file" className='hidden' id='bkimg' />
                    <img src={preview ? preview : "https://www.pngplay.com/wp-content/uploads/8/Upload-Icon-Image-Transparent-Free-PNG.png"} alt="" height={'90px'} width={'90px'} />
                  </label>

                  {
                    preview && (
                      // Added images as preview + add icon
                      <div className='flex flex-row items-center gap-2 mt-3'>
                        {
                          previewList?.map(imgUrl=>(
                            <img src={imgUrl} alt="" height={'50px'} width={'50px'} />
                          ))
                        }
                        {
                          previewList?.length<3 &&
                          <label htmlFor="bkimg">
                          <FontAwesomeIcon icon={faPlus} className='text-blue-950 ms-3 text-3xl' />
                          <input onChange={(e) => handleFileUpload(e)} type="file" className='hidden' id='bkimg' />
                        </label>
                        }                       
                      </div>
                  )}
                </div>
              {/* Action buttons */}
                  <div className='text-start mt-5'>
                    <button type='button' className='btn bg-green-700 text-white rounded-sm px-20 py-1 me-4' onClick={handleAddBook}>UPLOAD</button>
                    <button className='btn bg-blue-950 text-white rounded-sm px-18 py-1 sm:mt-3' onClick={resetForm}>RESET</button>               
                  </div>
                </div>
              </div>
            </div>

        </form >
      }

      {/* Book Status */}
      {
        activeTab == 2 &&
        <div className='max-w-5xl mx-auto border border-gray-100 rounded-lg mb-10 shadow-sm p-4 md:p-6'>

          {/* Book card */}
          {
            userBooks?.length>0?
            <div className='flex flex-col gap-5'>
              {userBooks?.map((book)=>(
              <div className='bg-blue-100 rounded-lg p-5 md:p-6 grid grid-cols-3 items-center gap-4'>
            {/* Book details */}
            <div className='col-span-2 space-y-4'>
              <h1 className='text-3xl font-semibold text-black'>{book.title}</h1>
              <p className='font-semibold text-lg'>{book.author}</p>
              <p className='text-blue-800'>$ {book.price}</p>
              <p>{book.publisher}</p>
              {/* status badge */}
              {
                book?.status=='Pending'?
                <img src="/pending_badge-removebg-preview.png" alt="" className="w-25 h-25 object-contain" />
                :
                book?.status=='Approved'?
                <img src="/approved_badge-removebg-preview.png" alt="" className="w-25 h-25 object-contain" />
                :
                <img src="/sold-out-star-badge.png" alt="" className="w-25 h-25 object-contain" />
              }
            </div>

            {/* Book cover & delete btn */}
            <div className='col-span-1 flex flex-col items-end gap-3'>
              <img src={book?.imgUrl} alt=""
                className='w-60 h-80  rounded shadow-md' />
              <div >
                <button onClick={()=>removeBook(book?._id)} className='text-red-500 rounded p-2 hover:text-red-800'>
                  <FontAwesomeIcon icon={faTrash} className='text-lg'/>
                </button>
              </div>
            </div>

          </div>
          
            ))}
            </div>
          :
          <p className='text-red-500 font-semibold'>No Books Uploaded Yet</p>
          }

        </div>
      }


      {/* Purchase History */}
      {
        activeTab == 3 &&
        <div className='max-w-5xl mx-auto border border-gray-100 rounded-lg mb-10 shadow-sm p-4 md:p-6'>

          {/* Book card */}
          {
            purchasedBooks?.length>0?
            <div className='flex flex-col gap-5'>
              {purchasedBooks?.map((book)=>(
              <div className='bg-purple-100 rounded-lg p-5 md:p-6 grid grid-cols-3 items-center gap-4'>
            {/* Book details */}
            <div className='col-span-2 space-y-4'>
              <h1 className='text-3xl font-semibold text-black'>{book.title}</h1>
              <p className='font-semibold text-lg'>{book.author}</p>
              <p className='text-blue-800'>$ {book.price}</p>
              <p>{book.publisher}</p>
              {/* sold badge */}
              {
                book?.status=='Sold'&&
                <img src="/sold-out-star-badge.png" alt="" className="w-25 h-25 object-contain" />
              }
            </div>

            {/* Book cover */}
            <div className='col-span-1 flex justify-end'>
              <img src={book?.imgUrl} alt="" className='w-60 h-80  rounded shadow-md' />
            </div>

          </div>
            ))}
            </div>
          :
          <p className='text-red-500 font-semibold'>No Books Purchased Yet</p>
          }

        </div>
      }

      <Footer />
    </>
  )
}

export default Profile

