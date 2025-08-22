import { useParams } from "react-router-dom"
import { womanData } from "../data/woman"
import Navbar from "../components/navbar"
import { Usecart } from "../context/usercontext"

function Womansinglepage()
{
    const {Additems}=Usecart()
    const {id}=useParams()
    const prodect=womanData.find((item)=>item.id===id)
    console.log(prodect)
    return(
        <div id="n1">
          <Navbar/>
          <img src={prodect.image}id="n2"/>
          <h1>{prodect.company}</h1>
           <h1>{prodect.price}</h1>
           <button  className="btn btn-danger" onClick={()=>Additems(prodect)}>add to cart</button>
        </div>
    )
}
export default Womansinglepage