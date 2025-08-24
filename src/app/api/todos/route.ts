import { NextRequest, NextResponse } from 'next/server'
import { supabase, CreateTodoData } from '@/lib/supabase'

// OPTIONS /todos - Suporte a CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}

/**
 * @swagger
 * /api/todos:
 *   get:
 *     summary: Listar todas as tarefas
 *     description: Retorna uma lista de todas as tarefas ordenadas por data de criação
 *     tags: [Tarefas]
 *     responses:
 *       200:
 *         description: Lista de tarefas retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Todo'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                 details:
 *                   type: string
 *   post:
 *     summary: Criar uma nova tarefa
 *     description: Cria uma nova tarefa no sistema
 *     tags: [Tarefas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 description: Título da tarefa
 *                 example: "Estudar React"
 *               description:
 *                 type: string
 *                 description: Descrição da tarefa
 *                 example: "Revisar hooks e componentes"
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *                 default: medium
 *                 description: Prioridade da tarefa
 *                 example: "high"
 *               due_date:
 *                 type: string
 *                 format: date-time
 *                 description: Data de vencimento da tarefa
 *                 example: "2024-12-31T23:59:59Z"
 *     responses:
 *       201:
 *         description: Tarefa criada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       400:
 *         description: Dados inválidos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                 details:
 *                   type: string
 */

// GET /todos - Listar todas as tarefas
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('fteamtodo')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json(
        { error: 'Erro ao buscar tarefas', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

// POST /todos - Criar uma nova tarefa
export async function POST(request: NextRequest) {
  try {
    const body: CreateTodoData = await request.json()

    // Validação básica
    if (!body.title || body.title.trim() === '') {
      return NextResponse.json(
        { error: 'Título é obrigatório' },
        { status: 400 }
      )
    }

    const todoData = {
      title: body.title.trim(),
      description: body.description?.trim() || null,
      priority: body.priority || 'medium',
      due_date: body.due_date || null,
    }

    const { data, error } = await supabase
      .from('fteamtodo')
      .insert([todoData])
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { error: 'Erro ao criar tarefa', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
