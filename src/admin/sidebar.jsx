import { Link, Navigate, Outlet } from "react-router-dom";
import "./Sidemenu.css";
import { LogOut,LayoutDashboard, Users, Tag, Package } from "lucide-react";
import logo from "../assets/logo.png"


function Sidemenu() {
  const handleLogout=()=>{
    localStorage.clear()
    Navigate('/')
    window.location.reload()
  }
  return (
    <div className="admin-layout">
     
      <div className="sidemenu">
        <img
          src={logo}
          alt="logo"
          className="sidemenu-logo"
        />
        <h2 className="sidemenu-title">
          <u>MENU BAR</u>
        </h2>

        <nav className="sidemenu-links">
          <Link to="/admin" className="sidemenu-link"><LayoutDashboard size={18}/><span className="link-text">Dashboard</span> </Link>
          <Link to="/admin/orders" className="sidemenu-link"><Package size={18}/><span className="link-text"> Orders</span></Link>
          <Link to="/admin/products" className="sidemenu-link"><Tag size={18}/><span className="link-text"> Products</span></Link>
          <Link to="/admin/users" className="sidemenu-link"><Users size={18}/><span className="link-text">Users</span> </Link>
          
        </nav>

        <Link to="/logout" className="sidemenu-logout" onClick={handleLogout}>
          <LogOut size={18}/> <span className="link-text">LOGOUT</span>
        </Link>
      </div>

      
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}

export default Sidemenu;
