import {useState,useEffect,createContext, useCallback }from 'react'
import axios from 'axios';
export const updateContext=createContext();
function CartCounter({children}) {
    const [cart,SetCart]=useState(0);
    const user=JSON.parse(localStorage.getItem('user'))
    
     const updateCounter=useCallback(()=>{
        if(user){
            
        axios.get(`http://localhost:3001/users/${user.id}`)
        .then((res)=>{
            const resdata=(res.data)
            SetCart(resdata.cart?resdata.cart.length:0)
        })
        .catch((err)=>console.log(err))
    }},[user]);

    useEffect(()=>{
        updateCounter();
    },[updateCounter])
  return (
    <div>
        <updateContext.Provider value={{cart,SetCart,updateCounter}}>
            {children}
        </updateContext.Provider>
    </div>
  )
}

export default CartCounter