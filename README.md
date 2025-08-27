# FTeam Todo API

> Desenvolvido por Raul_sigoli

Aplicação Next.js (App Router) com API REST para gerenciamento de tarefas (Todos), organizada em camadas de módulos, controllers, services, validators e types, utilizando Supabase como banco de dados. Inclui documentação Swagger-like em `/api/swagger` e página interativa em `/api-docs`.

## Sumário
- Visão Geral
- Arquitetura e Organização
- Executando o Projeto
- Configuração do Banco (Supabase)
- Endpoints REST (com exemplos)
- Validações (DTOs/Pipes)
- Página de Docs Interativa
- Checklist de Requisitos e Onde Está no Código

## Visão Geral
- Runtime: Next.js 15+ (App Router)
- Linguagem: TypeScript
- Banco: Supabase (PostgreSQL + PostgREST)
- Estilo: API routes em `src/app/api/*`

## Arquitetura e Organização
- Módulo Todo: `src/modules/todoModule.ts`
- Controller: `src/controllers/todoController.ts`
- Service (backend): `src/services/todoService.ts`
- Validator: `src/lib/validators/todoValidator.ts`
- Tipos/DTOs: `src/types/todo.ts`
- Rotas API:
  - Coleção: `src/app/api/todos/route.ts`
  - Item: `src/app/api/todos/[id]/route.ts`
  - Estatísticas: `src/app/api/todos/stats/route.ts`
- Swagger JSON: `src/app/api/swagger/route.ts`
- Docs UI: `src/app/api-docs/page.tsx`
- Cliente Supabase: `src/lib/supabase.ts`

## Executando o Projeto
1. Instale dependências:
```bash
npm install
```
2. Crie `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima
```
3. Rode o projeto:
```bash
npm run dev
```
4. Acesse:
- API: `http://localhost:3000/api/todos`
- Docs interativa: `http://localhost:3000/api-docs`

## Configuração do Banco (Supabase)
Execute no SQL Editor do Supabase:
```sql
-- Tabela
CREATE TABLE fteamtodo (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low','medium','high')),
  due_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
-- Índices
CREATE INDEX idx_fteamtodo_completed ON fteamtodo(completed);
CREATE INDEX idx_fteamtodo_priority ON fteamtodo(priority);
CREATE INDEX idx_fteamtodo_created_at ON fteamtodo(created_at);
-- Trigger de updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column() RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END; $$ language 'plpgsql';
CREATE TRIGGER update_fteamtodo_updated_at BEFORE UPDATE ON fteamtodo FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

## Endpoints REST
Base path: `/api`

- GET `/todos` — Listar tarefas
- GET `/todos/:id` — Buscar por ID
- POST `/todos` — Criar tarefa
- PUT `/todos/:id` — Atualizar tarefa
- DELETE `/todos/:id` — Excluir tarefa

Implementações:
- Coleção: `src/app/api/todos/route.ts`
- Item: `src/app/api/todos/[id]/route.ts`
- Controlador: `src/controllers/todoController.ts`
- Serviço: `src/services/todoService.ts`

### Exemplos de Requisição
- GET todas:
```bash
curl -X GET http://localhost:3000/api/todos
```
- GET por ID:
```bash
curl -X GET http://localhost:3000/api/todos/123e4567-e89b-12d3-a456-426614174000
```
- POST criar:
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
- PUT atualizar:
```bash
curl -X PUT http://localhost:3000/api/todos/123e4567-e89b-12d3-a456-426614174000 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Estudar React - Atualizado",
    "completed": true,
    "priority": "medium"
  }'
```
- DELETE excluir:
```bash
curl -X DELETE http://localhost:3000/api/todos/123e4567-e89b-12d3-a456-426614174000
```

## Validações (DTOs/Pipes)
- Tipos/DTOs: `src/types/todo.ts`
  - `CreateTodoRequest`, `UpdateTodoRequest`, `TodoFilters`, `PaginationOptions`
- Validator: `src/lib/validators/todoValidator.ts`
  - `validateCreate` (title obrigatório, limites de tamanho, prioridade válida, due_date válida)
  - `validateUpdate` (campos opcionais, validações equivalentes)
  - `validateId` (UUID v4)
  - `validateFilters` (status, priority, datas, search)
- Uso no Service: `src/services/todoService.ts` antes de operações no Supabase

Exemplo (criação) — `TodoService.create` chama `TodoValidator.validateCreate` e só insere se `isValid=true`.

## Página de Documentação
- Swagger JSON: `GET /api/swagger` (`src/app/api/swagger/route.ts`)
- UI interativa: `/api-docs` (`src/app/api-docs/page.tsx`) com botões para testar GET/POST/PUT/DELETE.

## Checklist de Requisitos
- [x] Endpoints obrigatórios implementados
  - GET `/todos`: `src/app/api/todos/route.ts`
  - GET `/todos/:id`: `src/app/api/todos/[id]/route.ts`
  - POST `/todos`: `src/app/api/todos/route.ts`
  - PUT `/todos/:id`: `src/app/api/todos/[id]/route.ts`
  - DELETE `/todos/:id`: `src/app/api/todos/[id]/route.ts`
- [x] Estrutura organizada com modules, controllers e services
  - Module: `src/modules/todoModule.ts`
  - Controller: `src/controllers/todoController.ts`
  - Service: `src/services/todoService.ts`
- [x] Validação básica dos dados de entrada (DTOs e Pipes)
  - DTOs/Types: `src/types/todo.ts`
  - Validators: `src/lib/validators/todoValidator.ts`
  - Aplicado no service/controller
- [x] Banco de dados (opcional) configurado
  - Supabase: `src/lib/supabase.ts`
  - Tabela: `fteamtodo` (script acima)
- [x] Código legível, modular e bem estruturado
  - Camadas separadas, tipagem explícita, tratamento de erros com `ApiResponse<T>`
- [x] Boa utilização do Node.js/Next.js API Routes
  - App Router (`route.ts`) com `NextRequest`/`NextResponse`, CORS `OPTIONS`
- [x] Implementação correta dos endpoints e validações
  - Controllers delegam para Services com validação prévia

## Créditos e Propósito
- Autor: Raul_sigoli
- Empresa: FTeam (fteam)
- Propósito: Projeto de desafio técnico para candidatura a vaga de emprego na FTeam.

## Notas de Design
- Paginação, ordenação e filtros em `GET /api/todos` via query params (`page`, `limit`, `sort_by`, `sort_order`, `status`, `priority`, `due_date_from`, `due_date_to`, `search`).
- Respostas padronizadas: `ApiResponse<T>` com `success`, `data`, `message`, `error`, `pagination`.
- CORS básico exposto via `OPTIONS` nas rotas.
