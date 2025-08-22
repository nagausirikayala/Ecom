import { fridgeData } from "../data/fridge"

function Fridge()
{
    let newdata=fridgeData.slice(0,5)
    return(
     <div>
        <h1>Fridges</h1>
        <div id="container">
            {
                newdata.map((item)=>
                {
                    return(
                    <div id="imgbox">
                         <img src={item.image}id="pro1"/>
                    </div>
                    )
                })
            }
            </div>
            </div>
    )
}
export default Fridge