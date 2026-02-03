export const funcions = {
  async getTodos() {
    const data = await fetch("http://localhost:3001/todos").then((r) =>
      r.json(),
    );
    return data;
  },
  createTodo(id, titulo, prioridad, setDataTodo, data) {
    fetch("http://localhost:3001/todos", {
      method: "POST",
      headers: {
        "content-type": "aplication-json",
      },
      body: JSON.stringify({
        id: id,
        title: titulo,
        completed: false,
        priority: prioridad,
        createdAt: Date.UTC(2026),
      }),
    });

    setDataTodo([
      ...data,
      {
        id: id,
        title: titulo,
        completed: false,
        priority: prioridad,
        createdAt: Date.UTC(2026),
      },
    ]);
  },
  updateTodo(id, titulo, prioridad, datos, setDataTodo, data) {
    fetch(`http://localhost:3001/todos/${id}`, {
      method: "PUT",
      headers: {
        "content-type": "aplication-json",
      },
      body: JSON.stringify({
        id: id,
        title: titulo,
        completed: data.completed,
        priority: prioridad,
        createdAt: data.createdAt,
      }),
    });
    const lista = datos.map((dato) => {
      if (dato.id === id) {
        return { ...dato, title: titulo, priority: prioridad };
      }
    });
    setDataTodo(lista);
  },
  deleteTodo(id, setDataTodo, datos) {
    fetch(`http://localhost:3001/todos/${id}`, {
      method: "DELETE",
    });
    const newDatos = datos.filter((dato) => dato.id != id);
    setDataTodo(newDatos);
  },
};
