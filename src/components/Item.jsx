import { RiDeleteBin6Fill } from "react-icons/ri";
const Item=({item,onclick})=>{
    return <div className="container text-center pt">
      <input type="checkbox" style={{width:"26px"}}/>
      
        <div className="col col-lg-2 co" style={{width:"100%",height:"auto",textAlign:"left"}}>
         <p>{item.task}</p>
        </div>
        <div className="col-md-auto co2">
         <p>{item.date}</p>
        </div>
        <div className="col col-lg-2 co3">
          <button onClick={()=>onclick(item.task)} type="button" className="btn btn-danger pop">Delete<RiDeleteBin6Fill /></button>
        </div>
      </div>
    
}
export default Item;