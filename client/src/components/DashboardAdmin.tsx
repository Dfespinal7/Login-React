import { useAuth } from '../context/AuthContext'

export default function DashboardAdmin() {
  const {userReturned}=useAuth()
  return (
    <div className=' h-full flex justify-center items-center'>Bienvenido Administrador <span className='font-bold text-green-300 px-2'> {userReturned?.email}</span></div>
  )
}
