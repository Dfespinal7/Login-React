import { Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
    const {logout,userReturned,loading}=useAuth()
    return (
        <div className='h-screen'>
            <div className='border h-12 flex justify-between px-5  items-center'>
                <h1>NABVAR</h1>
                <button onClick={()=>console.log(userReturned,loading)}>Console</button>
                <button onClick={logout} className='px-2 py-1 rounded-lg bg-red-500 font-bold text-white'>Logout</button>
            </div>
            <Outlet></Outlet>
        </div>
    )
}
