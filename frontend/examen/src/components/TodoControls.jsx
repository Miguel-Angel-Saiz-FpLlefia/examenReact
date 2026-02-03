import React from "react";

function TodoControls() {
  return (
    <section className="bg-white border rounded-xl p-4 shadow-sm space-y-4">
      <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
        <div className="w-full">
          <h2 className="font-semibold">Controles</h2>
          <p className="text-sm text-slate-500">
            Filtra, busca y ordena tareas.
          </p>
        </div>

        <div className="flex gap-2 text-xs">
          <span
            className="rounded-full border bg-slate-50 px-3 py-1 text-slate-700"
            data-role="count-total">
            Total: 0
          </span>
          <span
            className="rounded-full border bg-slate-50 px-3 py-1 text-slate-700"
            data-role="count-pending">
            Pendientes: 0
          </span>
          <span
            className="rounded-full border bg-slate-50 px-3 py-1 text-slate-700"
            data-role="count-done">
            Completadas: 0
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5">
          <label className="block text-sm font-medium text-slate-700">
            Filtro
          </label>
          <div className="mt-1 inline-flex rounded-lg border border-slate-200 bg-white p-1">
            <button
              className="rounded-md px-3 py-1.5 text-sm font-medium bg-slate-900 text-white"
              data-filter="all">
              Todas
            </button>
            <button
              className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              data-filter="pending">
              Pendientes
            </button>
            <button
              className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              data-filter="done">
              Completadas
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Nota: aunque exista filtro, <strong>pendientes</strong> y
            <strong>completadas</strong> deben renderizarse en
            componentes/listas distintas.
          </p>
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-slate-700">
            Búsqueda
          </label>
          <input
            id="search"
            type="text"
            placeholder="Buscar por título..."
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
            data-role="search"
          />
        </div>

        <div className="md:col-span-3">
          <label className="block text-sm font-medium text-slate-700">
            Ordenación
          </label>
          <select
            id="sort"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
            data-role="sort">
            <option value="createdAt_desc" defaultValue={true}>
              Fecha (nuevas primero)
            </option>
            <option value="createdAt_asc">Fecha (antiguas primero)</option>
            <option value="priority_desc">Prioridad (alta primero)</option>
            <option value="priority_asc">Prioridad (baja primero)</option>
            <option value="title_asc">Título (A-Z)</option>
            <option value="title_desc">Título (Z-A)</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default TodoControls;
