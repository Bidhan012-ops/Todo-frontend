import { useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import {useDispatch} from "react-redux"
import { inputaction ,dateaction} from "./store/Index";
function Bidhan({addtask}){
  const dispatch=useDispatch();
  let [input,setinput]=useState("");
  const onhandlechange=(event)=>{
    setinput(event.target.value);
  }
  let [date,setdate]=useState("");
  const onhandledate=(event)=>{
    setdate(event.target.value);
  }
  const addbuttonhandler=()=>{
    const isTaskValid = input.trim() !== "";
    const isDateValid = date.trim() !== "";

    dispatch(inputaction.input(isTaskValid));
    dispatch(dateaction.date(isDateValid));

    if (isTaskValid && isDateValid) {
      addtask(input,date);
      setinput("");
      setdate("");
    }
  }
  return (
    <div className="container text-center">
      <div className="row justify-content-md-center">
        <div className="col col-lg-2 col1" style={{width:"16rem"}}><input value={input} onChange={onhandlechange}type="text" placeholder="Enter your todo with time here"/></div>
        <div className="col-md-auto col2"><input value={date} onChange={onhandledate} type="date" /></div>
        <div  onClick ={()=>addbuttonhandler()} className="col col-lg-2 col3"><button type="button" className="btn btn-success">ADD <IoIosAddCircleOutline /></button></div>
      </div>
    </div>
  );
}
export default Bidhan;
