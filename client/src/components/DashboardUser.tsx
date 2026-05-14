import { useAuth } from '../context/AuthContext'

export default function DashboardUser() {
  const {userReturned}=useAuth()
  return (
    <div className=' h-full flex justify-center items-center'>Bienvenido usuario<span className='font-bold text-green-300 px-2'> {userReturned?.email}</span></div>
  )
}
