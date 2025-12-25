import Herader from "./components/header";
import Bidhan from "./components/input";
import Stask from "./components/stask";
import "./App.css"
import Messege from "./components/Error";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {setTodos,getTodos,deleteTodos} from "./services/todoservices"; 
function App() {
  const inputdate = useSelector((store) => store.input);
  const datedate = useSelector((store) => store.date);
  const [Itemlist, settodoitems] = useState([]);
  useEffect(() => { 
    const fetchTodos = async () => {
      const todos = await getTodos();
      settodoitems(todos);
    };
    fetchTodos();
  }, []);
  const addtask = async(task, date, time) => {
    const newtodo= await setTodos({ task: task, date: date, time: time });
     console.log("This is in the addtask function",newtodo);
    let newlist = [...Itemlist,newtodo];
    settodoitems(newlist); 
  }
  let Deletetask = (id) => {
    let newlist = Itemlist.filter(val => {
      return val._id !== id;
    })
    deleteTodos(id);
    settodoitems(newlist);
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-4 sm:py-8 px-3 sm:px-4">
      <div className="max-w-5xl mx-auto">
        <div className="container bg-white dark:bg-slate-800 rounded-2xl shadow-2xl dark:shadow-slate-900/50 p-4 sm:p-6 md:p-8 border border-gray-200 dark:border-slate-700/50">
          <div className="text-center mb-6 sm:mb-8">
            <Herader></Herader>
          </div>
          <Bidhan addtask={addtask}></Bidhan>
          {Itemlist.length === 0 && <Messege></Messege>}
          {(inputdate === false || datedate == false) && (Itemlist.length !== 0) && <Messege></Messege>}
          <div className="mt-6 sm:mt-8">
            {Itemlist.length > 0 && (
              <div className="mb-4 sm:mb-6 px-2 sm:px-0">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-slate-100 mb-3 sm:mb-4">
                  Your Tasks ({Itemlist.length})
                </h2>
              </div>
            )}
            <Stask onclick={Deletetask} Itemlist={Itemlist} setTodos={settodoitems}></Stask>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;