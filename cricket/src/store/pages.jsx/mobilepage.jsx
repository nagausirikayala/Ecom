import { Link } from "react-router-dom"
import Navbar from "../components/navbar"
import { mobileData } from "../data/mobiles"
import { useState } from "react"
function Mobilepage()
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
    let maindata=selected.length==0?mobileData:mobileData.filter((item)=>selected.includes(item.company))
    return(
       <div>
        <Navbar/>
        <div id="mcontainer">
            <div id="choice">
                   {
                    mobileData.map((item)=>
                    {
                        return(
                            <div>
                                <label>
                                    <input type="checkbox"onChange={()=>{Update(item.company)}}></input>{item.company}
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
                   <Link to={`/mobiles/${item.id}`}>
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
export default Mobilepage