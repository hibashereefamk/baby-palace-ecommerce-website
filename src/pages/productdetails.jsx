import  { useContext, useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CartContext } from "../components/Cartprovider";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user"))); 
  const {updateCartCount}=useContext(CartContext);
  
  useEffect(() => {
    axios.get(`http://localhost:3001/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);


  const addToCart = () => {
    if (!user) {
      toast.error("Please log in first!", { position: "top-right" });
      return;
    }

    const existingItem = user.cart?.find((item) => item.id === product.id);

    let updatedUser;
    if (existingItem) {
      
      updatedUser = {
        ...user,
        cart: user.cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ),
      };
      toast.info("🔼 Increased product quantity!", { position: "top-right" });
    } else {
      
      updatedUser = {
        ...user,
        cart: [...user.cart , { ...product, quantity: 1 }],
      };
      toast.success("🛒 Added to Cart!", { position: "top-right" });
    }

    
    axios
      .put(`http://localhost:3001/users/${user.id}`, updatedUser)
      .then(() => {
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
         updateCartCount();
      })
      .catch((err) => console.error(err));
     
  };

  if (!product) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h2>;
  }

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "40px",
        backgroundColor: "#faeeeeff",
        borderRadius: "16px",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        padding: "30px",
        maxWidth: "900px",
       
      }}>
        
        <div style={{ textAlign: "center"}}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "300px",
              height: "350px",
              objectFit: "cover",
              borderRadius: "12px"
              
            }}
          />
          <NavLink
            to="/products"
            style={{
              display: "inline-block",
              marginTop: "10px",
              textDecoration: "none",
              color: "#007bff",
              fontWeight: "bold",
              fontSize: "16px"
            }}
          >
            ⬅ Back to Shop
          </NavLink>
        </div>

     
        <div >
          <h2 style={{  color: "#222" }}>{product.name}</h2>
          <p style={{ fontSize: "18px", color: "#087a1bff", fontWeight: "bold" }}>₹{product.price}</p>
          <p style={{ margin: "10px 0", fontSize: "16px", color: "#555" }}>{product.description}</p>
          <p>Brand: <strong>{product.brand}</strong></p>
          <p>Stock: <strong>{product.stock}</strong></p>
          <p>Rating: <strong>{product.rating?.rate}</strong></p>
          <p>Age Group: <strong>{product.age_group}</strong></p>

          <button
            onClick={addToCart}
            style={{
              marginTop: "20px",
              backgroundColor: "rgb(230, 52, 82)",
              color: "#fff",
              padding: "12px 25px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
             
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default ProductDetails;
