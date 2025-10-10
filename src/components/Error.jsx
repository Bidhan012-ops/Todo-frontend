import { useSelector } from "react-redux";

let Messege=()=>{
    const inputdate=useSelector((store)=>store.input);
     const datedate=useSelector((store)=>store.date);
     let mess;
     if(inputdate===false && datedate===false) mess="enter the input and date";
     else if(inputdate===false && datedate===true) mess="enter the to-do item"
     else if(datedate===false && inputdate===true) mess="enter the date"
     else mess="Enjoy your day";
     console.log(mess);
    return <h2 className="error">{mess}</h2>
}
export default Messege;