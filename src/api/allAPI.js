import apiservice from "./apiservice";


//register api
export const registerAPI= async(reqBody)=>{
   return await apiservice('POST','/register',reqBody)
}

//login api
export const loginAPI= async(reqBody)=>{
   return await apiservice('POST','/login',reqBody)
}


//google login api
export const googleloginAPI= async(reqBody)=>{
   return await apiservice('POST','/google-login',reqBody)
}


//user edit api
export const userUpdateAPI= async(id,reqBody)=>{
   return await apiservice('PUT',`/user/${id}`,reqBody)
}

//add book api
export const addBookAPI=async(reqBody)=>{
   return await apiservice('POST',`/book`,reqBody)
}

//get home book api
export const homeBookAPI=async()=>{
   return await apiservice('GET',`/home-books`,{})
}

//get all books api
export const allBookAPI=async(searchKey)=>{
   return await apiservice('GET',`/books?search=${searchKey}`,{})
}

//get user sold books
export const userBookAPI=async()=>{
   return await apiservice('GET',`/user-books`,{})
}
//get user purchased books
export const userBoughtBookAPI=async()=>{
   return await apiservice('GET',`/purchased-books`,{})
}

//delete books from book status
export const removeUserBookAPI=async(id)=>{
   return await apiservice("DELETE",`/books/${id}`,{})
}

//get bookdetails in Books page
export const viewBookAPI=async(id)=>{
   return await apiservice("GET",`/book/${id}`,{})
}

//payment api
export const paymentAPI=async(id)=>{
   return await apiservice("GET",`/make-payment/${id}`,{})
}

//payment verify api
export const verifyPaymentAPI=async(reqBody)=>{
   return await apiservice("POST",`/verify-payment`,reqBody)
}

//get all user api - admin side
export const allUserAPI=async()=>{
   return await apiservice("GET",`/users`,{})
}

//get  all books - admin side
export const adminBooksAPI=async()=>{
   return await apiservice("GET",`/admin-books`,{})
}

//book approve - admin side
export const updateStatusAPI=async(id)=>{
   return await apiservice("PUT",`/book-status/${id}`,{})
}


//admin profile edit
export const adminProfileUpdateAPI=async(id,reqBody)=>{
   return await apiservice("PUT",`/admin-edit/${id}`,reqBody)
}

//user side book abstract getting using ai
export const getAbstractAPI=async(reqBody)=>{
   return await apiservice("POST",`/books-ai`,reqBody)
}