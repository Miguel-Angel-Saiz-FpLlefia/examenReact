import EditTodoModal from "./EditTodoModal";

import { funcions } from "../services/todosApi";
import { useState } from "react";

function TodoItem({ data, proviene, setDataTodo, datos } = props) {
  const [modal, setModal] = useState(false);

  function mostrarModal() {
    setModal(true);
  }

  console.log("Valor del modal: ", modal);

  if (modal) {
    return (
      <EditTodoModal
        modal={modal}
        data={data}
        datos={datos}
        setDataTodo={setDataTodo}
        setModal={setModal}
      />
    );
  }

  if (proviene === "Pending") {
    return (
      <li
        className="rounded-xl border border-slate-200 bg-slate-50 p-3"
        data-role="todo-item"
        data-id="2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-slate-300"
              data-role="toggle-completed"
            />

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className="text-sm font-semibold  text-slate-500"
                  data-role="todo-title">
                  {data.title}
                </p>

                <span
                  className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 border border-slate-200"
                  data-role="todo-priority"
                  data-priority="low">
                  {data.priority}
                </span>

                <span className="text-xs text-slate-500" data-role="todo-date">
                  {data.createdAt}
                </span>
              </div>

              <p className="text-xs text-slate-500" data-role="todo-id">
                id: {data.id}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm hover:bg-slate-50"
              data-role="edit"
              data-id="2"
              onClick={mostrarModal}>
              Editar
            </button>
            <button
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
              data-role="delete"
              data-id="2"
              onClick={() => {
                funcions.deleteTodo(data.id, setDataTodo, datos);
              }}>
              Eliminar
            </button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li
      className="rounded-xl border border-slate-200 bg-slate-50 p-3"
      data-role="todo-item"
      data-id="2">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            defaultChecked={true}
            className="mt-1 h-4 w-4 rounded border-slate-300"
            data-role="toggle-completed"
          />

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <p
                className="text-sm font-semibold line-through text-slate-500"
                data-role="todo-title">
                {data.title}
              </p>

              <span
                className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 border border-slate-200"
                data-role="todo-priority"
                data-priority="low">
                {data.priority}
              </span>

              <span className="text-xs text-slate-500" data-role="todo-date">
                {data.createdAt}
              </span>
            </div>

            <p className="text-xs text-slate-500" data-role="todo-id">
              id: {data.id}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm hover:bg-slate-50"
            data-role="edit"
            data-id="2"
            onClick={mostrarModal}>
            Editar
          </button>
          <button
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
            data-role="delete"
            data-id="2">
            Eliminar
          </button>
        </div>
      </div>
    </li>
  );
}

export default TodoItem;
