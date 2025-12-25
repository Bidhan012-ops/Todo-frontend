export const setTodos = async (todoData) => {
  try {
    const response = await fetch("http://localhost:3001/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(todoData)
    });
    const data = await response.json();
    const d = new Date(data.date);
    const formattedDate = d.toLocaleDateString("en-IN");
    data.date = formattedDate;
    console.log("Todo added successfully", data);
    return data;  
  } catch (error) {
    console.error("Error adding todo:", error);
    throw error;
  }
};
export const getTodos=async()=>{
    try {
        const response = await fetch("http://localhost:3001/todos");
        const data = await response.json();
        const updatedData = data.map(todo => {
            const d = new Date(todo.date);
            const formattedDate = d.toLocaleDateString("en-IN");
            return { ...todo, date: formattedDate };
        });
        return updatedData;
    } catch (error) {
        console.error("Error fetching todos:", error);
        throw error;
    }
}
export const deleteTodos = async (id) => {
  try {
    const response = await fetch(`http://localhost:3001/todos/${id}`, { 
        method: "DELETE"
    });
    if (response.ok) {
        console.log("Todo deleted successfully");       
    }
  } catch (error) {
    console.error("Error deleting todo:", error);
    throw error;
  }
};
export const updateTodos = async (id, updatedData) => {
    const payload = {
  task: updatedData.task,
  date: new Date(updatedData.date.split('/').reverse().join('-')),
  time: updatedData.time
};
  try {
    const response = await fetch(`http://localhost:3001/todos/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });
    const data = await response.json();
    console.log("Todo updated successfully", data);
    return data;
  } catch (error) {
    console.error("Error updating todo:", error);
    throw error;
  }
};
export const completeTodos = async (id) => {
  try {
    const response = await fetch(`http://localhost:3001/todos/${id}`, {    
        method: "PATCH"
    });
    if (response.ok) {
        console.log("Todo marked as complete successfully");       
    }
    } catch (error) {
    console.error("Error marking todo as complete:", error);
    throw error;
  }
};