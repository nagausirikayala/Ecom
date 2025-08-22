import { Route, Routes } from "react-router-dom"
import Prodect from "./store/components/prodect"
import "./style.css"
import Mobilepage from "./store/pages.jsx/mobilepage"
import Computerpage from "./store/pages.jsx/computerpage"
import Watchpage from "./store/pages.jsx/watchpage"
import Menpage from "./store/pages.jsx/menpage"
import Womanpage from "./store/pages.jsx/womanpage"
import Acpage from "./store/pages.jsx/acpage"
import Bookspage from "./store/pages.jsx/bookspage"
import Fridgepage from "./store/pages.jsx/fridgepage"
import Mobilesinglepage from "./store/singlepage/mobilesinglepage"
import Login from "./store/login/login"
import Computersinglepage from "./store/singlepage/computersinglepage"
import Watchsinglepage from "./store/singlepage/watchsinglepage"
import Mensinglepage from "./store/singlepage/mensinglepage"
import Womansinglepage from "./store/singlepage/womansinglepage"
import Acsinglepage from "./store/singlepage/acsinglepage"
import Bookssinglepage from "./store/singlepage/bookssinglepage"
import Fridgesinglepage from "./store/singlepage/fridgesinglepage"
import Cartdata from "./store/cart/cartdata"
function App()
{
    return(
      <div>
        <Routes>
          <Route path="/"element={<Prodect/>}/>
          <Route path="/mobiles"element={<Mobilepage/>}/>
          <Route path="/computers"element={<Computerpage/>}/>
          <Route path="/watch"element={<Watchpage/>}/>
          <Route path="/men"element={<Menpage/>}/>
          <Route path="/woman"element={<Womanpage/>}/>
          <Route path="/ac"element={<Acpage/>}/>
          <Route path="/books"element={<Bookspage/>}/>
          <Route path="/fridge"element={<Fridgepage/>}/>
          <Route path="/login"element={<Login/>}/>

          <Route path="/mobiles/:id"element={<Mobilesinglepage/>}/>
          <Route path="/computers/:id"element={<Computersinglepage/>}/>
          <Route path="/watch/:id"element={<Watchsinglepage/>}/>
          <Route path="/men/:id"element={<Mensinglepage/>}/>
          <Route path="/woman/:id"element={<Womansinglepage/>}/>
          <Route path="/ac/:id"element={<Acsinglepage/>}/>
          <Route path="/books/:id"element={<Bookssinglepage/>}/>
          <Route path="/fridge/:id"element={<Fridgesinglepage/>}/>
          <Route path="/cart"element={<Cartdata/>}/>
        </Routes>
      </div>
    )
}export default App