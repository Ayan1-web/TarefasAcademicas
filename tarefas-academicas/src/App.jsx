import { useState } from 'react'

export default function App() {
  const [descricao, setDescricao] = useState('')
  const [disciplina, setDisciplina] = useState('')
  const [dataEntrega, setDataEntrega] = useState('')
  const [prioridade, setPrioridade] = useState('media')
  const [tarefas, setTarefas] = useState([])
  const [filtro, setFiltro] = useState('todas')
  const [erro, setErro] = useState('')

  const adicionarTarefa = (e) => {
    e.preventDefault()
    setErro('')

    if (!descricao.trim()) {
      setErro('A descrição da tarefa não pode estar vazia.')
      return
    }

    const novaTarefa = {
      id: Date.now(),
      descricao,
      disciplina: disciplina.trim() || 'Geral',
      dataEntrega,
      prioridade,
      concluida: false
    }

    setTarefas([...tarefas, novaTarefa])
    setDescricao('')
    setDisciplina('')
    setDataEntrega('')
    setPrioridade('media')
  }

  const alternarConcluida = (id) => {
    setTarefas(
      tarefas.map((item) =>
        item.id === id ? { ...item, concluida: !item.concluida } : item
      )
    )
  }

  const excluirTarefa = (id) => {
    setTarefas(tarefas.filter((item) => item.id !== id))
  }

  const pendentes = tarefas.filter((t) => !t.concluida).length
  const concluidas = tarefas.filter((t) => t.concluida).length

  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === 'pendentes') return !t.concluida
    if (filtro === 'concluidas') return t.concluida
    return true
  })

  return (
    <div className="container">
      <h2>Organizador de Tarefas Acadêmicas</h2>

      <form onSubmit={adicionarTarefa}>
        <div className="form-group">
          <label>Descrição da Tarefa *:</label>
          <input
            type="text"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Disciplina:</label>
            <input
              type="text"
              value={disciplina}
              onChange={(e) => setDisciplina(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Data de Entrega:</label>
            <input
              type="date"
              value={dataEntrega}
              onChange={(e) => setDataEntrega(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Prioridade:</label>
          <select
            value={prioridade}
            onChange={(e) => setPrioridade(e.target.value)}
          >
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
        </div>

        {erro && <p className="erro">{erro}</p>}

        <button type="submit">Adicionar Tarefa</button>
      </form>

      <div className="totais">
        <span>Pendentes: {pendentes}</span>
        <span>Concluídas: {concluidas}</span>
      </div>

      <div className="filtros">
        <button
          className={filtro === 'todas' ? 'ativo' : ''}
          onClick={() => setFiltro('todas')}
        >
          Todas
        </button>
        <button
          className={filtro === 'pendentes' ? 'ativo' : ''}
          onClick={() => setFiltro('pendentes')}
        >
          Pendentes
        </button>
        <button
          className={filtro === 'concluidas' ? 'ativo' : ''}
          onClick={() => setFiltro('concluidas')}
        >
          Concluídas
        </button>
      </div>

      <div className="lista-tarefas">
        {tarefasFiltradas.map((item) => (
          <div
            key={item.id}
            className={`tarefa-card ${item.prioridade} ${
              item.concluida ? 'concluida' : ''
            }`}
          >
            <div className="tarefa-info">
              <input
                type="checkbox"
                checked={item.concluida}
                onChange={() => alternarConcluida(item.id)}
              />
              <div className="tarefa-detalhes">
                <span className="descricao">
                  {item.descricao}
                  <span className={`badge ${item.prioridade}`}>
                    {item.prioridade}
                  </span>
                </span>
                <span className="disciplina-data">
                  {item.disciplina}{' '}
                  {item.dataEntrega && `| Entrega: ${item.dataEntrega}`}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="btn-excluir"
              onClick={() => excluirTarefa(item.id)}
            >
              Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}