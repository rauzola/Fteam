'use client'

import { useEffect, useState } from 'react'

export default function ApiDocs() {
  const [swaggerSpec, setSwaggerSpec] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSwaggerSpec = async () => {
      try {
        const response = await fetch('/api/swagger')
        const spec = await response.json()
        setSwaggerSpec(spec)
      } catch (error) {
        console.error('Erro ao carregar especificação do Swagger:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSwaggerSpec()
  }, [])

  const handleTestRequest = async (method: string, path: string, body?: Record<string, unknown>) => {
    try {
      const url = `${window.location.origin}${path}`
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
      }

      if (body && method !== 'GET') {
        options.body = JSON.stringify(body)
      }

      const response = await fetch(url, options)
      const data = await response.json()

      return {
        status: response.status,
        data,
        headers: Object.fromEntries(response.headers.entries())
      }
    } catch (error) {
      return {
        status: 500,
        data: { error: 'Erro na requisição', details: String(error) },
        headers: {}
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando documentação da API...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            FTeam Todo API - Documentação
          </h1>
          <p className="text-gray-600">
            Documentação interativa da API para gerenciamento de tarefas
          </p>
        </div>

        {swaggerSpec && (
          <div className="space-y-6">
            {/* GET /api/todos */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">GET</span>
                <h3 className="text-lg font-semibold">/api/todos</h3>
              </div>
              <p className="text-gray-600 mb-4">Listar todas as tarefas</p>
              <button
                onClick={async () => {
                  const result = await handleTestRequest('GET', '/api/todos')
                  alert(`Status: ${result.status}\n\nResposta: ${JSON.stringify(result.data, null, 2)}`)
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
              >
                Testar Requisição
              </button>
            </div>

            {/* POST /api/todos */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">POST</span>
                <h3 className="text-lg font-semibold">/api/todos</h3>
              </div>
              <p className="text-gray-600 mb-4">Criar uma nova tarefa</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Título *</label>
                  <input
                    type="text"
                    id="title"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: Estudar React"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                  <textarea
                    id="description"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: Revisar hooks e componentes"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prioridade</label>
                  <select
                    id="priority"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Baixa</option>
                    <option value="medium" selected>Média</option>
                    <option value="high">Alta</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Data de Vencimento</label>
                  <input
                    type="datetime-local"
                    id="due_date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  onClick={async () => {
                    const title = (document.getElementById('title') as HTMLInputElement).value
                    if (!title) {
                      alert('Título é obrigatório!')
                      return
                    }

                    const body = {
                      title,
                      description: (document.getElementById('description') as HTMLTextAreaElement).value || undefined,
                      priority: (document.getElementById('priority') as HTMLSelectElement).value,
                      due_date: (document.getElementById('due_date') as HTMLInputElement).value || undefined
                    }

                    const result = await handleTestRequest('POST', '/api/todos', body)
                    alert(`Status: ${result.status}\n\nResposta: ${JSON.stringify(result.data, null, 2)}`)
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
                >
                  Criar Tarefa
                </button>
              </div>
            </div>

            {/* GET /api/todos/{id} */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">GET</span>
                <h3 className="text-lg font-semibold">/api/todos/{'{id}'}</h3>
              </div>
              <p className="text-gray-600 mb-4">Buscar uma tarefa pelo ID</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="get_id"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="ID da tarefa (UUID)"
                />
                <button
                  onClick={async () => {
                    const id = (document.getElementById('get_id') as HTMLInputElement).value
                    if (!id) {
                      alert('ID é obrigatório!')
                      return
                    }

                    const result = await handleTestRequest('GET', `/api/todos/${id}`)
                    alert(`Status: ${result.status}\n\nResposta: ${JSON.stringify(result.data, null, 2)}`)
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Buscar
                </button>
              </div>
            </div>

            {/* PUT /api/todos/{id} */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm font-medium">PUT</span>
                <h3 className="text-lg font-semibold">/api/todos/{'{id}'}</h3>
              </div>
              <p className="text-gray-600 mb-4">Atualizar uma tarefa existente</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ID da Tarefa *</label>
                  <input
                    type="text"
                    id="put_id"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="ID da tarefa (UUID)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Novo Título</label>
                  <input
                    type="text"
                    id="put_title"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: Título atualizado"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nova Descrição</label>
                  <textarea
                    id="put_description"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: Descrição atualizada"
                    rows={3}
                  />
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      id="put_completed"
                      className="mr-2"
                    />
                    <span className="text-sm font-medium text-gray-700">Concluída</span>
                  </label>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nova Prioridade</label>
                    <select
                      id="put_priority"
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Manter atual</option>
                      <option value="low">Baixa</option>
                      <option value="medium">Média</option>
                      <option value="high">Alta</option>
                    </select>
                  </div>
                </div>
                <button
                  onClick={async () => {
                    const id = (document.getElementById('put_id') as HTMLInputElement).value
                    if (!id) {
                      alert('ID é obrigatório!')
                      return
                    }

                                         const body: Record<string, unknown> = {}
                    const title = (document.getElementById('put_title') as HTMLInputElement).value
                    const description = (document.getElementById('put_description') as HTMLTextAreaElement).value
                    const completed = (document.getElementById('put_completed') as HTMLInputElement).checked
                    const priority = (document.getElementById('put_priority') as HTMLSelectElement).value

                    if (title) body.title = title
                    if (description) body.description = description
                    body.completed = completed
                    if (priority) body.priority = priority

                    const result = await handleTestRequest('PUT', `/api/todos/${id}`, body)
                    alert(`Status: ${result.status}\n\nResposta: ${JSON.stringify(result.data, null, 2)}`)
                  }}
                  className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition-colors"
                >
                  Atualizar Tarefa
                </button>
              </div>
            </div>

            {/* DELETE /api/todos/{id} */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">DELETE</span>
                <h3 className="text-lg font-semibold">/api/todos/{'{id}'}</h3>
              </div>
              <p className="text-gray-600 mb-4">Excluir uma tarefa</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="delete_id"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="ID da tarefa (UUID)"
                />
                <button
                  onClick={async () => {
                    const id = (document.getElementById('delete_id') as HTMLInputElement).value
                    if (!id) {
                      alert('ID é obrigatório!')
                      return
                    }

                    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) {
                      return
                    }

                    const result = await handleTestRequest('DELETE', `/api/todos/${id}`)
                    alert(`Status: ${result.status}\n\nResposta: ${JSON.stringify(result.data, null, 2)}`)
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                >
                  Excluir Tarefa
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Como usar a API
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">1. Configuração do Supabase</h3>
              <p className="text-gray-600 mb-2">
                Crie um arquivo <code className="bg-gray-100 px-2 py-1 rounded">.env.local</code> na raiz do projeto:
              </p>
              <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase_aqui`}
              </pre>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-2">2. Executar o SQL no Supabase</h3>
              <p className="text-gray-600 mb-2">
                Execute o seguinte SQL no seu projeto Supabase:
              </p>
              <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`-- Criar a tabela fteamtodo
CREATE TABLE fteamtodo (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  due_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices para melhorar performance
CREATE INDEX idx_fteamtodo_completed ON fteamtodo(completed);
CREATE INDEX idx_fteamtodo_priority ON fteamtodo(priority);
CREATE INDEX idx_fteamtodo_created_at ON fteamtodo(created_at);

-- Função para atualizar automaticamente o updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para atualizar updated_at automaticamente
CREATE TRIGGER update_fteamtodo_updated_at 
    BEFORE UPDATE ON fteamtodo 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();`}
              </pre>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-2">3. Rotas disponíveis</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li><strong>GET /api/todos</strong> - Listar todas as tarefas</li>
                <li><strong>GET /api/todos/:id</strong> - Buscar uma tarefa pelo ID</li>
                <li><strong>POST /api/todos</strong> - Criar uma nova tarefa</li>
                <li><strong>PUT /api/todos/:id</strong> - Atualizar uma tarefa existente</li>
                <li><strong>DELETE /api/todos/:id</strong> - Excluir uma tarefa</li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-2">4. Exemplo de uso</h3>
              <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`// Criar uma nova tarefa
const response = await fetch('/api/todos', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: 'Estudar React',
    description: 'Revisar hooks e componentes',
    priority: 'high',
    due_date: '2024-12-31T23:59:59Z'
  })
});

const todo = await response.json();`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
