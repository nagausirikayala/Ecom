import { womanData } from "../data/woman"
import { Link } from "react-router-dom"
function Woman()
{
    let newdata=womanData.slice(0,5)
    return(
     <div>
        <h1>Woman</h1>
        <div id="container">
            {
                newdata.map((item)=>
                {
                    return(
                    <div id="imgbox">
                     <Link to={`/woman/${item.id}`}>
                      <img src={item.image}id="pro1"/>
                     </Link>
                    </div>
                    )
                })
            }
            </div>
            </div>
    )
}
export default Woman