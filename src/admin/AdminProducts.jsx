import axios from 'axios'
import React, { useEffect, useMemo, useState } from 'react'
import './adminProducts.css'

function AdminProducts () {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('all')
  const [edit, setEdit] = useState({
    id: '',
    name: '',
    image: '',
    category: '',
    price: '',
    brand: '',
    description: ''
  })
  const [add, setAdd] = useState({
    id: '',
    name: '',
    image: '',
    category: '',
    price: '',
    brand: '',
    description: '',
    status:"active"
  })

  const userid = localStorage.getItem('role')
  useEffect(() => {
    axios
      .get('http://localhost:3001/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
  }, [userid])
  const categories = useMemo(() => {
    const allCats = products.map(p => p.category?.toLowerCase())
    return ['all', ...new Set(allCats)]
  }, [products])

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesSearch = p.name?.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = cat === 'all' || p.category?.toLowerCase() === cat
      return matchesSearch && matchesCategory
    })
    return result;
    }, [products, cat, search])

  const changeStatus = (product) => {
    const mode = product.status === 'active' ? 'blocked' : 'active'
    axios
      .patch(`http://localhost:3001/products/${product.id}`, { status: mode })
      .then(res => {
        setProducts(prev =>
          prev.map(p =>
            p.id === product.id ? { ...p, status: res.data.status } : p
          )
        )
      })
      .catch(err => console.error(err))
  }

  const handleaddChange = e => {
    setAdd(prev => ({ ...prev, [e.target.name]: e.target.value.trim() }))
  }

  const addproduct = () => {
    axios
      .post(`http://localhost:3001/products`, add)
      .then(res => {
        setProducts([...products, res.data])
        setAdd({
          id: '',
          name: '',
          image: '',
          category: '',
          price: '',
          brand: '',
          description: '',
        })
      })
      window.location.reload()
      .catch(err => console.error(err))
  }

  const handleChange = e => {
    setEdit(prev => ({ ...prev, [e.target.name]: e.target.value.trim() }))
  }

  const editHandle = (item)=> {
    setEdit(item)
  }

  const saveEdit = () => {
    axios
      .put(`http://localhost:3001/products/${edit.id}`, edit)
      .then(res => {
        setProducts(products.map(p => (p.id === edit.id ? res.data : p)))
        setEdit({
          id: '',
          name: '',
          image: '',
          category: '',
          price: '',
          brand: '',
          description: ''
        })
      })
      .catch(err => console.error(err))
  }

  const deleteHandle = item => {
    axios
      .delete(`http://localhost:3001/products/${item.id}`)
      .then(() => {
        setProducts(products.filter(p => p.id !== item.id))
      })
      .catch(err => console.error(err))
  }

  return (
    <div>
      <div className='products-container'>
        <h2>Products List</h2>
        <div className='filter-products'>
          <select
            className='filter-select'
            onChange={e => setCat(e.target.value)}
          >
            {categories.map((category, index) => (
              <option key={index} value={category}>
                {category.toUpperCase()}
              </option>
            ))}
          </select>

          <input
            name='search'
            placeholder='search......'
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button
            className='add-products'
            onClick={() =>
              setAdd({
                id: Date.now().toString(),
                name: '',
                image: '',
                category: '',
                price: '',
                brand: '',
                description: '',
                 status: 'active',
              })
            }
          >
            ➕ <span className='link-text'>New Product</span>
          </button>
        </div>
        <table className='products-table'>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Id</th>
              <th>Image</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Edit</th>
              <th>status</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{product.id}</td>
                  <td>
                    <img
                      src={product.image}
                      alt={product.name}
                      className='product-img'
                    />
                  </td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>₹{product.price}</td>
                  <td>
                    <button
                      className='edit-btn'
                      onClick={() => editHandle(product)}
                    >
                      Edit
                    </button>
                  </td>
                  <td>
                    <button
                      className='status-btn'
                      style={{
                        backgroundColor:
                          product.status === 'active' ? 'green' : 'red'
                      }}
                      onClick={() => changeStatus(product)}
                    >
                      {product.status === 'active' ? 'Active' : 'Blocked'}
                    </button>
                  </td>
                  <td>
                    <button
                      className='delete-btn'
                      onClick={() => deleteHandle(product)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan='9' className='no-products'>
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className='responsive-card'>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <div key={index + 1} className='res-card'>
                <div>
                  <b>Product id:</b>
                  {product.id}
                </div>
                <div>
                  <b>{product.name}</b>
                </div>
                <div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className='product-img'
                  />
                </div>
                <div>
                  <b>Category:</b>
                  {product.category}
                </div>
                <div>
                  <b>Price:</b>₹{product.price}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    className='edit-btn'
                    onClick={() => editHandle(product)}
                  >
                    Edit
                  </button>
                  <button
                    className='status-btn'
                    style={{
                      backgroundColor:
                        product.status === 'active' ? 'green' : 'red'
                    }}
                    onClick={() => changeStatus(product)}
                  >
                    {product.status === 'active' ? 'Active' : 'Blocked'}
                  </button>
                  <button
                    className='delete-btn'
                    onClick={() => deleteHandle(product)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div>
              <div>No products found</div>
            </div>
          )}

          
        </div>
        {edit.id && (
            <div className='modal-overlay'>
              <div className='modal-box'>
                <h3>Edit Product</h3>
                <label>Title</label>
                <input
                  name='name'
                  value={edit.name}
                  onChange={handleChange}
                  placeholder='Product Name'
                />
                <label>Category</label>
                <input
                  name='category'
                  value={edit.category}
                  onChange={handleChange}
                  placeholder='Category'
                />
                <label>Description</label>
                <textarea
                  name='description'
                  value={edit.description}
                  onChange={handleChange}
                  placeholder='description'
                />
                <label>Price</label>
                <input
                  name='price'
                  value={edit.price}
                  onChange={handleChange}
                  placeholder='Price'
                />
                <label>Brand</label>
                <input
                  name='brand'
                  value={edit.brand}
                  onChange={handleChange}
                  placeholder='Price'
                />
                <label>Image URL</label>
                <input
                  name='image'
                  value={edit.image}
                  onChange={handleChange}
                  placeholder='Image URL'
                />
                <div className='modal-actions'>
                  <button onClick={saveEdit}>Update Product</button>
                  <button
                    onClick={() =>
                      setEdit({
                        id: '',
                        name: '',
                        image: '',
                        category: '',
                        price: '',
                        brand: '',
                        description: ''
                      })
                    }
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
          {add.id && (
            <div className='modal-overlay'>
              <div className='modal-box'>
                <h3>Add Product</h3>
                <label>Title</label>
                <input
                  name='name'
                  value={add.name}
                  onChange={handleaddChange}
                  placeholder='Product Name'
                />
                <label>Category</label>
                <input
                  name='category'
                  value={add.category}
                  onChange={handleaddChange}
                  placeholder='Category'
                />
                <label>Description</label>
                <textarea
                  name='description'
                  value={add.description}
                  onChange={handleaddChange}
                  placeholder='description'
                />
                <label>Price</label>
                <input
                  name='price'
                  value={add.price}
                  onChange={handleaddChange}
                  placeholder='Price'
                />
                <label>Brand</label>
                <input
                  name='brand'
                  value={add.brand}
                  onChange={handleaddChange}
                  placeholder='Price'
                />
                <label>Image URL</label>
                <input
                  name='image'
                  value={add.image}
                  onChange={handleaddChange}
                  placeholder='Image URL'
                />
                <div className='modal-actions'>
                  <button onClick={addproduct}>Add Product</button>
                  <button
                    onClick={() =>
                      setAdd({
                        id: '',
                        name: '',
                        image: '',
                        category: '',
                        price: '',
                        brand: '',
                        description: ''
                      })
                    }
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
      </div>
    </div>
  )
}

export default AdminProducts
