import { NextRequest, NextResponse } from 'next/server'
import { TodoService } from '@/services/todoService'
import { TodoFilters, PaginationOptions } from '@/types/todo'

export class TodoController {
  /**
   * GET /api/todos - Listar todas as tarefas
   */
  static async findAll(request: NextRequest) {
    try {
      const { searchParams } = new URL(request.url)
      
      // Extrair parâmetros de query
      const filters: TodoFilters = {
        search: searchParams.get('search') || undefined,
        status: (searchParams.get('status') as 'all' | 'pending' | 'completed') || 'all',
        priority: (searchParams.get('priority') as 'low' | 'medium' | 'high') || undefined,
        due_date_from: searchParams.get('due_date_from') || undefined,
        due_date_to: searchParams.get('due_date_to') || undefined
      }

      const pagination: PaginationOptions = {
        page: searchParams.get('page') ? parseInt(searchParams.get('page')!) : undefined,
        limit: searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined,
        sort_by: (searchParams.get('sort_by') as 'created_at' | 'updated_at' | 'due_date' | 'priority') || 'created_at',
        sort_order: (searchParams.get('sort_order') as 'asc' | 'desc') || 'desc'
      }

      const result = await TodoService.findAll(filters, pagination)

      if (!result.success) {
        return NextResponse.json(
          { error: result.error, message: result.message },
          { status: 400 }
        )
      }

      return NextResponse.json(result)
    } catch {
      return NextResponse.json(
        { error: 'Erro interno do servidor' },
        { status: 500 }
      )
    }
  }

  /**
   * GET /api/todos/:id - Buscar tarefa por ID
   */
  static async findById(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
      const { id } = await params
      const result = await TodoService.findById(id)

      if (!result.success) {
        const status = result.error === 'Tarefa não encontrada' ? 404 : 400
        return NextResponse.json(
          { error: result.error, message: result.message },
          { status }
        )
      }

      return NextResponse.json(result)
    } catch {
      return NextResponse.json(
        { error: 'Erro interno do servidor' },
        { status: 500 }
      )
    }
  }

  /**
   * POST /api/todos - Criar nova tarefa
   */
  static async create(request: NextRequest) {
    try {
      const body = await request.json()
      const result = await TodoService.create(body)

      if (!result.success) {
        return NextResponse.json(
          { error: result.error, message: result.message },
          { status: 400 }
        )
      }

      return NextResponse.json(result, { status: 201 })
    } catch {
      return NextResponse.json(
        { error: 'Erro interno do servidor' },
        { status: 500 }
      )
    }
  }

  /**
   * PUT /api/todos/:id - Atualizar tarefa
   */
  static async update(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
      const { id } = await params
      const body = await request.json()
      const result = await TodoService.update(id, body)

      if (!result.success) {
        const status = result.error === 'Tarefa não encontrada' ? 404 : 400
        return NextResponse.json(
          { error: result.error, message: result.message },
          { status }
        )
      }

      return NextResponse.json(result)
    } catch {
      return NextResponse.json(
        { error: 'Erro interno do servidor' },
        { status: 500 }
      )
    }
  }

  /**
   * DELETE /api/todos/:id - Excluir tarefa
   */
  static async delete(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
      const { id } = await params
      const result = await TodoService.delete(id)

      if (!result.success) {
        const status = result.error === 'Tarefa não encontrada' ? 404 : 400
        return NextResponse.json(
          { error: result.error, message: result.message },
          { status }
        )
      }

      return NextResponse.json(result)
    } catch {
      return NextResponse.json(
        { error: 'Erro interno do servidor' },
        { status: 500 }
      )
    }
  }

  /**
   * GET /api/todos/stats - Obter estatísticas
   */
  static async getStats() {
    try {
      const result = await TodoService.getStats()

      if (!result.success) {
        return NextResponse.json(
          { error: result.error, message: result.message },
          { status: 400 }
        )
      }

      return NextResponse.json(result)
    } catch {
      return NextResponse.json(
        { error: 'Erro interno do servidor' },
        { status: 500 }
      )
    }
  }

  /**
   * OPTIONS - Suporte a CORS preflight
   */
  static async options() {
    return new NextResponse(null, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    })
  }
}
