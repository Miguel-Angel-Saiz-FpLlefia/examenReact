import React from "react";

function Footer() {
  return (
    <footer className="mt-10 border-t bg-white">
      <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-slate-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p>
          API: <span className="font-mono">http://localhost:3001/todos</span>
        </p>
        <p className="text-xs">
          Prototipo UI con Tailwind — convertir a componentes React
        </p>
      </div>
    </footer>
  );
}

export default Footer;
