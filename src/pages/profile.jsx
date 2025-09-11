import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || null;
  });

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
    window.location.reload();
  };

  if (!user) {
    return <h2 style={{ textAlign: "center" }}>Please log in to see your profile.</h2>;
  }

  return (
    <div className="profile-container">
      <div className='details'>
      <h2>My Account</h2>
      <div><img src="https://cdn-icons-png.flaticon.com/512/8345/8345328.png" alt='profile' width={'70px'} height={"70px"}/></div>
      <p><strong>Name:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Number:</strong> {user.number}</p>
      </div>
      <h3 className="section-title">Cart Items</h3>
      <div className="items-list">
        {user.cart && user.cart.length > 0 ? (
          user.cart.map((item, index) => (
            <p key={index}>
              {item.name} (x{item.quantity}) - ₹{item.price * item.quantity}
            </p>
          ))
        ) : (
          <p>No items in cart.</p>
        )}
      </div>

      <h3 className="section-title">Orders</h3>
      <div className="items-list">
        {user.orders && user.orders.length > 0 ? (
          user.orders.map((item, index) => (
            <p key={index}>
              {item.name} (x{item.quantity}) - ₹{item.price * item.quantity}
            </p>
          ))
        ) : (
          <p>No orders yet.</p>
        )}
      </div>
      <div className='button-container'>
      <button className="logout-btn" onClick={handleLogout}>
        LOGOUT
      </button>
      </div>
    </div>
  );
}

export default Profile;
