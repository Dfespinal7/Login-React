import { useAuth } from "../context/AuthContext"

export default function Login() {
    const {handleChangeLogin,handleSubmit,logout,userReturned}=useAuth()
  return (
    <div className="bg-gray-100 h-screen flex justify-center items-center flex-col gap-2">
        <button onClick={logout}>logout</button>
        <div className="size-[30%] border border-gray-300 rounded-lg shadow-lg px-3">
            <form action="" onSubmit={handleSubmit} className=" flex flex-col w-full h-full justify-center items-center gap-2 px-3 ">
                <input value={userReturned?.email} onChange={handleChangeLogin} name="email" type="text" placeholder="Ingrese email" className="border w-full rounded-lg px-2 py-1 border-gray-400" />
                <input value={userReturned?.password} onChange={handleChangeLogin} name="password" type="text" placeholder="Ingrese password" className="border w-full rounded-lg px-2 py-1 border-gray-400"  />
                <label htmlFor="" className="w-full font-bold text-gray-400">Rol</label>
                <select value={userReturned?.role} onChange={handleChangeLogin} name="role" id="" className=" w-full border border-gray-400 text-gray-400">
                    <option value="">Seleccione rol</option>
                    <option value="client">Cliente</option>
                    <option value="admin">Administrador</option>
                </select>
                <button className="border p-1 rounded-lg bg-sky-400 font-bold text-white cursor-pointer hover:scale-105 transition-all duration-500">Iniciar sesión</button>
            </form>
            <button onClick={()=>console.log(userReturned)}>Console</button>
        </div>
    </div>
  )
}
