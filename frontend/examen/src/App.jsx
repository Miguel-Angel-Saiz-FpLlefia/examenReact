import { useEffect, useState } from "react";
import "./App.css";
import { funcions } from "./services/todosApi";
import Footer from "./components/Footer";
import TodoForm from "./components/TodoForm";
import TodoControls from "./components/TodoControls";
import PendingTodoList from "./components/PendingTodoList";
import TodoItem from "./components/TodoItem";
import CompletedTodoList from "./components/CompletedTodoList";
import EditTodoModal from "./components/EditTodoModal";

function App() {
  const [dataTodo, setDataTodo] = useState([]);

  useEffect(() => {
    async function recogerDatos() {
      const data = await funcions.getTodos();
      setDataTodo(data);
    }
    recogerDatos();
  }, []);

  if (dataTodo === "") {
    return (
      <header className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-4 py-5 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Todo List</h1>
            <p className="text-sm text-slate-500">
              React + JSON Server (CRUD con persistencia)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
            data-role="loading">
            Cargando...
          </span>
        </div>
      </header>
    );
  }

  return (
    <>
      <TodoForm data={dataTodo} setDataTodo={setDataTodo} />
      <TodoControls />
      <PendingTodoList data={dataTodo} setDataTodo={setDataTodo} />
      <CompletedTodoList data={dataTodo} setDataTodo={setDataTodo} />
      <EditTodoModal />
      <Footer />
    </>
  );
}

export default App;
