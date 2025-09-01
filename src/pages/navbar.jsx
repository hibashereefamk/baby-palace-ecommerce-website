import { Link } from "react-router-dom";
import { Heart, ShoppingCart, LogIn, Home, Info, Package,ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

function Navbar() {
  const [cartCount, setCartCount] = useState(0);
const user = JSON.parse(localStorage.getItem("user"));
  
  const updateCartCount = () => {
    const cart = user?.cart || [];
    setCartCount(cart.length);
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
}, [{cartCount}]);

  return (
    <div
      className="navbar"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 30px",
        backgroundColor: "white",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <img
          src="baby palace logo .png"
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
          stroke={user?.fav?.length > 0 ? "red" : "gray"}
          fill={user?.fav?.length > 0 ? "red" : "gray"}/>
         </Link>

        
        <Link to="/cart" style={linkStyle} className="cart-icon">
          <ShoppingCart size={18} />
          {cartCount > 0 && (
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
              {cartCount}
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
