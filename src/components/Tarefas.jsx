function Tarefas(props) {
    console.log(props);

   /*  return <h1>{props.tarefas.map((tarefa) => (
        <li className="bg-slate-400 text-white p-2 rounded-md">{tarefa.title}</li>
    ))}</h1> */
    return (
        <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
            {props.tarefas.map((tarefa) => (
                <li key={tarefa.id} className="flex gap-2">   
                    <button 
                        onClick={() => props.onTarefaClick(tarefa.id)} 
                        className={`text-left w-full bg-slate-400 text-white p-2 rounded-md ${tarefa.isCompleted && "line-through"}`}
                    >
                        {tarefa.title}
                       
                    </button> 
                    <button className="text-xs  bg-slate-400 text-white p-2 rounded-md">
                        Ver detalhes
                    </button>
                </li>
            ))}
        </ul>
    )
}

export default Tarefas;