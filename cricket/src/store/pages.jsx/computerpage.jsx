import { Link } from "react-router-dom"
import Navbar from "../components/navbar"
import { useState } from "react"
import { computerData } from "../data/computers"
function Comuterpage()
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
    let maindata=selected.length==0?computerData:computerData.filter((item)=>selected.includes(item.company))
    return(
       <div>
        <Navbar/>
        <div id="mcontainer">
            <div id="choice">
                   {
                    computerData.map((item)=>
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
                   <Link to={`/computers/${item.id}`}>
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
export default Comuterpage