import{ watchData } from "../data/watch"
import { Link } from "react-router-dom"
function Watch()
{
    let newdata=watchData.slice(0,5)
    return(
     <div>
        <h1>Watch</h1>
        <div id="container">
            {
                newdata.map((item)=>
                {
                    return(
                    <div id="imgbox">
                     <Link to={`/watch/${item.id}`}>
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
export default Watch