import { computerData } from "../data/computers"
import { Link } from "react-router-dom"
function Computer()
{
    let newdata=computerData.slice(0,5)
    return(
     <div>
        <h1>computers</h1>
        <div id="container">
            {
                newdata.map((item)=>
                {
                    return(
                    <div id="imgbox">
                      <Link to={`/computers/${item.id}`}>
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
export default Computer