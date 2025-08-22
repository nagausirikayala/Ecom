import { Link } from "react-router-dom"
function Login()
{
   return(
        <div id="max">
         <div id="max1">
        <h1>user name</h1>
        <input type="text"></input>
         <h1>passward</h1>
        <input type="text"></input>
         <Link to="/">
         <button>login</button>
         </Link>
         </div>
        </div>
   )
}
export default Login