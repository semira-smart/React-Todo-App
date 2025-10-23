import { useState } from "react";
import "./App.css";

// we use the arrow fuction
//creat todo app by react

const App = () => {
  const [todo, setTodo] = useState([
    { id: 1, text: "learn about UseState", completed: false },
  ]);
  const [inputvalue, setInputvalue] = useState("");
  const [nextId, setNextId] = useState(1);

  //for adding tasks
  const addTodo = () => {
    const newTodo = {
      id: nextId,
      text: inputvalue,
      completed: false,
    };
    setTodo([...todo, newTodo]);
    setInputvalue("");
    setNextId(nextId + 1);
  };
  //for delete tasks
  const deleteTodo = (id) => {
    setTodo(todo.filter((todo) => todo.id !== id));
  };
  // checked for completed task

  const toggleCompleted = (id) => {
    setTodo(
      todo.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📝 React Todo-App</h1>
          <p>Add and Remove the Task</p>
        </header>
        {/*input section */}
        <div className="input-section">
          <input
            value={inputvalue}
            onChange={(e) => setInputvalue(e.target.value)}
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
          />
          <button
            onClick={() => {
              addTodo("");
            }}
            className="add-btn"
          >
            Add Todo
          </button>
        </div>
        {/*Status info  display*/}
        <div className="state-info">
          <p>📊 Current State:</p>
          <div className="state-detail">
            <span>Total todos:</span>
            <span>Completed:</span>
            <span>Remaining:</span>
          </div>
        </div>
        {/* todos list */}
        <div className="todos-section">
          <h3>Your Todos:</h3>
          <ul className="todo-list">
            {todo.map((item) => {
              return (
                <li
                  className={`todo-item ${item.completed ? "completed" : ""} `}
                >
                  <div className="todo-content">
                    <div>
                      <input
                        checked={item.completed}
                        onChange={() => toggleCompleted(item.id)}
                        type="checkbox"
                        className="todo-checkbox"
                      />
                    </div>
                    <span className="todo-text">{item.text}</span>
                  </div>
                  <button
                    onClick={() => deleteTodo(item.id)}
                    className="delete-btn"
                    title="Delete todo"
                  >
                    🗑
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default App;
