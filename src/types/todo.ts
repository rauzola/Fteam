// Tipos base
export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  due_date?: string
  created_at: string
  updated_at: string
}

// DTOs para validação
export interface CreateTodoDto {
  title: string
  description?: string
  priority?: 'low' | 'medium' | 'high'
  due_date?: string
}

export interface UpdateTodoDto {
  title?: string
  description?: string
  completed?: boolean
  priority?: 'low' | 'medium' | 'high'
  due_date?: string
}

// DTOs para validação com regras
export interface CreateTodoRequest {
  title: string
  description?: string
  priority?: 'low' | 'medium' | 'high'
  due_date?: string
}

export interface UpdateTodoRequest {
  title?: string
  description?: string
  completed?: boolean
  priority?: 'low' | 'medium' | 'high'
  due_date?: string
}

// Tipos para filtros e busca
export interface TodoFilters {
  search?: string
  status?: 'all' | 'pending' | 'completed'
  priority?: 'low' | 'medium' | 'high'
  due_date_from?: string
  due_date_to?: string
}

// Tipos para paginação
export interface PaginationOptions {
  page?: number
  limit?: number
  sort_by?: 'created_at' | 'updated_at' | 'due_date' | 'priority'
  sort_order?: 'asc' | 'desc'
}

// Tipos para respostas da API
export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
  pagination?: {
    page: number
    limit: number
    total: number
    total_pages: number
  }
}

// Tipos para estatísticas
export interface TodoStats {
  total: number
  completed: number
  pending: number
  overdue: number
  by_priority: {
    low: number
    medium: number
    high: number
  }
}
