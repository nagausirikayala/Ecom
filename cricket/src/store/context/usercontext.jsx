import { createContext,useContext, useState } from "react"
const cartcontext=createContext()
export function Cartprovider({children})
{
     const [cartitems,setcartitems]=useState([])
     function Additems(item)
     {
       setcartitems([...cartitems,item])
     }
     function Removeitems(removeitem)
     {
      let newdata=cartitems.filter((item)=>item.company!=removeitem)
      setcartitems(newdata)
     }
    return(
      <cartcontext.Provider value={{cartitems,Additems,Removeitems}}>
             {children}
      </cartcontext.Provider>
    )
}
export const Usecart=()=>{
    return useContext(cartcontext)
}