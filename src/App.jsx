import Tarefas from "./components/Tarefas";
import { useState } from "react";

/* componente */
function App() {
  
  /* State */
  const[tarefas, setTarefas] = useState([{
    id: 1,
    title: "Tarefa 1",
    description: "Descrição da tarefa 1",
    isCompleted: false
  }, 
  {
    id: 2,
    title: "Tarefa 2",
    description: "Descrição da tarefa 2",
    isCompleted: false
  },
  {
    id: 3,
    title: "Tarefa 3",
    description: "Descrição da tarefa 3",
    isCompleted: false
  }]);

  function onTarefaClick(tarefaId) {
    const novasTarefas = tarefas.map(tarefas => {

      if(tarefas.id === tarefaId){
        return {
          ...tarefas, isCompleted: !tarefas.isCompleted
        }
      }

      /* Não precisa atualizar tarefa */
      return tarefas

    });

    setTarefas(novasTarefas);

  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-\[500px\]">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de tarefas
        </h1>
        <Tarefas tarefas = {tarefas} onTarefaClick = {onTarefaClick}/>
      </div>
    </div>
  );
}

export default App; /* Exportando a função App para ser usada em outros arquivos, como em main.jsx. */
