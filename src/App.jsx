import { useState } from 'react'
import './App.css'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [inputTarefa, setInputTarefa] = useState('')

  function adicionarTarefa() {
    if (inputTarefa.trim() === '') {
      return
    }

    const novaTarefa = {
      id: Date.now(),
      text: inputTarefa
    }

    setTarefas([...tarefas, novaTarefa])
    setInputTarefa('')
  }

  function removerTarefa(id) {
    const novaLista = tarefas.filter(function(tarefa) {
      return tarefa.id !== id
    })
    setTarefas(novaLista)
  }

  return (
    <div className="container">
      <h1>Lista de Tarefas</h1>

      <div className="form-tarefa">
        <input
          type="text"
          value={inputTarefa}
          onChange={function(e) { setInputTarefa(e.target.value) }}
          placeholder="Digite uma tarefa"
        />
        <button className="btn-adicionar" onClick={adicionarTarefa}>Adicionar</button>
      </div>

      <ul>
        {tarefas.map(function(tarefa) {
          return (
            <li key={tarefa.id}>
              {tarefa.text}
              <button className="btn-remover" onClick={function() { removerTarefa(tarefa.id) }}>Remover</button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default App
