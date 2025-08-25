'use client'

import { useEffect, useState } from 'react'
import { Todo } from '@/types/todo'
import Header from '@/components/Header'
import SearchFilters from '@/components/SearchFilters'
import StatsCards from '@/components/StatsCards'
import ErrorAlert from '@/components/ErrorAlert'
import TodoList from '@/components/TodoList'
import TodoFormModal from '@/components/TodoFormModal'


export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    due_date: ''
  })

  // Carregar todas as tarefas
  const fetchTodos = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/todos')
      if (!response.ok) {
        throw new Error('Erro ao carregar tarefas')
      }
      const result = await response.json()
      
      if (result.success && result.data) {
        setTodos(result.data)
      } else {
        setError(result.message || 'Erro ao carregar tarefas')
      }
    } catch (err) {
      setError('Erro ao carregar tarefas')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Filtrar e buscar TODOs
  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         todo.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filter === 'all' || 
                         (filter === 'completed' && todo.completed) ||
                         (filter === 'pending' && !todo.completed);
    
    return matchesSearch && matchesFilter;
  });

  // Criar nova tarefa
  const handleCreateTodo = async () => {
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Erro ao criar tarefa')
      }

      const result = await response.json()
      
      if (result.success && result.data) {
        setTodos([result.data, ...todos])
        resetForm()
        setIsFormOpen(false)
      } else {
        setError(result.message || 'Erro ao criar tarefa')
      }
    } catch (err) {
      setError('Erro ao criar tarefa')
      console.error(err)
    }
  }

  // Atualizar tarefa
  const handleUpdateTodo = async () => {
    if (!editingTodo) return

    try {
      const response = await fetch(`/api/todos/${editingTodo.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Erro ao atualizar tarefa')
      }

      const result = await response.json()
      
      if (result.success && result.data) {
        setTodos(todos.map(todo => todo.id === editingTodo.id ? result.data : todo))
        resetForm()
        setEditingTodo(null)
        setIsFormOpen(false)
      } else {
        setError(result.message || 'Erro ao atualizar tarefa')
      }
    } catch (err) {
      setError('Erro ao atualizar tarefa')
      console.error(err)
    }
  }

  // Excluir tarefa
  const handleDeleteTodo = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) return

    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Erro ao excluir tarefa')
      }

      const result = await response.json()
      
      if (result.success) {
        setTodos(todos.filter(todo => todo.id !== id))
      } else {
        setError(result.message || 'Erro ao excluir tarefa')
      }
    } catch (err) {
      setError('Erro ao excluir tarefa')
      console.error(err)
    }
  }

  // Alternar status de conclusão
  const handleToggleTodo = async (id: string, completed: boolean) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          completed
        }),
      })

      if (!response.ok) {
        throw new Error('Erro ao atualizar tarefa')
      }

      const result = await response.json()
      
      if (result.success && result.data) {
        setTodos(todos.map(t => t.id === id ? result.data : t))
      } else {
        setError(result.message || 'Erro ao atualizar tarefa')
      }
    } catch (err) {
      setError('Erro ao atualizar tarefa')
      console.error(err)
    }
  }

  // Iniciar edição
  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo)
    setFormData({
      title: todo.title,
      description: todo.description || '',
      priority: todo.priority,
      due_date: todo.due_date ? new Date(todo.due_date).toISOString().slice(0, 16) : ''
    })
    setIsFormOpen(true)
  }

  // Resetar formulário
  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      due_date: ''
    })
  }

  // Fechar formulário
  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingTodo(null)
    resetForm()
  }

  // Carregar tarefas ao montar o componente
  useEffect(() => {
    fetchTodos()
  }, [])

  // Função para formatar data
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Função para obter cor da prioridade
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  // Função para obter texto da prioridade
  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return 'Alta'
      case 'medium': return 'Média'
      case 'low': return 'Baixa'
      default: return priority
    }
  }

  // Estatísticas
  const stats = {
    total: todos.length,
    completed: todos.filter(todo => todo.completed).length,
    pending: todos.filter(todo => !todo.completed).length
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando tarefas...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNewClick={() => setIsFormOpen(true)} />
      <SearchFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filter={filter}
        setFilter={setFilter}
      />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <StatsCards total={stats.total} pending={stats.pending} completed={stats.completed} />

        <ErrorAlert message={error} onClose={() => setError('')} />

        {/* Todo List */}
        {filteredTodos.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-2">
              {searchTerm || filter !== 'all' ? 'Nenhuma tarefa encontrada' : 'Nenhuma tarefa ainda'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || filter !== 'all' 
                ? 'Tente ajustar seus filtros ou termo de busca' 
                : 'Comece criando sua primeira tarefa!'
              }
            </p>
            {!searchTerm && filter === 'all' && (
              <button
                onClick={() => setIsFormOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto"
              >
                                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                 </svg>
                 Criar primeira tarefa
              </button>
            )}
          </div>
        ) : (
          <TodoList
            todos={filteredTodos}
            onToggle={handleToggleTodo}
            onEdit={handleEditTodo}
            onDelete={handleDeleteTodo}
            getPriorityColor={getPriorityColor}
            getPriorityText={getPriorityText}
            formatDate={formatDate}
          />
        )}
      </main>

      <TodoFormModal
        isOpen={isFormOpen}
        editing={!!editingTodo}
        formData={formData}
        setFormData={setFormData}
        onSubmit={editingTodo ? handleUpdateTodo : handleCreateTodo}
        onClose={handleCloseForm}
      />

      {/* Footer */}
      <div className="mt-12 text-center text-gray-500 pb-8">
        <p>FTeam Todo App - Gerencie suas tarefas com eficiência</p>
        <div className="mt-2">
          <a
            href="/api-docs"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Ver Documentação da API
          </a>
        </div>
      </div>
    </div>
  )
}
