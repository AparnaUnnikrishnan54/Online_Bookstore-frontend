import React, { useEffect, useState } from 'react'
import { createContext } from 'react'

export const routerContext=createContext('')
function RouterGuardContext({children}) {
  const [role,setRole]=useState('')
  const [isAuthorized,setIsAuthorized]=useState(false)

  useEffect(()=>{
    if(sessionStorage.getItem("token")&&sessionStorage.getItem("user")){
      const user=JSON.parse(sessionStorage.getItem("user"))
      setIsAuthorized(true)
      setRole(user.role)
    }
  },[role,isAuthorized])
  return (
    <routerContext.Provider value={{role,setRole,isAuthorized,setIsAuthorized}}>
      {children}
    </routerContext.Provider>
  )
}

export default RouterGuardContext