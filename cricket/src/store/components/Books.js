import { booksData } from "../data/books"
import { Link } from "react-router-dom"
function Books()
{
    let newdata=booksData.slice(0,5)
    return(
     <div>
        <h1>Books</h1>
        <div id="container">
            {
                newdata.map((item)=>
                {
                    return(
                    <div id="imgbox">
                     <Link to={`/books/${item.id}`}>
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
export default Books