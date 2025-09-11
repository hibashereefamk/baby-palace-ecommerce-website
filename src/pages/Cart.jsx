import './cart.css'
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import  { useState, useMemo, useContext } from "react";
import { updateContext } from "../components/cartcounter";


function Cart() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const navigate = useNavigate();
  const {updateCounter}=useContext(updateContext)


  if (!user) {
    return <h1>Oops...! Please login first</h1>;
  }

  
  const updateCart = (newCart) => {
    const updatedUser = { ...user, cart: newCart };
    axios
      .put(`http://localhost:3001/users/${user.id}`, updatedUser)
      .then(() => {
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);
        updateCounter();
      })
      .catch((err) => console.log(err));
  };

  
  const increaseQty = (product) => {
    const updatedCart = user.cart.map((item) =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    updateCart(updatedCart);
  };


  const decreaseQty = (product) => {
    const updatedCart = user.cart
      .map((item) =>
        item.id === product.id
          ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
          : item
      )
      
    updateCart(updatedCart);
  };


  const remove = (product) => {
    const updatedCart = user.cart.filter((item) => item.id !== product.id);
    updateCart(updatedCart);
    updateCounter();
    toast.error("🗑️ Item removed", { autoClose: 2000 });
  };

 
  const totalPrice = useMemo(() => {
    return user.cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [user.cart]);

  
  const buy = () => {
    navigate("/Buy");
  };

  return (
    <div className="carts">
      <h2>Your Cart</h2>
      <div className="carts-container">
        {user.cart.length === 0 ? (
          <h3>Your cart is empty</h3>
        ) : (
          user.cart.map((item, index) => (
            <div className="carts-list" key={index}>
              <div className="carts-list-img-txt">
                <img src={item.image} alt="img" className="fav-img" />
                <div>
                  <h4>{item.name}</h4>
                  <p>Price: ₹{item.price}</p>
                  <p>Total: ₹{item.price * item.quantity}</p>
                </div>
              </div>

           
              <div className="quantity-controls">
                <button onClick={() => decreaseQty(item)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item)}>+</button>
              </div>

             
              <div className="carts-list-btn">
                <button className="buys" onClick={buy}>Buy</button>
                <button className="cancels" onClick={() => remove(item)}>Cancel</button>
              </div>
            </div>
          ))
        )}
      </div>

     
      {user.cart.length > 0 && (
        <div className="cart-summary">
          <h3>Total Price: ₹{totalPrice}</h3>
          <button className="buys" onClick={buy}>Proceed to Buy</button>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}

export default Cart;
