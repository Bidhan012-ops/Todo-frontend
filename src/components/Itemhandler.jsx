import { RiDeleteBin6Fill } from "react-icons/ri";
import { MdEdit } from "react-icons/md";
import { MdCheckCircle } from "react-icons/md";
import { useState } from "react";
import { completeTodos } from "../services/todoservices";
const Itemhandler = ({ item, handleEdit, onclick }) => {
  const [Complete, setComplete] = useState(item.completed);
  const handleComplete = async () => {
    try {
      await completeTodos(item._id);
    } catch (error) {
      console.error("Error completing todo:", error);
    }
    setComplete(true);
  };
  return (
    <>
      <div
        className={`flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 ${
          Complete ? "line-through text-gray-400 dark:text-slate-400" : ""
        }`}
      >
        <p className="font-medium text-base sm:text-lg break-words flex-1 min-w-0">
          {item.task}
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2 py-1 sm:px-3 sm:py-1.5 bg-gray-100 dark:bg-slate-700/60 text-gray-700 dark:text-slate-300 rounded-full text-[10px] sm:text-xs md:text-sm font-medium whitespace-nowrap border border-gray-200 dark:border-slate-600/50">
            {item.date}
          </span>
          {item.time && (
            <span className="px-2 py-1 sm:px-3 sm:py-1.5 bg-gray-100 dark:bg-slate-700/60 text-gray-700 dark:text-slate-300 rounded-full text-[10px] sm:text-xs md:text-sm font-medium whitespace-nowrap border border-gray-200 dark:border-slate-600/50">
              {item.time}
            </span>
          )}
        </div>
      </div>

      {/* Second line: Buttons */}
      <div className="flex flex-row gap-2 sm:gap-3">
        {!Complete && (
          <button
            onClick={handleEdit}
            type="button"
            className="flex-1 sm:flex-none px-2 py-1.5 sm:px-4 sm:py-2 bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 active:bg-blue-700 dark:active:bg-blue-700 text-white font-semibold rounded-lg shadow hover:shadow-md dark:shadow-blue-900/30 dark:hover:shadow-blue-900/50 transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-base cursor-pointer"
          >
            <MdEdit className="text-sm sm:text-lg" />
            <span>Edit</span>
          </button>
        )}
        <button
          type="button"
          onClick={handleComplete}
          disabled={Complete}
          className="flex-1 sm:flex-none px-2 py-1.5 sm:px-4 sm:py-2 bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-500 active:bg-green-700 dark:active:bg-green-700 text-white font-semibold rounded-lg shadow hover:shadow-md dark:shadow-green-900/30 dark:hover:shadow-green-900/50 transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-base cursor-pointer"
        >
          <MdCheckCircle className="text-sm sm:text-lg" />
          <span>{Complete ? "Completed" : "Mark as Complete"}</span>
        </button>
        <button
          onClick={() => onclick(item._id)}
          type="button"
          className="flex-1 sm:flex-none px-2 py-1.5 sm:px-4 sm:py-2 bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500 active:bg-red-700 dark:active:bg-red-700 text-white font-semibold rounded-lg shadow hover:shadow-md dark:shadow-red-900/30 dark:hover:shadow-red-900/50 transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-base cursor-pointer"
        >
          <RiDeleteBin6Fill className="text-sm sm:text-lg" />
          <span>Delete</span>
        </button>
      </div>
    </>
  );
};
export default Itemhandler;
