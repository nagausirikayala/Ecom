import { Link } from "react-router-dom"
import Navbar from "../components/navbar"
import { useState } from "react"
import { booksData } from "../data/books"
function Bookspage()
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
    let maindata=selected.length==0?booksData:booksData.filter((item)=>selected.includes(item.title))
    return(
       <div>
        <Navbar/>
        <div id="mcontainer">
            <div id="choice">
                   {
                    booksData.map((item)=>
                    {
                        return(
                            <div>
                                <label>
                                    <input type="checkbox"onChange={()=>{Update(item.title)}}></input>{item.title}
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
                   <Link to={`/books/${item.id}`}>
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
export default Bookspage