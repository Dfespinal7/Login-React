import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {  useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
type ContextProps = {
    user?: string
    userReturned?: userReturnedProps | null
    handleChangeLogin: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
    handleSubmit: (e: React.FormEvent) => void
    logout: () => void
    loading:boolean
}
type AuthContextComponentProps = {
    children: ReactNode
}
type userReturnedProps = {
    email: string | undefined
    password: string | undefined
    role: 'admin' | 'client' | ''
}
const AuthContextCreate = createContext<ContextProps | null>(null)

export const useAuth = () => {
    const context = useContext(AuthContextCreate)
    if (!context) throw new Error('NO hay contexto')
    return context
}

export default function AuthContextComponent({ children }: AuthContextComponentProps) {
    const [userReturned, setUserReturned] = useState<userReturnedProps>({ email: '', password: '', role: '' })
    const [loading,setLoading]=useState(true)
    const handleChangeLogin = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setUserReturned({ ...userReturned, [e.target.name]: e.target.value })
    }
    const navigate = useNavigate()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!userReturned.email || !userReturned.password || !userReturned.role) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Debe llenar todos los campor del formulario'
            })
            return
        }
        localStorage.setItem('userTester', JSON.stringify(userReturned))
        navigate(`/index/${userReturned.role}-dashboard`)
        setLoading(false)
        
    }
    const logout = () => {
        localStorage.removeItem('userTester')
        setUserReturned({ email: '', password: '', role: '' })
        setLoading(true)
        Swal.fire({
            icon: 'success',
            title: 'Sesion cerrada',
            showConfirmButton: false,
            timer: 2000
        })
        navigate('/login')
    }
    useEffect(()=>{
        const user=localStorage.getItem('userTester')
        if(user){
            setUserReturned(JSON.parse(user))
            setLoading(false)
            return
       }
       navigate('/login')
       
    },[])
    return (
        <AuthContextCreate.Provider value={{ user: 'dani',loading, userReturned, handleChangeLogin, handleSubmit, logout }}>
            {children}
        </AuthContextCreate.Provider>
    )
}