import React from "react";
import TodoItem from "./TodoItem";

function PendingTodoList({ data, setDataTodo } = props) {
  const newData = data.filter((dato) => dato.completed === false);

  if (newData.length === 0) {
    return (
      <div data-component="PendingTodoList">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-semibold text-lg">Tareas pendientes</h2>
            <p className="text-sm text-slate-500">Tareas por completar</p>
            <div
              className="hidden rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500"
              data-role="pending-empty">
              No hay tareas pendientes 🎉
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div data-component="PendingTodoList">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="font-semibold text-lg">Tareas pendientes</h2>
          <p className="text-sm text-slate-500">Tareas por completar</p>
        </div>
        <span className="text-xs rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-amber-700">
          {newData.length} Pendientes
        </span>
      </div>
      {newData.map((dato, p) => {
        console.log("dato: ", dato);
        return (
          <ul className="space-y-2" data-role="pending-list" key={p}>
            <TodoItem
              data={dato}
              proviene="Pending"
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

export default PendingTodoList;
