
import {  useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Buy() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));


  const cart =  user?.cart || [];
  const total =  cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!user) return <h2>Please login to continue</h2>;
  if (cart.length === 0) return <h2>No products to buy</h2>;

  const handleConfirmBuy = () => {
  const updatedOrders = [...(user.orders || []), ...cart];
  const updatedUser = { ...user, orders: updatedOrders, cart: [] };

  axios
    .put(`http://localhost:3001/users/${user.id}`, updatedUser)
    .then(() => {
      localStorage.setItem("user", JSON.stringify(updatedUser));

      toast.success("✅ Payment Successful!", { autoClose: 2000 });

      setTimeout(() => {
        navigate("/order");
      }, 2000);
    })
    .catch((error) => {
      console.error("Error placing order:", error);
      toast.error("❌ Something went wrong!", { autoClose: 2000 });
    });
};

  return (
    <div style={{ padding:" 20px",marginTop: "80px",width:" 100%",boxSizing:" borderBox",}}>
      <h2>Confirm Your Order</h2>
      <div style={{ marginTop:"30px",}}> 
        {cart.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px",
             
              borderBottom: "1px solid #ccc",
            }}
          >
            <span>
              {item.name} (x{item.quantity})
            </span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
      </div>
      <h3 style={{ textAlign: "right", marginTop: "15px" }}>Total: ₹{total}</h3>
      <button
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        onClick={handleConfirmBuy}
      >
        Proceed Payment
      </button>

      
      <ToastContainer />
    </div>
  );
}

export default Buy;
