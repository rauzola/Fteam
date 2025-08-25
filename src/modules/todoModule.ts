import { TodoController } from '@/controllers/todoController'
import { TodoService } from '@/services/todoService'
import { TodoValidator } from '@/lib/validators/todoValidator'
import type { Todo, CreateTodoRequest, UpdateTodoRequest, TodoFilters, PaginationOptions, TodoStats, ApiResponse } from '@/types/todo'

/**
 * Módulo Todo - Organiza todos os componentes relacionados aos todos
 * 
 * Este módulo implementa a arquitetura em camadas:
 * - Controllers: Gerenciam requisições HTTP
 * - Services: Contêm a lógica de negócio
 * - Validators: Validam dados de entrada
 * - Types: Definem interfaces e DTOs
 */
export class TodoModule {
  // Controllers
  static readonly controller = TodoController

  // Services
  static readonly service = TodoService

  // Validators
  static readonly validator = TodoValidator

  // Types (apenas tipos/alias via TypeScript; não exportar valores em runtime)

  /**
   * Método de conveniência para criar uma tarefa com validação completa
   */
  static async createTodo(data: CreateTodoRequest): Promise<ApiResponse<Todo>> {
    // Validar dados
    const validation = TodoValidator.validateCreate(data)
    if (!validation.isValid) {
      return {
        success: false,
        error: 'Dados inválidos',
        message: validation.errors.join(', ')
      }
    }

    // Criar tarefa
    return TodoService.create(validation.validatedData!)
  }

  /**
   * Método de conveniência para atualizar uma tarefa com validação completa
   */
  static async updateTodo(id: string, data: UpdateTodoRequest): Promise<ApiResponse<Todo>> {
    // Validar ID
    const idValidation = TodoValidator.validateId(id)
    if (!idValidation.isValid) {
      return {
        success: false,
        error: 'ID inválido',
        message: idValidation.error
      }
    }

    // Validar dados
    const validation = TodoValidator.validateUpdate(data)
    if (!validation.isValid) {
      return {
        success: false,
        error: 'Dados inválidos',
        message: validation.errors.join(', ')
      }
    }

    // Atualizar tarefa
    return TodoService.update(id, validation.validatedData!)
  }

  /**
   * Método de conveniência para buscar tarefas com filtros
   */
  static async findTodos(filters?: TodoFilters, pagination?: PaginationOptions): Promise<ApiResponse<Todo[]>> {
    return TodoService.findAll(filters, pagination)
  }

  /**
   * Método de conveniência para buscar uma tarefa por ID
   */
  static async findTodoById(id: string): Promise<ApiResponse<Todo>> {
    return TodoService.findById(id)
  }

  /**
   * Método de conveniência para excluir uma tarefa
   */
  static async deleteTodo(id: string): Promise<ApiResponse<{ message: string }>> {
    return TodoService.delete(id)
  }

  /**
   * Método de conveniência para obter estatísticas
   */
  static async getTodoStats(): Promise<ApiResponse<TodoStats>> {
    return TodoService.getStats()
  }

  /**
   * Método para validar dados de entrada
   */
  static validateInput(
    data: unknown,
    type: 'create' | 'update' | 'id' | 'filters'
  ) {
    switch (type) {
      case 'create':
        return TodoValidator.validateCreate(data)
      case 'update':
        return TodoValidator.validateUpdate(data)
      case 'id':
        return TodoValidator.validateId(data)
      case 'filters':
        return TodoValidator.validateFilters(data)
      default:
        return { isValid: false, errors: ['Tipo de validação inválido'] }
    }
  }
}

// Exportar o módulo como default
export default TodoModule
