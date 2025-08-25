import { TodoController } from '@/controllers/todoController'
import type { NextRequest } from 'next/server'

// OPTIONS /todos - Suporte a CORS preflight
export async function OPTIONS() {
  return TodoController.options()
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
export async function GET(request: NextRequest) {
  return TodoController.findAll(request)
}

// POST /todos - Criar uma nova tarefa
export async function POST(request: NextRequest) {
  return TodoController.create(request)
}
