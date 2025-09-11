import React, { useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './whilist.css'
import { useContext } from 'react'
import { updateContext } from '../components/cartcounter'
import { UpdatefavContext } from '../components/whishlistcounter'

function Wishlists () {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const {updateCounter}=useContext(updateContext);
  const {updateFav}=useContext(UpdatefavContext)

  if (!user) {
    return <h1>Oops...! Please login</h1>
  }

  const addToCart = product => {
    let exisititem = user?.cart?.find(item => item.id === product.id)
    if (exisititem) {
      toast.error('item already have', { autoClose: 800 })
    } else {
      let updatedCart = [...(user.cart || []), { ...product, quantity: 1 }]

      let updatedUser = {
        ...user,
        cart: updatedCart
      }

      axios
        .put(`http://localhost:3001/users/${user.id}`, updatedUser)
        .then(() => {
          localStorage.setItem('user', JSON.stringify(updatedUser))
          setUser(updatedUser)
          updateCounter();
          toast.success('🛒 Item added to cart!', {
            position: 'top-right',
            autoClose: 2000
          })
        })
        .catch(err => console.error('Error adding to cart:', err))
    }
    
  }

  const removeFromWishlist = (product) => {
    let updatedFav = user.fav.filter(f => f.id !== product.id)

    let updatedUser = {
      ...user,
      fav: updatedFav
    }

    axios
      .put(`http://localhost:3001/users/${user.id}`, updatedUser)
      .then(() => {
        localStorage.setItem('user', JSON.stringify(updatedUser))
        setUser(updatedUser)
        updateFav();
        toast.error('❌ Item removed from wishlist', {
          position: 'top-right',
          autoClose: 2000
        })
      })
      .catch(err => console.error('Error removing from wishlist:', err))
  }

  return (
    <div className='fav'>
      <h2 style={{textAlign: "center"}} >My Wishlist ❤️</h2>
      <div className='fav-container'>
        {user?.fav?.length > 0 ? (
          user.fav.map((p, index) => (
            <div className='fav-list' key={index}>
              <div className='fav-list-img-txt'>
                <img src={p.image} alt={p.name} className='fav-img' />
                <h4>{p.name}</h4>
                <p>₹ {p.price}</p>
              </div>
              <div className='fav-list-btn'>
                <button className='cart' onClick={() => addToCart(p)}>
                  Add to Cart
                </button>
                <button
                  className='cancel'
                  onClick={() => removeFromWishlist(p)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', fontSize: '18px' }}>
            No items in wishlist
          </p>
        )}
      </div>

      <ToastContainer />
    </div>
  )
}

export default Wishlists
