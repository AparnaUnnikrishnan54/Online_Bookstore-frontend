import axios from "axios";
const axiosInstance=axios.create({
    baseURL:'https://online-bookstore-backend-cmup.onrender.com'
    // timeout:30000
})

//response interceptor : handling token append to headers
axiosInstance.interceptors.request.use(
    (config)=>{
        const token=sessionStorage.getItem("token")
        if(token){
            config.headers.Authorization=`Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }
)

// response interceptor :handling global/common errors
axiosInstance.interceptors.response.use(


    (response)=>{
        return response
    },
    (error)=>{
        if(error.response){
            const status=error.response.status
            if(status==401){
                console.log("Unauthorised access...Please Login");
                
            }
            else if(status==404){
                console.log("API not found");
                
            }
            else if(status==500){
                console.log("Server error!!");
                
            }
        }
            else if(error.request){
                // return error.request
                console.log("No response from server")
                
            }
            else{
                console.log("error:"+ error.message);
                
            }
            return Promise.reject(error)
        }
   
)
export default axiosInstance