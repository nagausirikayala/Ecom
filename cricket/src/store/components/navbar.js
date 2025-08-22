import { Link } from "react-router-dom"
import { Usecart } from "../context/usercontext"
function Navbar()
{
    let {cartitems}=Usecart()
    return(
      <div id="containor1">
      <div id="nav">
        <div id="name">
           <Link to="/">
            <h1>Mplstore</h1>
           </Link>
        </div>
        <div id="search">
            <input type="text"></input>
            <button>🔎</button>
        </div>
        <div>
         <Link to="/login">
          <h1>Login</h1>
         </Link>
        </div>
        <div id="cart">
           <Link to="/cart">
            <h1>cart{cartitems.length}</h1>
           </Link>
        </div>
      </div>
      <div id="subnav">
          <Link to="/mobiles">Mobiles</Link>
          <Link to="/computers">Computers</Link>
          <Link to="/watch">Watchs</Link>
          <Link to="/men">Mens</Link>
          <Link to="/woman">Womans</Link>
          <Link to="/ac">Ac</Link>
          <Link to="/books">Books</Link>
          <Link to="/fridge">Fridges</Link>
        </div>
      </div>
    )
}
export default Navbar