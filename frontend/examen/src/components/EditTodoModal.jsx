import { useState } from "react";
import { funcions } from "../services/todosApi";

function EditTodoModal({ modal, data, datos, setDataTodo, setModal } = props) {
  const [titulo, setTitulo] = useState("");
  const [prioridad, setPrioridad] = useState("");

  function canviarTitulo(event) {
    setTitulo(event.target.value);
    console.log(event.target.value);
  }

  function canviarPrioridad(event) {
    console.log(event.target.value);
    setPrioridad(event.target.value);
  }

  function cerrarModal() {
    setModal(false);
  }

  function actualizarDatos() {
    funcions.updateTodo(data.id, titulo, prioridad, datos, setDataTodo, data);
    setModal(false);
  }

  if (modal) {
    return (
      <div
        className="fixed inset-0 items-center justify-center p-4"
        data-role="modal">
        <div
          className="absolute inset-0 bg-slate-900/40"
          data-role="modal-backdrop"></div>

        <div className="relative w-full max-w-lg rounded-xl bg-white border shadow-lg">
          <div className="flex items-start justify-between p-4 border-b">
            <div>
              <h3 className="font-semibold">Editar tarea</h3>
              <p className="text-sm text-slate-500">
                Modifica título y prioridad.
              </p>
            </div>
            <button
              className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-50"
              data-role="modal-close"
              onClick={cerrarModal}>
              ✕
            </button>
          </div>

          <form className="p-4 space-y-3" data-role="edit-form">
            <div>
              <input
                id="edit-title"
                name="title"
                type="text"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                value={data.title}
                onChange={() => {
                  canviarTitulo(event);
                }}
              />
              <p
                className="mt-1 hidden text-xs text-red-600"
                data-role="edit-title-error">
                El título es obligatorio.
              </p>
            </div>

            <div>
              <select
                id="edit-priority"
                name="priority"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                value={data.priority}
                onChange={() => {
                  canviarPrioridad(event);
                }}>
                <option value="low">Low</option>
                <option value="medium" defaultValue={true}>
                  Medium
                </option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:bg-slate-50"
                data-role="modal-cancel"
                onClick={cerrarModal}>
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 active:bg-slate-950 disabled:opacity-60"
                data-role="modal-save"
                onClick={actualizarDatos}>
                Guardar cambios
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
  return (
    <div
      className="fixed inset-0 hidden items-center justify-center p-4"
      data-role="modal">
      <div
        className="absolute inset-0 bg-slate-900/40"
        data-role="modal-backdrop"></div>

      <div className="relative w-full max-w-lg rounded-xl bg-white border shadow-lg">
        <div className="flex items-start justify-between p-4 border-b">
          <div>
            <h3 className="font-semibold">Editar tarea</h3>
            <p className="text-sm text-slate-500">
              Modifica título y prioridad.
            </p>
          </div>
          <button
            className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-50"
            data-role="modal-close">
            ✕
          </button>
        </div>

        <form className="p-4 space-y-3" data-role="edit-form">
          <input type="hidden" name="id" value="1" data-role="edit-id" />

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Título
            </label>
            <input
              id="edit-title"
              name="title"
              type="text"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
            />
            <p
              className="mt-1 hidden text-xs text-red-600"
              data-role="edit-title-error">
              El título es obligatorio.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Prioridad
            </label>
            <select
              id="edit-priority"
              name="priority"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200">
              <option value="low">Low</option>
              <option value="medium" defaultValue={true}>
                Medium
              </option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:bg-slate-50"
              data-role="modal-cancel">
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 active:bg-slate-950 disabled:opacity-60"
              data-role="modal-save">
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTodoModal;
