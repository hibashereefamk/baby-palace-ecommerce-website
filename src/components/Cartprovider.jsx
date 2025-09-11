import {useState,useEffect,useCallback,createContext} from 'react'
import axios  from 'axios'
export const CartContext=createContext()
function CartProvider({children}) {
    const [cartcounter,SetCartCounter]=useState(0)
    const user=JSON.parse(localStorage.getItem('user'))
    const updateCartCount=useCallback(()=>{
        if(user){
        axios.get(`http://localhost:3001/users/${user.id}`)
        .then((res)=>{
            const resdata=(res.data)
            SetCartCounter(resdata.cart?resdata.cart.length:0)
        })
        .catch((err)=>console.error(err))
    }},[user]);
    useEffect(()=>{
        updateCartCount()
    },[updateCartCount])
  return (
    <div>
        <CartContext.Provider value={{cartcounter,updateCartCount}}>
            {children}
        </CartContext.Provider>
    </div>
  )
}

export default CartProvider