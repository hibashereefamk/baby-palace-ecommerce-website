import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Register from './pages/register'
import Login from './pages/login'
import Navbar from './pages/navbar'
import Home from './pages/home'
import About from './pages/about'
import Products from './pages/products'
import Wishlists from './pages/wishlists'
import Cart from './pages/Cart'
import Profile from './pages/profile'
import { Navigate } from 'react-router-dom'
import ProductDetails from './pages/productdetails'
import Buy from './pages/Buy'
import Order from './pages/order'
import WhishlistCounter from './components/whishlistcounter.jsx'
import Adminprotected from './admin/AdminProtected.jsx'
import Dashboard from './admin/dashboard.jsx'
import Users from './admin/users.jsx'
import Orders from './admin/orders.jsx'
import AdminProducts from './admin/AdminProducts.jsx'
import Sidemenu from './admin/sidebar.jsx'




function App () {
  const ConditionalNavbar = () => {
    const location = useLocation()
    if (
      location.pathname === '/login' ||
      location.pathname === '/register' ||
      location.pathname === '/admin'||
      location.pathname === '/admin/products'||
      location.pathname === '/admin/users'||
      location.pathname === '/admin/orders'
     

    ) {
      return null
    } else {
      return <Navbar />
    }
  }

  return (
    <div>
      <BrowserRouter>
        <WhishlistCounter>
          <ConditionalNavbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/products' element={<Products />} />
            <Route path='/about' element={<About />} />
            <Route path='/wishlists' element={<Wishlists />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/products/:id' element={<ProductDetails />} />
            <Route path='/register' element={<Register />} />
            <Route path='/Buy' element={<Buy />} />
            <Route path='/login' element={<Login />} />
            <Route path='/order' element={<Order />} />


              <Route path='/admin' element={<Adminprotected />}>
                 <Route element={<Sidemenu/>}>
                  <Route index element={<Dashboard />} />
                  <Route path='users' element={<Users/>} />
                  <Route path='products' element={<AdminProducts/>} />
                  <Route path='orders' element={<Orders/>} />
                  </Route>
                
              </Route>

            <Route
              path='/user'
              element={<Profile /> ? <Profile /> : <Navigate to={'/login'} />}
            />
            <Route path='*' element={<Navigate to={'/login'} />} />
          </Routes>
        </WhishlistCounter>
      </BrowserRouter>
    </div>
  )
}

export default App
