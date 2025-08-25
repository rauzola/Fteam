import { supabase } from '@/lib/supabase'
import { Todo, CreateTodoRequest, UpdateTodoRequest, TodoFilters, PaginationOptions, TodoStats, ApiResponse } from '@/types/todo'
import { TodoValidator } from '@/lib/validators/todoValidator'

export class TodoService {
  /**
   * Buscar todas as tarefas com filtros e paginação
   */
  static async findAll(filters?: TodoFilters, pagination?: PaginationOptions): Promise<ApiResponse<Todo[]>> {
    try {
      let query = supabase.from('fteamtodo').select('*', { count: 'exact' })

      // Aplicar filtros
      if (filters) {
        const validation = TodoValidator.validateFilters(filters)
        if (!validation.isValid) {
          return {
            success: false,
            error: 'Filtros inválidos',
            message: validation.errors.join(', ')
          }
        }

        const validatedFilters = validation.validatedFilters!

        // Filtro por status
        if (validatedFilters.status && validatedFilters.status !== 'all') {
          query = query.eq('completed', validatedFilters.status === 'completed')
        }

        // Filtro por prioridade
        if (validatedFilters.priority) {
          query = query.eq('priority', validatedFilters.priority)
        }

        // Filtro por data de vencimento
        if (validatedFilters.due_date_from) {
          query = query.gte('due_date', validatedFilters.due_date_from)
        }

        if (validatedFilters.due_date_to) {
          query = query.lte('due_date', validatedFilters.due_date_to)
        }
      }

      // Aplicar ordenação
      if (pagination?.sort_by) {
        const order = pagination.sort_order || 'desc'
        query = query.order(pagination.sort_by, { ascending: order === 'asc' })
      } else {
        query = query.order('created_at', { ascending: false })
      }

      // Aplicar paginação
      if (pagination?.page && pagination?.limit) {
        const from = (pagination.page - 1) * pagination.limit
        const to = from + pagination.limit - 1
        query = query.range(from, to)
      }

      const { data, error, count } = await query

      if (error) {
        return {
          success: false,
          error: 'Erro ao buscar tarefas',
          message: error.message
        }
      }

      // Aplicar filtro de busca no resultado (se necessário)
      let filteredData = data || []
      if (filters?.search) {
        const searchTerm = filters.search.toLowerCase()
        filteredData = filteredData.filter(todo => 
          todo.title.toLowerCase().includes(searchTerm) ||
          todo.description?.toLowerCase().includes(searchTerm)
        )
      }

      return {
        success: true,
        data: filteredData,
        pagination: pagination?.page && pagination?.limit ? {
          page: pagination.page,
          limit: pagination.limit,
          total: count || 0,
          total_pages: Math.ceil((count || 0) / pagination.limit)
        } : undefined
      }
    } catch (error) {
      return {
        success: false,
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    }
  }

  /**
   * Buscar tarefa por ID
   */
  static async findById(id: string): Promise<ApiResponse<Todo>> {
    try {
      // Validar ID
      const idValidation = TodoValidator.validateId(id)
      if (!idValidation.isValid) {
        return {
          success: false,
          error: 'ID inválido',
          message: idValidation.error
        }
      }

      const { data, error } = await supabase
        .from('fteamtodo')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        if (error.code === 'PGRST116') {
          return {
            success: false,
            error: 'Tarefa não encontrada',
            message: 'A tarefa com o ID fornecido não foi encontrada'
          }
        }
        return {
          success: false,
          error: 'Erro ao buscar tarefa',
          message: error.message
        }
      }

      return {
        success: true,
        data
      }
    } catch (error) {
      return {
        success: false,
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    }
  }

  /**
   * Criar nova tarefa
   */
  static async create(todoData: CreateTodoRequest): Promise<ApiResponse<Todo>> {
    try {
      // Validar dados
      const validation = TodoValidator.validateCreate(todoData)
      if (!validation.isValid) {
        return {
          success: false,
          error: 'Dados inválidos',
          message: validation.errors.join(', ')
        }
      }

      const validatedData = validation.validatedData!

      const { data, error } = await supabase
        .from('fteamtodo')
        .insert([validatedData])
        .select()
        .single()

      if (error) {
        return {
          success: false,
          error: 'Erro ao criar tarefa',
          message: error.message
        }
      }

      return {
        success: true,
        data,
        message: 'Tarefa criada com sucesso'
      }
    } catch (error) {
      return {
        success: false,
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    }
  }

  /**
   * Atualizar tarefa
   */
  static async update(id: string, todoData: UpdateTodoRequest): Promise<ApiResponse<Todo>> {
    try {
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
      const validation = TodoValidator.validateUpdate(todoData)
      if (!validation.isValid) {
        return {
          success: false,
          error: 'Dados inválidos',
          message: validation.errors.join(', ')
        }
      }

      const validatedData = validation.validatedData!

      // Verificar se a tarefa existe
      const existingTodo = await this.findById(id)
      if (!existingTodo.success) {
        return {
          success: false,
          error: 'Tarefa não encontrada',
          message: 'A tarefa com o ID fornecido não foi encontrada'
        }
      }

      const { data, error } = await supabase
        .from('fteamtodo')
        .update(validatedData)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        return {
          success: false,
          error: 'Erro ao atualizar tarefa',
          message: error.message
        }
      }

      return {
        success: true,
        data,
        message: 'Tarefa atualizada com sucesso'
      }
    } catch (error) {
      return {
        success: false,
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    }
  }

  /**
   * Excluir tarefa
   */
  static async delete(id: string): Promise<ApiResponse<{ message: string }>> {
    try {
      // Validar ID
      const idValidation = TodoValidator.validateId(id)
      if (!idValidation.isValid) {
        return {
          success: false,
          error: 'ID inválido',
          message: idValidation.error
        }
      }

      // Verificar se a tarefa existe
      const existingTodo = await this.findById(id)
      if (!existingTodo.success) {
        return {
          success: false,
          error: 'Tarefa não encontrada',
          message: 'A tarefa com o ID fornecido não foi encontrada'
        }
      }

      const { error } = await supabase
        .from('fteamtodo')
        .delete()
        .eq('id', id)

      if (error) {
        return {
          success: false,
          error: 'Erro ao excluir tarefa',
          message: error.message
        }
      }

      return {
        success: true,
        data: { message: 'Tarefa excluída com sucesso' },
        message: 'Tarefa excluída com sucesso'
      }
    } catch (error) {
      return {
        success: false,
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    }
  }

  /**
   * Obter estatísticas das tarefas
   */
  static async getStats(): Promise<ApiResponse<TodoStats>> {
    try {
      const { data, error } = await supabase
        .from('fteamtodo')
        .select('*')

      if (error) {
        return {
          success: false,
          error: 'Erro ao buscar estatísticas',
          message: error.message
        }
      }

      const todos = data || []
      const now = new Date()

      const stats: TodoStats = {
        total: todos.length,
        completed: todos.filter(todo => todo.completed).length,
        pending: todos.filter(todo => !todo.completed).length,
        overdue: todos.filter(todo => 
          !todo.completed && 
          todo.due_date && 
          new Date(todo.due_date) < now
        ).length,
        by_priority: {
          low: todos.filter(todo => todo.priority === 'low').length,
          medium: todos.filter(todo => todo.priority === 'medium').length,
          high: todos.filter(todo => todo.priority === 'high').length
        }
      }

      return {
        success: true,
        data: stats
      }
    } catch (error) {
      return {
        success: false,
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    }
  }
}
