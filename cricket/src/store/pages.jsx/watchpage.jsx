import { Link } from "react-router-dom"
import Navbar from "../components/navbar"
import { useState } from "react"
import { watchData } from "../data/watch"
function Watchpage()
{
    const [selected,setselected]=useState([])
    function Update(val)
    {
        console.log(val)
        console.log(selected.includes(val))
        if(selected.includes(val))
        {
              const newdata=selected.filter((item)=>item!=val)
              setselected(newdata)
        }
        else
        {
            setselected([...selected,val])
        }

    }
    console.log(selected)
    let maindata=selected.length==0?watchData:watchData.filter((item)=>selected.includes(item.brand))
    return(
       <div>
        <Navbar/>
        <div id="mcontainer">
            <div id="choice">
                   {
                    watchData.map((item)=>
                    {
                        return(
                            <div>
                                <label>
                                    <input type="checkbox"onChange={()=>{Update(item.brand)}}></input>{item.brand}
                                </label>
                            </div>
                        )
                    })
                   } 
            </div>
            <div id="items">
                {
            maindata.map((item)=>
            {
                return(
                   <Link to={`/watch/${item.id}`}>
                      <img src={item.image}/>
                   </Link>
                )
            })
        }
            </div>
        </div>
       </div>
    )
}
export default Watchpage