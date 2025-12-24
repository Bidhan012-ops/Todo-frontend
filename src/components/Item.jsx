import { RiDeleteBin6Fill } from "react-icons/ri";
import { MdEdit } from "react-icons/md";
import { MdCheckCircle } from "react-icons/md";
const Item = ({ item, onclick }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-4">
      <div className="bg-white dark:bg-slate-800/90 rounded-lg shadow-md dark:shadow-slate-900/50 hover:shadow-lg dark:hover:shadow-slate-900/70 transition-shadow duration-200 p-3 sm:p-4 border-l-4 border-blue-500 dark:border-blue-400">
        <div className="flex flex-col gap-2 sm:gap-4">
          {/* First line: Task name, date, and time */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
            <p className="text-gray-800 dark:text-slate-100 font-medium text-base sm:text-lg break-words flex-1 min-w-0">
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
            <button 
              type="button" 
              className="flex-1 sm:flex-none px-2 py-1.5 sm:px-4 sm:py-2 bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 active:bg-blue-700 dark:active:bg-blue-700 text-white font-semibold rounded-lg shadow hover:shadow-md dark:shadow-blue-900/30 dark:hover:shadow-blue-900/50 transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-base cursor-pointer"
            >
              <MdEdit className="text-sm sm:text-lg" />
              <span>Edit</span>
            </button>
            <button 
              type="button" 
              className="flex-1 sm:flex-none px-2 py-1.5 sm:px-4 sm:py-2 bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-500 active:bg-green-700 dark:active:bg-green-700 text-white font-semibold rounded-lg shadow hover:shadow-md dark:shadow-green-900/30 dark:hover:shadow-green-900/50 transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-base cursor-pointer"
            >
              <MdCheckCircle className="text-sm sm:text-lg" />
              <span>Complete</span>
            </button>
            <button 
              onClick={() => onclick(item.task)} 
              type="button" 
              className="flex-1 sm:flex-none px-2 py-1.5 sm:px-4 sm:py-2 bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500 active:bg-red-700 dark:active:bg-red-700 text-white font-semibold rounded-lg shadow hover:shadow-md dark:shadow-red-900/30 dark:hover:shadow-red-900/50 transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-base cursor-pointer"
            >
              <RiDeleteBin6Fill className="text-sm sm:text-lg" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Item;