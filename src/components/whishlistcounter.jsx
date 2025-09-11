import { useEffect,useCallback,createContext,useState } from "react"
import axios from "axios"
 export const UpdatefavContext=createContext()
function WhishlistCounter({children}) {
   const [user, setUser] = useState(() => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
});
    const [favorite,setFavorite]=useState(0)

      const updateFav=useCallback(()=>{
        if(!user)
            return
        axios.get(`http://localhost:3001/users/${user.id}`)
        .then((res)=>{
            const favdata=(res?.data)
            setFavorite(favdata.fav?favdata.fav.length:0)
        })
        .catch((err)=>console.log(err))
    },[ ]);
    useEffect(()=>{
        updateFav();
    },[updateFav])
  return (
    <div>
        <UpdatefavContext.Provider value={{favorite,updateFav}}>
            {children}
        </UpdatefavContext.Provider>
    </div>
  )
}

export default WhishlistCounter;