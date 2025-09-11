import React, { useEffect, useState } from "react";

function Order() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  useEffect(() => {
    const updatedUser = JSON.parse(localStorage.getItem("user"));
    setUser(updatedUser);
  }, []);

  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px", color: "#555" }}>
        <h2>Please login to view your orders</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "90px auto", 
        padding: "30px",
       
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#ff7bab" }}>
        Your Orders
      </h2>

      {user.orders.length === 0 ? (
        <p style={{ textAlign: "center", color: "#777", fontSize: "18px" }}>
          No orders found
        </p>
      ) : (
        <div>
          {user.orders.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "15px 20px",
                marginBottom: "12px",
                borderRadius: "10px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                alignItems: "center",
                
              }}
              
              
            >
              <span style={{ fontWeight: "bold", color: "#333" }}>
                {item.name} <span style={{ color: "#777" }}>(x{item.quantity})</span>
              </span>
              <span style={{ color: "#ff7bab", fontWeight: "600" }}>
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Order;
