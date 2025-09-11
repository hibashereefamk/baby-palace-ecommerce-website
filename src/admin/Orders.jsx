import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const adminid = localStorage.getItem("role");

  useEffect(() => {
    axios
      .get(`http://localhost:3001/users`)
      .then((res) => {
        const allUsers = res.data;
        const allOrders = allUsers.flatMap((u) =>
          (u.orders || []).map((o) => ({
            ...o,
            userid: u.id,
            username: u.username,
          }))
        );
        setOrders(allOrders);
      })
      .catch((err) => console.error(err));
  }, [adminid]);

  return (
    <div className="orders-container">
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>
        Orders
      </h1>
      <table className="orders-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Product Id</th>
            <th>Product Name</th>
            <th>Customer Id</th>
            <th className="customer-name">Customer's</th>
            <th>Quantity</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.length > 0 ? (
            orders.map((order, index) => (
              <tr key={index} >
                <td >{index + 1}</td>
                <td>{order.id}</td>
                <td>{order.name}</td>
                <td>{order.userid}</td>
                <td >{order.username}</td>
                <td>{order.quantity}</td>
                <td>₹{order.price * order.quantity}</td>
                <td>
                  <span className="status-delivered">Delivered</span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="no-orders">
                No orders found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="responsive-card">
        {orders.length > 0 ? (
            orders.map((order, index) => (
              <div key={index} className="res-card">
                <div><b>Product id:</b>{order.id}</div>
                <div><b>Product Name:</b>{order.name}</div>
                <div><b>Customer name:</b>{order.username}</div>
                <div><b>Order quantity:</b>{order.quantity}</div>
                <div><b>Price:</b>₹{order.price * order.quantity}</div>
                <div  className="status-delivered">Delivered</div>
                 
               </div>
            ))
          ) : (
            <div>
              <div>
                No orders found
              </div>
            </div>
          )}
      </div>
    </div>
  );
}

export default Orders;
