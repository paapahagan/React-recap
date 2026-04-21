import React, { useReducer, useState } from "react";

// switch and case statement in react
// using useReducer hook to manage state in react

const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false },
      ];
    case "TOGGLE":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo,
      );
    case "DELETE":
      return state.filter((todo) => todo.id !== action.payload);
    case "CLEAR":
      return [];
    default:
      return state;
  }
};

function Task() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState("");

  //add task
  const addTask = () => {
    if (input.trim()) {
      dispatch({ type: "ADD", payload: input });
      setInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="container w-full mx-auto p-4">
      {/* cards to display count */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-grey-300  p-4 rounded shadow">
          <h2 className="text-lg font-bold">Total Tasks</h2>
          <p className="text-2xl">{todos.length}</p>
        </div>
        <div className="border border-gray-300   p-4 rounded shadow">
          <h2 className="text-lg font-bold">Completed Tasks</h2>
          <p className="text-2xl">
            {todos.filter((todo) => todo.completed).length}
          </p>
        </div>
      </div>
      {/* todo form */}
      <div className="flex mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new task..."
          className="py-2 px-4 border border-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
        />
        <button
          onClick={addTask}
          className="ml-2 bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-600  cursor-pointer"
        >
          Add
        </button>
      </div>
      {/* todo list */}
      {todos.map((todo) => (
        <div
          key={todo.id}
          className={`flex items-center justify-between p-2 mb-2 border rounded ${todo.completed ? "bg-green-100" : "bg-white"}`}
        >
          <div>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: "TOGGLE", payload: todo.id })}
              onKeyDown={handleKeyPress}
              className="mr-2"
            />
            <span
              className={todo.completed ? "line-through text-gray-500" : ""}
            >
              {todo.text}
            </span>
          </div>
          <button
            onClick={() => dispatch({ type: "DELETE", payload: todo.id })}
            className="text-red-500 hover:text-red-700 cursor-pointer"
          >
            Delete
          </button>
        </div>
      ))}
      {todos.length > 0 && (
        <button
          onClick={() => dispatch({ type: "CLEAR" })}
          className="mt-4 bg-red-400 text-white px-4 py-2 rounded hover:bg-red-600 cursor-pointer"
        >
          Clear All
        </button>
      )}
    </div>
  );
}

export default Task;
