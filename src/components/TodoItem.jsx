import {useState} from "react";
import {FaCheck,FaTrash,FaEdit,FaSave,FaTimes} from "react-icons/fa";
import "../styles/TodoItem.css";

function TodoItem({todo,toggleComplete,deleteTask,editTask}){

const [isEditing,setIsEditing]=useState(false);
const [updatedText,setUpdatedText]=useState(todo.text);

const saveTask=()=>{
if(updatedText.trim()==="") return;
editTask(todo.id,updatedText.trim());
setIsEditing(false);
};

const cancelEdit=()=>{
setUpdatedText(todo.text);
setIsEditing(false);
};

return(

<div className={`todo-card ${todo.completed?"completed-card":""}`}>

<div className="todo-left">

{isEditing?(
<input
className="edit-input"
value={updatedText}
onChange={(e)=>setUpdatedText(e.target.value)}
onKeyDown={(e)=>{
if(e.key==="Enter"){
saveTask();
}
}}
/>
):(
<>
<h3 className={todo.completed?"completed":""}>
{todo.text}
</h3>

<p className="task-date">
Created on {todo.date}
</p>
</>
)}

</div>

<div className="todo-actions">

<button
className="done-btn"
title={todo.completed?"Mark Pending":"Mark Complete"}
onClick={()=>toggleComplete(todo.id)}
>
<FaCheck/>
<span>{todo.completed?"Undo":"Done"}</span>
</button>

{isEditing?(
<>
<button
className="save-btn"
title="Save"
onClick={saveTask}
>
<FaSave/>
<span>Save</span>
</button>

<button
className="cancel-btn"
title="Cancel"
onClick={cancelEdit}
>
<FaTimes/>
<span>Cancel</span>
</button>
</>
):(

<button
className="edit-btn"
title="Edit"
onClick={()=>setIsEditing(true)}
>
<FaEdit/>
<span>Edit</span>
</button>

)}

<button
className="delete-btn"
title="Delete"
onClick={()=>deleteTask(todo.id)}
>
<FaTrash/>
<span>Delete</span>
</button>

</div>

</div>

);

}

export default TodoItem;