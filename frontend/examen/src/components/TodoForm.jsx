import React, { useState } from "react";

import { funcions } from "../services/todosApi";

function TodoForm({ data, setDataTodo } = props) {
  const [nombreTarea, setNombreTarea] = useState("");
  const [prioridad, setPrioridad] = useState("");

  let maxId = Math.max(...data.map((a) => a.id));
  maxId += 1;

  function cambioNombre(event) {
    setNombreTarea(event.target.value);
  }

  function cambioPrioridad(event) {
    setPrioridad(event.target.value);
  }

  function crearTodo() {
    funcions.createTodo(maxId, nombreTarea, prioridad, setDataTodo, data);
  }

  return (
    <section className="bg-white border rounded-xl p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4 flex-col sm:flex-row">
        <div className="w-full">
          <h2 className="font-semibold">Crear tarea</h2>
          <p className="text-sm text-slate-500">
            Añade una nueva tarea con prioridad.
          </p>
        </div>
      </div>

      <form
        className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-3"
        data-role="todo-form">
        <div className="md:col-span-7">
          <label className="block text-sm font-medium text-slate-700">
            Título
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Ej: Preparar examen de React"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
            onChange={() => {
              cambioNombre(event);
            }}
          />
          <p
            className="mt-1 hidden text-xs text-red-600"
            data-role="title-error">
            El título es obligatorio.
          </p>
        </div>

        <div className="md:col-span-3">
          <label className="block text-sm font-medium text-slate-700">
            Prioridad
          </label>
          <select
            id="priority"
            name="priority"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
            onChange={() => {
              cambioPrioridad(event);
            }}>
            <option value="low">Low</option>
            <option value="medium" defaultValue={true}>
              Medium
            </option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="md:col-span-2 flex items-end">
          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 active:bg-slate-950 disabled:opacity-60"
            data-role="create-btn"
            onClick={crearTodo}>
            Añadir
          </button>
        </div>
      </form>
    </section>
  );
}

export default TodoForm;
