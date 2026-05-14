import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Index from './components/Index'
import AuthContextComponent from './context/AuthContext'
import DashboardUser from './components/DashboardUser'
import DashboardAdmin from './components/DashboardAdmin'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <AuthContextComponent>
          <Routes>
            <Route path='/login' element={<Login></Login>}></Route>
            <Route path='/unauthorized' element={<h1>No autorizado</h1>}></Route>
            <Route path='/index' element={<Index></Index>}>
              <Route path='client-dashboard' element={<ProtectedRoute rol={["client"]}><DashboardUser></DashboardUser></ProtectedRoute>}></Route>
              <Route path='admin-dashboard' element={<ProtectedRoute rol={["admin"]}><DashboardAdmin></DashboardAdmin></ProtectedRoute>}></Route>
            </Route>
          </Routes>
        </AuthContextComponent>
      </BrowserRouter>

    </>
  )
}
