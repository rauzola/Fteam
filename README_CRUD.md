# FTeam Todo API - CRUD Completo

Este projeto implementa um CRUD completo para gerenciamento de tarefas usando Next.js, Supabase e Swagger para documentação.

## 🚀 Funcionalidades

- ✅ **CRUD Completo**: Criar, Ler, Atualizar e Deletar tarefas
- 📚 **Documentação Swagger**: Interface interativa para testar as APIs
- 🔒 **Validação de Dados**: Validação automática de entrada
- 🎯 **Tipagem TypeScript**: Tipos seguros para todas as operações
- 📊 **Índices de Performance**: Otimização do banco de dados

## 📋 Rotas da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/todos` | Listar todas as tarefas |
| GET | `/api/todos/:id` | Buscar uma tarefa pelo ID |
| POST | `/api/todos` | Criar uma nova tarefa |
| PUT | `/api/todos/:id` | Atualizar uma tarefa existente |
| DELETE | `/api/todos/:id` | Excluir uma tarefa |

## 🛠️ Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase_aqui
```

### 2. Configuração do Supabase

Execute o seguinte SQL no seu projeto Supabase:

```sql
-- Criar a tabela fteamtodo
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
    EXECUTE FUNCTION update_updated_at_column();
```

### 3. Instalar Dependências

```bash
yarn install
```

### 4. Executar o Projeto

```bash
yarn dev
```

## 📖 Como Usar

### Acessar a Documentação Swagger

Acesse `http://localhost:3000/api-docs` para ver a documentação interativa da API.

### Usar o Serviço TodoService

```typescript
import { TodoService } from '@/lib/todoService'

// Listar todas as tarefas
const todos = await TodoService.getAllTodos()

// Criar uma nova tarefa
const newTodo = await TodoService.createTodo({
  title: 'Estudar React',
  description: 'Revisar hooks e componentes',
  priority: 'high',
  due_date: '2024-12-31T23:59:59Z'
})

// Atualizar uma tarefa
const updatedTodo = await TodoService.updateTodo(todoId, {
  completed: true,
  title: 'Tarefa atualizada'
})

// Excluir uma tarefa
await TodoService.deleteTodo(todoId)
```

### Exemplos de Requisições HTTP

#### Criar uma tarefa
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Estudar React",
    "description": "Revisar hooks e componentes",
    "priority": "high",
    "due_date": "2024-12-31T23:59:59Z"
  }'
```

#### Listar todas as tarefas
```bash
curl -X GET http://localhost:3000/api/todos
```

#### Buscar uma tarefa específica
```bash
curl -X GET http://localhost:3000/api/todos/123e4567-e89b-12d3-a456-426614174000
```

#### Atualizar uma tarefa
```bash
curl -X PUT http://localhost:3000/api/todos/123e4567-e89b-12d3-a456-426614174000 \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true,
    "title": "Tarefa atualizada"
  }'
```

#### Excluir uma tarefa
```bash
curl -X DELETE http://localhost:3000/api/todos/123e4567-e89b-12d3-a456-426614174000
```

## 📊 Estrutura da Tabela

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | ID único da tarefa (gerado automaticamente) |
| title | VARCHAR(255) | Título da tarefa (obrigatório) |
| description | TEXT | Descrição da tarefa (opcional) |
| completed | BOOLEAN | Status de conclusão (padrão: false) |
| priority | VARCHAR(20) | Prioridade: low, medium, high (padrão: medium) |
| due_date | TIMESTAMP | Data de vencimento (opcional) |
| created_at | TIMESTAMP | Data de criação (automático) |
| updated_at | TIMESTAMP | Data de atualização (automático) |

## 🔧 Funcionalidades Avançadas

### Filtros Disponíveis

```typescript
// Buscar tarefas por prioridade
const highPriorityTodos = await TodoService.getTodosByPriority('high')

// Buscar tarefas concluídas
const completedTodos = await TodoService.getCompletedTodos()

// Buscar tarefas pendentes
const pendingTodos = await TodoService.getPendingTodos()
```

### Validações

- **Título**: Obrigatório e não pode estar vazio
- **Prioridade**: Deve ser 'low', 'medium' ou 'high'
- **Data de vencimento**: Formato ISO 8601
- **ID**: Deve ser um UUID válido

## 🚨 Tratamento de Erros

A API retorna códigos de status HTTP apropriados:

- `200` - Sucesso
- `201` - Criado com sucesso
- `400` - Dados inválidos
- `404` - Recurso não encontrado
- `500` - Erro interno do servidor

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── api/
│   │   ├── todos/
│   │   │   ├── route.ts          # GET /todos, POST /todos
│   │   │   └── [id]/
│   │   │       └── route.ts      # GET, PUT, DELETE /todos/:id
│   │   └── swagger/
│   │       └── route.ts          # Swagger JSON
│   └── api-docs/
│       └── page.tsx              # Interface Swagger UI
└── lib/
    ├── supabase.ts               # Configuração do Supabase
    └── todoService.ts            # Serviço para usar as APIs
```

## 🎯 Próximos Passos

- [ ] Adicionar autenticação
- [ ] Implementar paginação
- [ ] Adicionar filtros avançados
- [ ] Implementar cache
- [ ] Adicionar testes automatizados

## 📞 Suporte

Para dúvidas ou problemas, entre em contato através do email: contato@fteam.com
