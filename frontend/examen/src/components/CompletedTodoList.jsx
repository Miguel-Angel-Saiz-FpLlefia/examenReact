import React from "react";
import TodoItem from "./TodoItem";

function CompletedTodoList({ data, setDataTodo } = props) {
  const newData = data.filter((dato) => dato.completed === true);

  if (newData.length === 0) {
    <div data-component="CompletedTodoList">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="font-semibold text-lg">Tareas completadas</h2>
          <p className="text-sm text-slate-500">
            Histórico de tareas finalizadas
          </p>
        </div>
      </div>
      <div
        className="hidden rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500"
        data-role="completed-empty">
        No hay tareas completadas todavía
      </div>
    </div>;
  }

  return (
    <div data-component="CompletedTodoList">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="font-semibold text-lg">Tareas completadas</h2>
          <p className="text-sm text-slate-500">
            Histórico de tareas finalizadas
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-emerald-700">
            {newData.length} Completadas
          </span>
          <button
            className="hidden rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:bg-slate-50"
            data-role="clear-done">
            Borrar completadas
          </button>
        </div>
      </div>
      {newData.map((dato, p) => {
        console.log("dato: ", dato);
        return (
          <ul className="space-y-2" data-role="pending-list" key={p}>
            <TodoItem
              data={dato}
              proviene="Completed"
              setDataTodo={setDataTodo}
              datos={data}
            />
            ;
          </ul>
        );
      })}
    </div>
  );
}

export default CompletedTodoList;
