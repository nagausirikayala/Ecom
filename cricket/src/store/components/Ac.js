import { acData} from "../data/ac"
import { Link } from "react-router-dom"
function Ac()
{
    let newdata=acData.slice(0,5)
    return(
     <div>
        <h1>Ac</h1>
        <div id="container">
            {
                newdata.map((item)=>
                {
                    return(
                    <div id="imgbox">
                     <Link to={`/ac/${item.id}`}>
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
export default Ac