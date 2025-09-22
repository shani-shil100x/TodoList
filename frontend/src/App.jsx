import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { MdEditNote } from "react-icons/md";
import { MdDeleteSweep } from "react-icons/md";
import { IoIosClose } from "react-icons/io";
import { MdOutlineDone } from "react-icons/md";

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editTodo, setEditTodo] = useState(null);
  const [editedText, setEditedText] = useState("");

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    try {
      const response = await axios.post("/api/todos", { text: newTodo });
      setTodos([...todos, response.data]);
      setNewTodo("");
      toast.success("Task added");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add task");
    }
  };

  const fetchTodos = async () => {
    try {
      const response = await axios.get("/api/todos");
      setTodos(response.data);
    } catch (error) {
      toast.error("unable to fetch todos");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const startEditing = (todo) => {
    setEditTodo(todo._id);
    setEditedText(todo.text);
  };

  const saveEdit = async (id) => {
    try {
      const response = await axios.patch(`/api/todos/${id}`, {
        text: editedText,
      });
      setTodos(todos.map((todo) => (todo._id === id ? response.data : todo)));
      setEditTodo(null);
      toast.success("Todo Update Successfully");
    } catch (error) {
      console.error("unable to update todo", error.message);
      toast.error("Unable to save edit task");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/api/todos/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
      toast.success("Todo deleted successfully");
    } catch (error) {
      toast.error("Unable to delete Todo");
    }
  };

  const toggleTodo = async (id) => {
    try {
      const todo = todos.find((t) => t._id === id);
      const response = await axios.patch(`/api/todos/${id}`, {
        isCompleted: !todo.isCompleted,
      });
      setTodos(todos.map((t) => (t._id === id ? response.data : t)));
    } catch (error) {
      toast.error("Unable to toggle todo");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-200 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 sm:p-8">
        <h1 className="font-bold text-gray-800 mb-6 text-3xl sm:text-4xl text-center">
          Task Manager
        </h1>

        {/* Add Task Form */}
        <form
          onSubmit={addTodo}
          className="flex flex-col sm:flex-row items-center gap-2 shadow-sm border border-gray-200 bg-[#edf2ef] p-2 rounded-lg mb-4"
        >
          <input
            onChange={(e) => setNewTodo(e.target.value)}
            value={newTodo}
            type="text"
            placeholder="What needs to be done!"
            className="outline-none border-none px-3 py-2 text-gray-700 placeholder-gray-500 rounded-xl flex-1 w-full sm:w-auto"
            required
          />
          <button
            type="submit"
            className="cursor-pointer text-purple-800 border hover:bg-[#e2d2ed] border-purple-800 bg-[#e6daee] focus:ring-4 focus:outline-none focus:ring-purple-300 rounded-lg font-medium px-3 py-2 text-center text-xs w-full sm:w-auto"
          >
            Add Task
          </button>
        </form>

        {/* Todo List */}
        <div className="mt-4">
          {todos.length === 0 ? (
            <div className="text-gray-500 text-center py-4">No tasks yet!</div>
          ) : (
            <div className="flex flex-col gap-3">
              {todos.map((todo) => (
                <div key={todo._id}>
                  {editTodo === todo._id ? (
                    <div className="flex flex-col sm:flex-row items-center gap-2">
                      <input
                        className="flex-1 w-full px-3 py-1.5 border border-gray-200 outline-none rounded-lg focus:ring-1 ring-purple-700 text-gray-700"
                        type="text"
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                      />
                      <div className="flex gap-2 mt-2 sm:mt-0">
                        <button
                          onClick={() => saveEdit(todo._id)}
                          className="transition-all p-2 sm:p-2.5 bg-green-600 hover:bg-green-700 cursor-pointer rounded-lg font-bold text-white text-lg sm:text-xl"
                        >
                          <MdOutlineDone />
                        </button>
                        <button
                          onClick={() => setEditTodo(null)}
                          className="transition-all p-2 sm:p-2.5 bg-red-600 hover:bg-red-700 cursor-pointer rounded-lg font-bold text-white text-lg sm:text-xl"
                        >
                          <IoIosClose />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div className="flex gap-3 items-center w-full sm:w-auto">
                        <button
                          onClick={() => toggleTodo(todo._id)}
                          className={`flex-shrink-0 cursor-pointer bg-gray-100 border-[1px] border-gray-500 font-bold h-6 w-6 rounded-full flex items-center justify-center ${
                            todo.isCompleted
                              ? "border-green-600 bg-green-100 text-green-600"
                              : "border-gray-300 hover:border-purple-500 hover:bg-gray-200"
                          }`}
                        >
                          {todo.isCompleted && <MdOutlineDone />}
                        </button>
                        <span
                          className={`font-medium text-gray-600 decoration-red-500 break-words truncate max-w-full ${
                            todo.isCompleted ? "line-through" : ""
                          }`}
                        >
                          {todo.text}
                        </span>
                      </div>
                      <div className="flex gap-2 mt-2 sm:mt-0 self-end sm:self-auto">
                        <button
                          className="p-1.5 sm:p-2 text-[24px] sm:text-[30px] text-purple-500 hover:text-purple-700 cursor-pointer"
                          onClick={() => startEditing(todo)}
                        >
                          <MdEditNote />
                        </button>
                        <button
                          onClick={() => deleteTodo(todo._id)}
                          className="p-1.5 sm:p-2 text-[24px] sm:text-[30px] text-red-500 hover:text-red-700 cursor-pointer"
                        >
                          <MdDeleteSweep />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
