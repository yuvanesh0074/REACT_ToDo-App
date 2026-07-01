import {FaPlus} from "react-icons/fa";
import "../styles/AddTodo.css";

function AddTodo({task,setTask,addTask}){
return(
<div className="addTodo">
<input
type="text"
placeholder="What needs to be done?"
value={task}
onChange={(e)=>setTask(e.target.value)}
onKeyDown={(e)=>{
if(e.key==="Enter"){
addTask();
}
}}
/>

<button onClick={addTask}>
<FaPlus/>
<span>Add Task</span>
</button>
</div>
);
}

export default AddTodo;