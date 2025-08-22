import Navbar from "../components/navbar"
import { Usecart } from "../context/usercontext"

function Cartdata()
{
    let{cartitems,Additems,Removeitems}=Usecart()
    console.log(cartitems)
  return(
    <div>
        <Navbar/>
        <div id="cartmdata">
           {
            cartitems.map((item)=>
            {
                return(
                    <div id="cartdata">
                        <img src={item.image} id="cartimg"/>
                        <h1>{item.company}</h1>
                        <button className="btn btn-danger"onClick={()=>{Removeitems(item.company)}}>Remove</button>
                    </div>
                )
            })
            }      
    
        </div>
    </div>
  )
}
export default Cartdata