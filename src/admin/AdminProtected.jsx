
import { Navigate, Outlet } from 'react-router-dom'


function Adminprotected() {
   
    const role=localStorage.getItem('role')

    if(role==='admin'){
        return <Outlet/>
    }
    return <Navigate to={'/' } replace/>

}

export default Adminprotected