import React, { useEffect, useState } from "react";

function Order() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  useEffect(() => {
    const updatedUser = JSON.parse(localStorage.getItem("user"));
    setUser(updatedUser);
  }, []);

  if (!user) return <h2>Please login to view your orders</h2>;

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto", padding: "20px" }}>
      <h2>Your Orders</h2>
      {user.orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <div>
          {user.orders.map((item, index) => (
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
      )}
    </div>
  );
}

export default Order;
