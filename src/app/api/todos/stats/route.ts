import { TodoController } from '@/controllers/todoController'

// OPTIONS /todos/stats - Suporte a CORS preflight
export async function OPTIONS() {
  return TodoController.options()
}

// GET /todos/stats - Obter estatísticas das tarefas
export async function GET() {
  return TodoController.getStats()
}
