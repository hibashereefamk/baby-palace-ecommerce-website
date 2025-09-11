import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Dashboard.css'

function Dashboard () {
  const [users, setUsers] = useState([])
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const userid = localStorage.getItem('role')

  useEffect(() => {
    axios
      .get('http://localhost:3001/users')
      .then(resp => {
        const allUsers = resp.data
        setUsers(allUsers)
        const allOrders = allUsers.flatMap(u => u.orders || [])
        setOrders(allOrders)
      })
      .catch(err => console.error(err))
  }, [userid])

  useEffect(() => {
    axios
      .get('http://localhost:3001/products')
      .then(resp => setProducts(resp.data))
      .catch(err => console.error(err))
  }, [userid])

  const TotalIncome = orders.reduce((total, order) => {
    return total + (order.price || 0) * (order.quantity || 0)
  }, 0)

  return (
    <div className='dashboard-container'>
      <div>
        <div className='logo'>
          <img
            src='baby palace logo .png'
            alt='Baby Palace Logo'
            className='about-logo'
          />
        </div>
        <h2 className='dashboard-header'>Baby Palace</h2>
        <div className='cards-container'>
          <div className='card'>
            <h3>Users</h3>
            <p>{users.length} users</p>
            <Link to={'/admin/users'} className='dashboard-link'>
              Click to see all users
            </Link>
          </div>

          <div className='card'>
            <h3>Products</h3>
            <p>{products.length} products</p>
            <Link to={'/admin/products'} className='dashboard-link'>
              Click to see all products
            </Link>
          </div>

          <div className='card'>
            <h3>Total Income</h3>
            <p>{TotalIncome / 1000000} million</p>
            <Link to={'/admin/orders'} className='dashboard-link'>
              Click to see all orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
