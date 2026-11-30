import { useContext, useState } from 'react'
import './App.css'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faUser} from '@fortawesome/free-solid-svg-icons'
import Home from './users/pages/Home'
import Profile from './users/pages/Profile'
import ViewBook from './users/pages/ViewBook'
import AllBooks from './users/pages/AllBooks'
import Contact from './users/pages/Contact'
import Dashboard from './admin/pages/Dashboard'
import Settings from './admin/pages/Settings'
import Resource from './admin/pages/Resource'
import {Route,Routes} from 'react-router-dom'
import Preloader from './components/Preloader'
import Auth from './pages/Auth'
import Pnf from './pages/Pnf'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer, toast } from 'react-toastify';
import PaymentSuccess from './users/pages/PaymentSuccess'
import PaymentFail from './users/pages/PaymentFail'
import {routerContext} from './contextAPI/RouterGuardContext'
function App() {
//  first wanna display preloader
const [loading,setLoading]=useState(true)
const {role,setRole,isAuthorized,setIsAuthorized}=useContext(routerContext)
// after a particular time show home page
setTimeout(()=>{
  setLoading(false)
},2500)

  return (
    <>
    <ToastContainer
    position='top-center'
    autoClose={5000}
    closeOnClick={false}
    theme='colored'/>
      <Routes>
        <Route path='/' element={loading?<Preloader/>:<Home/>}/>

        <Route path='/register' element={<Auth insideRegister/>}/>
        <Route path='/login' element={<Auth/>}/>

        <Route path='/all-books' element={<AllBooks/>}/>
        <Route path='/contact' element={<Contact/>}/>

{ role=='user' && (
       <>
        <Route path='/book/:id/view' element={<ViewBook/>}/>
        <Route path='/profile/:id' element={<Profile/>}/>
        <Route path='/payment-success' element={<PaymentSuccess/>}/>
        <Route path='/payment-failure' element={<PaymentFail/>}/>
       </>
       )
}
        { 
          role=='admin' &&(
            <>
            <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/resources' element={<Resource/>}/>
        <Route path='/settings' element={<Settings/>}/>
            </>
          )
        }

        <Route path='/*' element={<Pnf/>}/>
      </Routes>
    </>
  )
}

export default App
