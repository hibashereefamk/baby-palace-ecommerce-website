import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || null;
  });

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  if (!user) {
    return <h2 style={{ textAlign: "center" }}>Please log in to see your profile.</h2>;
  }

  return (
    <div style={{ backgroundColor: "white", padding: "20px", margin: "20px", borderRadius: "10px" }}>
      <h2>Profile</h2>
      <p><strong>Name:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Number:</strong> {user.number}</p>

      <h3>Cart Items</h3>
      {user.cart && user.cart.length > 0 ? (
        user.cart.map((item, index) => (
          <p key={index}>
            {item.name} (x{item.quantity}) - ₹{item.price * item.quantity}
          </p>
        ))
      ) : (
        <p>No items in cart.</p>
      )}

      <h3>Orders</h3>
      {user.orders && user.orders.length > 0 ? (
        user.orders.map((item, index) => (
          <p key={index}>
            {item.name} (x{item.quantity}) - ₹{item.price * item.quantity}
          </p>
        ))
      ) : (
        <p>No orders yet.</p>
      )}

      <button
        style={{
          border: "none",
          backgroundColor: "purple",
          color: "white",
          fontWeight: "bold",
          padding: "10px 20px",
          marginTop: "20px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
        onClick={handleLogout}
      >
        LOGOUT
      </button>
    </div>
  );
}

export default Profile;
