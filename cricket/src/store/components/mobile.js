import { Link } from "react-router-dom"
import { mobileData } from "../data/mobiles"

function Mobile()
{
    let newdata=mobileData.slice(0,5)
    return(
     <div>
        <h1>mobile</h1>
        <div id="container">
            {
                newdata.map((item)=>
                {
                    return(
                    <div id="imgbox">
                     <Link to={`/mobiles/${item.id}`}>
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
export default Mobile