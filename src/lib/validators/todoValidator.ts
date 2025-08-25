import { CreateTodoRequest, UpdateTodoRequest } from '@/types/todo'

export class TodoValidator {
  /**
   * Valida dados para criação de tarefa
   */
  static validateCreate(data: unknown): { isValid: boolean; errors: string[]; validatedData?: CreateTodoRequest } {
    const errors: string[] = []

    // Validar título
    const d = data as Record<string, unknown>
    if (!d.title || typeof d.title !== 'string') {
      errors.push('Título é obrigatório e deve ser uma string')
    } else if (d.title.trim().length === 0) {
      errors.push('Título não pode estar vazio')
    } else if ((d.title as string).length > 255) {
      errors.push('Título não pode ter mais de 255 caracteres')
    }

    // Validar descrição (opcional)
    if (d.description !== undefined && d.description !== null) {
      if (typeof d.description !== 'string') {
        errors.push('Descrição deve ser uma string')
      } else if ((d.description as string).length > 1000) {
        errors.push('Descrição não pode ter mais de 1000 caracteres')
      }
    }

    // Validar prioridade
    if (d.priority !== undefined && d.priority !== null) {
      const validPriorities = ['low', 'medium', 'high']
      if (!validPriorities.includes(d.priority as string)) {
        errors.push('Prioridade deve ser: low, medium ou high')
      }
    }

    // Validar data de vencimento
    if (d.due_date !== undefined && d.due_date !== null) {
      if (typeof d.due_date !== 'string') {
        errors.push('Data de vencimento deve ser uma string')
      } else {
        const dueDate = new Date(d.due_date)
        if (isNaN(dueDate.getTime())) {
          errors.push('Data de vencimento deve ser uma data válida')
        }
      }
    }

    if (errors.length > 0) {
      return { isValid: false, errors }
    }

    // Retornar dados validados
    const validatedData: CreateTodoRequest = {
      title: (d.title as string).trim(),
      description: typeof d.description === 'string' ? d.description.trim() : undefined,
      priority: (d.priority as CreateTodoRequest['priority']) ?? 'medium',
      due_date: typeof d.due_date === 'string' ? d.due_date : undefined
    }

    return { isValid: true, errors: [], validatedData }
  }

  /**
   * Valida dados para atualização de tarefa
   */
  static validateUpdate(data: unknown): { isValid: boolean; errors: string[]; validatedData?: UpdateTodoRequest } {
    const errors: string[] = []
    const d = data as Record<string, unknown>

    // Validar título (opcional na atualização)
    if (d.title !== undefined && d.title !== null) {
      if (typeof d.title !== 'string') {
        errors.push('Título deve ser uma string')
      } else if ((d.title as string).trim().length === 0) {
        errors.push('Título não pode estar vazio')
      } else if ((d.title as string).length > 255) {
        errors.push('Título não pode ter mais de 255 caracteres')
      }
    }

    // Validar descrição (opcional)
    if (d.description !== undefined && d.description !== null) {
      if (typeof d.description !== 'string') {
        errors.push('Descrição deve ser uma string')
      } else if ((d.description as string).length > 1000) {
        errors.push('Descrição não pode ter mais de 1000 caracteres')
      }
    }

    // Validar completed (opcional)
    if (d.completed !== undefined && d.completed !== null) {
      if (typeof d.completed !== 'boolean') {
        errors.push('Completed deve ser um boolean')
      }
    }

    // Validar prioridade
    if (d.priority !== undefined && d.priority !== null) {
      const validPriorities = ['low', 'medium', 'high']
      if (!validPriorities.includes(d.priority as string)) {
        errors.push('Prioridade deve ser: low, medium ou high')
      }
    }

    // Validar data de vencimento
    if (d.due_date !== undefined && d.due_date !== null) {
      if (typeof d.due_date !== 'string') {
        errors.push('Data de vencimento deve ser uma string')
      } else {
        const dueDate = new Date(d.due_date)
        if (isNaN(dueDate.getTime())) {
          errors.push('Data de vencimento deve ser uma data válida')
        }
      }
    }

    if (errors.length > 0) {
      return { isValid: false, errors }
    }

    // Retornar dados validados
    const validatedData: UpdateTodoRequest = {
      title: typeof d.title === 'string' ? d.title.trim() : undefined,
      description: typeof d.description === 'string' ? d.description.trim() : undefined,
      completed: typeof d.completed === 'boolean' ? d.completed : undefined,
      priority: (d.priority as UpdateTodoRequest['priority']) ?? undefined,
      due_date: typeof d.due_date === 'string' ? d.due_date : undefined
    }

    return { isValid: true, errors: [], validatedData }
  }

  /**
   * Valida ID da tarefa
   */
  static validateId(id: unknown): { isValid: boolean; error?: string } {
    if (!id || typeof id !== 'string') {
      return { isValid: false, error: 'ID é obrigatório e deve ser uma string' }
    }

    // Validar formato UUID básico
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    if (!uuidRegex.test(id)) {
      return { isValid: false, error: 'ID deve ser um UUID válido' }
    }

    return { isValid: true }
  }

  /**
   * Valida filtros de busca
   */
  static validateFilters(filters: unknown): { isValid: boolean; errors: string[]; validatedFilters?: {
    search?: string
    status?: 'all' | 'pending' | 'completed'
    priority?: 'low' | 'medium' | 'high'
    due_date_from?: string
    due_date_to?: string
  } } {
    const errors: string[] = []
    const f = (filters || {}) as Record<string, unknown>

    // Validar search
    if (f.search !== undefined && f.search !== null) {
      if (typeof f.search !== 'string') {
        errors.push('Search deve ser uma string')
      }
    }

    // Validar status
    if (f.status !== undefined && f.status !== null) {
      const validStatuses = ['all', 'pending', 'completed']
      if (!validStatuses.includes(f.status as string)) {
        errors.push('Status deve ser: all, pending ou completed')
      }
    }

    // Validar priority
    if (f.priority !== undefined && f.priority !== null) {
      const validPriorities = ['low', 'medium', 'high']
      if (!validPriorities.includes(f.priority as string)) {
        errors.push('Priority deve ser: low, medium ou high')
      }
    }

    // Validar datas
    if (f.due_date_from !== undefined && f.due_date_from !== null) {
      const date = new Date(f.due_date_from as string)
      if (isNaN(date.getTime())) {
        errors.push('Due date from deve ser uma data válida')
      }
    }

    if (f.due_date_to !== undefined && f.due_date_to !== null) {
      const date = new Date(f.due_date_to as string)
      if (isNaN(date.getTime())) {
        errors.push('Due date to deve ser uma data válida')
      }
    }

    if (errors.length > 0) {
      return { isValid: false, errors }
    }

    return { isValid: true, errors: [], validatedFilters: {
      search: typeof f.search === 'string' ? f.search : undefined,
      status: f.status as 'all' | 'pending' | 'completed' | undefined,
      priority: f.priority as 'low' | 'medium' | 'high' | undefined,
      due_date_from: typeof f.due_date_from === 'string' ? f.due_date_from : undefined,
      due_date_to: typeof f.due_date_to === 'string' ? f.due_date_to : undefined,
    } }
  }
}
