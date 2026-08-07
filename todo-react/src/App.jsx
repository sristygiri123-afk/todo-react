import "./App.css";
import {useState} from "react";


function App(){
  const[task, setTask]= useState("");
  const[tasks,setTasks]= useState([]);
  function addTask(){
    if(task=="") return;
    setTasks([...tasks, task]);
    setTask("");
  }
  return(
    <div>
    <h1>To-Do-List</h1>
    <h3>Add Your Task</h3>

  <input type="text" 
          value={task}
          onChange={(e)=> setTask(e.target.value)}
            placeholder="enter your task"
            />


    <button onClick={addTask}>
          Add</button>

    <ul>{
      tasks.map((item, index)=>(
        <li key={index}>
          {item}
        </li>
      ))
        }
        
      </ul>    
    </div>
  );
}
export default App;