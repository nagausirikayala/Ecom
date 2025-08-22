import { menData } from "../data/men"
import { Link } from "react-router-dom"
function Men()
{
    let newdata=menData.slice(0,5)
    return(
     <div>
        <h1>men</h1>
         <div id="container">
            {
                newdata.map((item)=>
                {
                    return(
                    <div id="imgbox">
                     <Link to={`/men/${item.id}`}>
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
export default Men