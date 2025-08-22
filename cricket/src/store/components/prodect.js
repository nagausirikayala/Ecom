import Ac from "./Ac"
import Books from "./Books"
import Computer from "./computers"
import Fridge from "./fridge"
import Men from "./men"
import Mobile from "./mobile"
import Navbar from "./navbar"
import Watch from "./watch"
import Woman from "./woman"
function Prodect()
{
    return(
        <div id="page">
            <Navbar/>
            <Mobile/>
            <Computer/>
            <Watch/>
            <Men/>
            <Woman/>
            <Ac/>
            <Books/>
            <Fridge/>
        </div>
    )
}
export default Prodect
