import { useState, useEffect } from "react";
import "./styles/App.css";
import Header from "./components/Header";
import ThemeToggle from "./components/ThemeToggle";
import AddTodo from "./components/AddTodo";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import Stats from "./components/Stats";
import TodoList from "./components/TodoList";
import EmptyState from "./components/EmptyState";

function App() {
  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  // const [dark, setDark] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const [dark,setDark]=useState(()=>{
return JSON.parse(localStorage.getItem("theme"))||false;
});

useEffect(()=>{
localStorage.setItem("theme",JSON.stringify(dark));

if(dark){
document.body.classList.add("dark");
}else{
document.body.classList.remove("dark");
}
},[dark]);

  
  // useEffect(() => {
  //   if (dark) {
  //     document.body.classList.add("dark");
  //   } else {
  //     document.body.classList.remove("dark");
  //   }
  // }, [dark]);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      setDate(
        now.toLocaleDateString("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );

      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateDateTime();

    const timer = setInterval(updateDateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      date: new Date().toLocaleString(),
    };

    setTodos([newTask, ...todos]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const editTask = (id, text) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text }
          : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const clearAll=()=>{
    if(todos.length===0){
      alert("No tasks available.");
      return;
    }

const confirmDelete=window.confirm("Are you sure you want to delete all tasks?");

if(confirmDelete){
setTodos([]);
}
};

  const filteredTodos = todos
    .filter((todo) =>
      todo.text.toLowerCase().includes(search.toLowerCase())
    )
    .filter((todo) => {
      if (filter === "active") {
        return !todo.completed;
      }

      if (filter === "completed") {
        return todo.completed;
      }

      return true;
    });

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="app">

      <div className="container">

        <ThemeToggle
          dark={dark}
          setDark={setDark}
        />

        <Header
          date={date}
          time={time}
        />

        <AddTodo
          task={task}
          setTask={setTask}
          addTask={addTask}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />

        <Stats
          total={total}
          completed={completed}
          pending={pending}
        />

        {filteredTodos.length === 0 ? (
          <EmptyState />
        ) : (
          <TodoList
            todos={filteredTodos}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        )}

        <div className="action-buttons">

          <button
            className="clear-completed"
            onClick={clearCompleted}
          >
            Clear Completed
          </button>

          <button
            className="clear-all"
            onClick={clearAll}
          >
            Clear All
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;