import TodoItem from "./TodoItem";
import "../styles/TodoList.css";

function TodoList({
  todos,
  toggleComplete,
  deleteTask,
  editTask,
}) {
  return (
    <div className="todo-list">

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}

    </div>
  );
}

export default TodoList;