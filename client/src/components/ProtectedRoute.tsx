import type { ReactNode } from "react"
import { useAuth } from "../context/AuthContext"
import { Navigate } from "react-router-dom"
type RoleProps="admin"|"client"
type ProtectedRouteProps={
  children:ReactNode
  rol:RoleProps[]
}
export default function ProtectedRoute({children,rol}:ProtectedRouteProps) {
  const {userReturned,loading}=useAuth()
  if(loading){
    return <p>Cargando...</p>
  }
  if(!userReturned?.email||!userReturned.role){
    return <Navigate to={'/login'} replace></Navigate>
  }
  
  if(!rol.includes(userReturned.role)){
    return <Navigate to={'/unauthorized'} replace></Navigate>
  }
  return children
}