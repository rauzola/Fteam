import { Todo, CreateTodoData, UpdateTodoData } from './supabase'

const API_BASE_URL = '/api/todos'

export class TodoService {
  // Listar todas as tarefas
  static async getAllTodos(): Promise<Todo[]> {
    const response = await fetch(API_BASE_URL)
    if (!response.ok) {
      throw new Error('Erro ao buscar tarefas')
    }
    return response.json()
  }

  // Buscar uma tarefa pelo ID
  static async getTodoById(id: string): Promise<Todo> {
    const response = await fetch(`${API_BASE_URL}/${id}`)
    if (!response.ok) {
      throw new Error('Tarefa não encontrada')
    }
    return response.json()
  }

  // Criar uma nova tarefa
  static async createTodo(todoData: CreateTodoData): Promise<Todo> {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoData),
    })
    if (!response.ok) {
      throw new Error('Erro ao criar tarefa')
    }
    return response.json()
  }

  // Atualizar uma tarefa existente
  static async updateTodo(id: string, todoData: UpdateTodoData): Promise<Todo> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoData),
    })
    if (!response.ok) {
      throw new Error('Erro ao atualizar tarefa')
    }
    return response.json()
  }

  // Excluir uma tarefa
  static async deleteTodo(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) {
      throw new Error('Erro ao excluir tarefa')
    }
  }

  // Marcar tarefa como concluída
  static async markAsCompleted(id: string): Promise<Todo> {
    return this.updateTodo(id, { completed: true })
  }

  // Marcar tarefa como não concluída
  static async markAsIncomplete(id: string): Promise<Todo> {
    return this.updateTodo(id, { completed: false })
  }

  // Buscar tarefas por prioridade
  static async getTodosByPriority(priority: 'low' | 'medium' | 'high'): Promise<Todo[]> {
    const allTodos = await this.getAllTodos()
    return allTodos.filter(todo => todo.priority === priority)
  }

  // Buscar tarefas concluídas
  static async getCompletedTodos(): Promise<Todo[]> {
    const allTodos = await this.getAllTodos()
    return allTodos.filter(todo => todo.completed)
  }

  // Buscar tarefas pendentes
  static async getPendingTodos(): Promise<Todo[]> {
    const allTodos = await this.getAllTodos()
    return allTodos.filter(todo => !todo.completed)
  }
}

// Exemplos de uso:
/*
// Listar todas as tarefas
const todos = await TodoService.getAllTodos()

// Buscar uma tarefa específica
const todo = await TodoService.getTodoById('123e4567-e89b-12d3-a456-426614174000')

// Criar uma nova tarefa
const newTodo = await TodoService.createTodo({
  title: 'Minha nova tarefa',
  description: 'Descrição da tarefa',
  priority: 'high',
  due_date: '2024-12-31T23:59:59Z'
})

// Atualizar uma tarefa
const updatedTodo = await TodoService.updateTodo('123e4567-e89b-12d3-a456-426614174000', {
  completed: true,
  title: 'Tarefa atualizada'
})

// Excluir uma tarefa
await TodoService.deleteTodo('123e4567-e89b-12d3-a456-426614174000')

// Marcar como concluída
await TodoService.markAsCompleted('123e4567-e89b-12d3-a456-426614174000')

// Buscar tarefas de alta prioridade
const highPriorityTodos = await TodoService.getTodosByPriority('high')

// Buscar tarefas pendentes
const pendingTodos = await TodoService.getPendingTodos()
*/
