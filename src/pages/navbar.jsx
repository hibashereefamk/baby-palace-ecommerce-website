
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, LogIn, Home, Info, Package,ShoppingBag } from "lucide-react";
import { useContext } from "react";
import { UpdatefavContext } from "../components/whishlistcounter";
import { updateContext } from "../components/cartcounter"; 
import logo from "../assets/logo.png"

function Navbar() {
  const {cart}=useContext(updateContext);
  const {favorite}=useContext(UpdatefavContext)

  


  return (
    <div
      className="navbar"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 30px",
        backgroundColor: "white",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        width: "100%",          
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
        height: "80px", 
         boxSizing: "border-box"
       }}>
      
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <img
          src={logo}
          alt="logo"
          style={{ width: "60px", height: "60px", objectFit: "contain" }}
        />
        <Link to="/"  style={linkStyle}>
          <Home size={18}/> HOME
        </Link>
       
        <Link to="/products" style={linkStyle}>
          <Package size={18} /> PRODUCTS
        </Link>
         <Link to="/order" style={linkStyle}>
          <ShoppingBag size={18} />MY ORDER
        </Link>
         <Link to="/about" style={linkStyle}>
          <Info size={18} /> ABOUT
        </Link>
      </div>

      
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <Link to="/wishlists" style={linkStyle}>
         <Heart
          size={18} 
          stroke={favorite> 0 ? "red" : "gray"}
          fill={favorite > 0 ? "red" : "gray"}/>
         </Link>

        
        <Link to="/cart" style={linkStyle} className="cart-icon">
          <ShoppingCart size={18} />
          {cart > 0 && (
            <span
              style={{
                background: "red",
                color: "white",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {cart}
            </span>
          )}
        </Link>

        <div
          style={{
            border: "1px solid black",
            borderRadius: "4px",
            padding: "2px",
          }}
        >
          <Link
            to={localStorage.getItem("user") ? "/user" : "/login"}
            style={linkStyle}
          >
            <LogIn size={18} />
            {localStorage.getItem("user") ? "LOGOUT" : "LOGIN"}
          </Link>
        </div>
      </div>
    </div>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "black",
  display: "flex",
  alignItems: "center",
  gap: "5px",
  fontWeight: "800",
};

export default Navbar;