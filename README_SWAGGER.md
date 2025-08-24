# Swagger UI - FTeam Todo API

## Configuração Ajustada do Swagger

O Swagger UI foi ajustado para permitir fazer requisições diretamente na interface. As principais mudanças incluem:

### 1. Configurações de CORS

Adicionamos suporte completo a CORS em todas as rotas da API:

- **Headers CORS** configurados no `next.config.ts`
- **Método OPTIONS** implementado em todas as rotas da API
- **Permissões** para todos os métodos HTTP (GET, POST, PUT, DELETE, OPTIONS)

### 2. Interface do Swagger

A página de documentação (`/api-docs`) agora usa:
- **Petstore Swagger UI** (mais estável que o editor)
- **URL local** da especificação do Swagger
- **Interface interativa** para testar as requisições

### 3. Como Usar

1. **Acesse a documentação**: `http://localhost:3000/api-docs`
2. **Teste as requisições**: Use o botão "Try it out" em cada endpoint
3. **Configure os parâmetros**: Preencha os campos necessários
4. **Execute**: Clique em "Execute" para fazer a requisição

### 4. Endpoints Disponíveis

#### GET /api/todos
- **Descrição**: Listar todas as tarefas
- **Parâmetros**: Nenhum
- **Resposta**: Array de tarefas

#### POST /api/todos
- **Descrição**: Criar uma nova tarefa
- **Parâmetros**:
  - `title` (obrigatório): Título da tarefa
  - `description` (opcional): Descrição da tarefa
  - `priority` (opcional): Prioridade (low, medium, high)
  - `due_date` (opcional): Data de vencimento (ISO 8601)

#### GET /api/todos/{id}
- **Descrição**: Buscar uma tarefa pelo ID
- **Parâmetros**:
  - `id` (path): ID único da tarefa (UUID)

#### PUT /api/todos/{id}
- **Descrição**: Atualizar uma tarefa existente
- **Parâmetros**:
  - `id` (path): ID único da tarefa (UUID)
  - `title` (opcional): Novo título
  - `description` (opcional): Nova descrição
  - `completed` (opcional): Status de conclusão
  - `priority` (opcional): Nova prioridade
  - `due_date` (opcional): Nova data de vencimento

#### DELETE /api/todos/{id}
- **Descrição**: Excluir uma tarefa
- **Parâmetros**:
  - `id` (path): ID único da tarefa (UUID)

### 5. Exemplos de Uso

#### Criar uma nova tarefa:
```json
{
  "title": "Estudar React",
  "description": "Revisar hooks e componentes",
  "priority": "high",
  "due_date": "2024-12-31T23:59:59Z"
}
```

#### Atualizar uma tarefa:
```json
{
  "title": "Estudar React - Atualizado",
  "completed": true,
  "priority": "medium"
}
```

### 6. Configuração do Banco de Dados

Certifique-se de que o Supabase está configurado corretamente:

1. **Variáveis de ambiente** no arquivo `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima
   ```

2. **Tabela criada** no Supabase com a estrutura correta

### 7. Solução de Problemas

#### Erro de CORS:
- Verifique se o servidor está rodando
- Confirme que as configurações de CORS estão ativas

#### Erro de conexão com o banco:
- Verifique as variáveis de ambiente
- Confirme se a tabela `fteamtodo` existe

#### Swagger não carrega:
- Verifique se a rota `/api/swagger` está acessível
- Confirme se o JSON está sendo retornado corretamente

### 8. Melhorias Implementadas

- ✅ **CORS configurado** para todas as rotas
- ✅ **Método OPTIONS** implementado
- ✅ **Interface interativa** funcional
- ✅ **Headers corretos** para requisições
- ✅ **Tratamento de erros** melhorado
- ✅ **Documentação completa** dos endpoints

Agora você pode testar todas as funcionalidades da API diretamente no Swagger UI!
