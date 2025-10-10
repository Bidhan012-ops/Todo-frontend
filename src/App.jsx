import Herader from "./components/header";
import Bidhan from "./components/input";
import Stask from "./components/stask";
import "./App.css"
import Messege from "./components/Error";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
function App(){
  const inputdate=useSelector((store)=>store.input);
     const datedate=useSelector((store)=>store.date);
  const [Itemlist, settodoitems] = useState(() => {
  const saved = localStorage.getItem("to-do");
  return saved ? JSON.parse(saved) : [];
});
useEffect(() => {
  localStorage.setItem("to-do", JSON.stringify(Itemlist));
}, [Itemlist]);
  const addtask=(task,date)=>{
    let newlist=[...Itemlist,{task:task,date:date}];
    settodoitems(newlist);
  }
  let Deletetask=(item)=>{
   let newlist=Itemlist.filter(val=>{
    return val.task!==item;
   })
   settodoitems(newlist);
  }
  return <div className="main">
    <center><Herader></Herader></center>
    <Bidhan addtask={addtask}></Bidhan>
    {Itemlist.length===0 && <center><Messege></Messege></center>}
    {(inputdate===false || datedate==false) && (Itemlist.length!==0) && <center><Messege></Messege></center>}
   <Stask onclick={Deletetask} Itemlist={Itemlist}></Stask>
  </div>
}
export default App;