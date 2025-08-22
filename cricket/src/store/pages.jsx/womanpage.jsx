import { Link } from "react-router-dom"
import Navbar from "../components/navbar"
import { useState } from "react"
import { womanData } from "../data/woman"
function Womanpage()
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
    let maindata=selected.length==0?womanData:womanData.filter((item)=>selected.includes(item.brand))
    return(
       <div>
        <Navbar/>
        <div id="mcontainer">
            <div id="choice">
                   {
                    womanData.map((item)=>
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
                   <Link to={`/woman/${item.id}`}>
                      <img src={item.image}id="n2"/>
                   </Link>
                )
            })
        }
            </div>
        </div>
       </div>
    )
}
export default Womanpage