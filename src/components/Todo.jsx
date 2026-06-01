import { useState } from "react";
import "./styles.css";

export default function Todo() {
  
  const [task, setTask] = useState("");
  
  const [tasks, setTasks] = useState([]);
  
  const [search, setSearch] = useState("");
 
  const handleAddTask = () => {
    if (!task.trim()) 
        return; 

    const newTask = {
      id: Date.now(),
      title: task,
    };

    setTasks([...tasks, newTask]);
    setTask(""); 
  };
   
  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((item) => item.id !== id);
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div>
        <input className="addtask"
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <div>
        <input className="searchtask"
          type="text"
          placeholder="Search Task"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      
      {tasks.length === 0 && <p>No Tasks Available</p>}
  
      <div className="deletetask">
        {filteredTasks.map((item) => (
          <div key={item.id} className="task-item">
            <span>{item.title}</span>
            <button className="delete-button" onClick={() => handleDelete(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}