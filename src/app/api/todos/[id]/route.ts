import { TodoController } from '@/controllers/todoController'
import type { NextRequest } from 'next/server'

// OPTIONS /todos/:id - Suporte a CORS preflight
export async function OPTIONS() {
  return TodoController.options()
}

/**
 * @swagger
 * /api/todos/{id}:
 *   get:
 *     summary: Buscar uma tarefa pelo ID
 *     description: Retorna uma tarefa específica baseada no ID fornecido
 *     tags: [Tarefas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único da tarefa
 *         example: "123e4567-e89b-12d3-a456-426614174000"
 *     responses:
 *       200:
 *         description: Tarefa encontrada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       404:
 *         description: Tarefa não encontrada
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
 *   put:
 *     summary: Atualizar uma tarefa existente
 *     description: Atualiza uma tarefa existente com os dados fornecidos
 *     tags: [Tarefas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único da tarefa
 *         example: "123e4567-e89b-12d3-a456-426614174000"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 description: Título da tarefa
 *                 example: "Estudar React - Atualizado"
 *               description:
 *                 type: string
 *                 description: Descrição da tarefa
 *                 example: "Revisar hooks e componentes atualizados"
 *               completed:
 *                 type: boolean
 *                 description: Status de conclusão da tarefa
 *                 example: true
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *                 description: Prioridade da tarefa
 *                 example: "high"
 *               due_date:
 *                 type: string
 *                 format: date-time
 *                 description: Data de vencimento da tarefa
 *                 example: "2024-12-31T23:59:59Z"
 *     responses:
 *       200:
 *         description: Tarefa atualizada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       404:
 *         description: Tarefa não encontrada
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
 *   delete:
 *     summary: Excluir uma tarefa
 *     description: Remove uma tarefa do sistema
 *     tags: [Tarefas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único da tarefa
 *         example: "123e4567-e89b-12d3-a456-426614174000"
 *     responses:
 *       200:
 *         description: Tarefa excluída com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Tarefa excluída com sucesso"
 *       404:
 *         description: Tarefa não encontrada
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

// GET /todos/:id - Buscar uma tarefa pelo ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return TodoController.findById(request, { params })
}

// PUT /todos/:id - Atualizar uma tarefa existente
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return TodoController.update(request, { params })
}

// DELETE /todos/:id - Excluir uma tarefa
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return TodoController.delete(request, { params })
}
