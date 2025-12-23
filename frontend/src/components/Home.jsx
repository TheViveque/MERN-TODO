import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Home = () => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newTodo, setNewTodo] = useState("");

  // Calling  all apis of delete update create
  // fetching updated data thats why we are using useeffect
  useEffect(() => {
    const fetchtodos = async () => {
      try {
        setLoading(true);
        // response comming from backend to be accepted and handled by frntend
        const response = await axios.get("http://localhost:4001/todo/fetch", {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json", //want to fetch json data on my frontend
          },
        });
        console.log(response.data.todos);
        setTodos(response.data.todos);
        setError(null);
      } catch (error) {
        setError("Failed to fetch todos");
      } finally {
        setLoading(false);
      }
    };

    fetchtodos();
  }, []);

  //   Funtion call of add todo
  const todoCreate = async () => {
    if (!newTodo) return;

    try {
      const response = await axios.post(
        "http://localhost:4001/todo/create",
        {
          text: newTodo,
          completed: false,
        },
        {
          withCredentials: true,
        }
      );
      setTodos([...todos, response.data.newTodo]); // append new resposnse.data in previous
      setNewTodo("");
    } catch (error) {
      setError("Failed to create todo");
    }
  };

  //   function to update todo (tick it)

  const todoStatus = async (id) => {
    const todo = todos.find((t) => t._id === id);

    try {
      const response = await axios.put(
        `http://localhost:4001/todo/update/${id}`,
        {
          ...todo,
          completed: !todo.completed,
        },
        {
          withCredentials: true,
        }
      );
      console.log(response.data.todo);
      setTodos(todos.map((t) => (t._id === id ? response.data.todo : t)));
    } catch (error) {
      error("Failed to find todo status");
    }
  };

  const todoDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:4001/todo/delete/${id}`, {
        withCredentials: true,
      });

      setTodos(todos.filter((t) => t._id !== id));
    } catch (error) {
      setError("Failed to Delete todo");
    }
  };

  const navigate = useNavigate();

//   logout
  const logout = async ()=>{
    try {
        await axios.get("http://localhost:4001/user/logout",{
            withCredentials: true,
        });
        toast.success("User Logged out successfully");
        // <Navigate to={"/login"}/>
        navigate("/login");
        localStorage.removeItem("jwt");
        

      
    } catch (error) {
        toast.error("Error logging out")
    }
  }


  const remainingTodos = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="my-10 bg-purple-200 max-w-lg lg:max-w-xl rounded-lg shadow-lg mx-8 sm:mx-auto p-6">
      <h1 className="text-2xl font-semibold text-center">Todo App </h1>
      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Add a new Todo"
          value={newTodo}
          onChange={(e) =>setNewTodo(e.target.value)}

        //   create on enter button
        onKeyPress={(e) => e.key === "Enter" && todoCreate()}
          className="flex-auto p-2 border rounded-l-md focus:outline-none"
        />
        <button onClick={todoCreate} className="bg-blue-600 border rounded-r-md text-white px-4 py-2 hover:bg-blue-900 duration-300">
          Add
        </button>
      </div>

      {loading?(<div className="text-center text-red-600 font-semibold"><span>Loading....</span></div>):error?(<div className="text-center text-red-600 font-semibold">{error}</div>):(
        
      <ul className="space-y-2">
        {todos.map((todo, index) => (
          <li
            key={todo._id || index}
            className="flex items-center justify-between p-3 bg-pink-100 rounded-md"
          >
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => todoStatus(todo._id)}
                className="mr-2"
              />
              <span
                className={`${
                  todo.completed
                    ? "line-through text-gray-800 font-semibold"
                    : ""
                }`}
              >
                {todo.text}
              </span>
            </div>
            <button
              onClick={() => todoDelete(todo._id)}
              className="text-red-500 hover:text-red-800 duration-300"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      )}

      <p className="mt-4 text-center text-sm text-gray-700">
        {remainingTodos} remaining todos
      </p>
      <button onClick={()=>logout()} className="mt-6 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-800 duration-500 mx-auto block">
        Logout
      </button>
    </div>
  );
};

export default Home;
