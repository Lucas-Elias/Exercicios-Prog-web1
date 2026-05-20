# API de Produtos

API RESTful para gerenciamento de produtos com autenticação JWT.

## Tecnologias

- Node.js + Express
- MongoDB + Mongoose
- JWT (jsonwebtoken) + bcrypt
- Swagger (documentação interativa)

## Como rodar

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Configure o `.env` (veja `.env.example`)
4. Rode: `npm run dev`
5. Acesse: `http://localhost:3000`

## Variáveis de Ambiente (.env)

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/api-produtos
JWT_SECRET=seu_segredo_aqui
PORT=3000
```

## Autenticação

Todas as rotas de escrita precisam do header:

```
Authorization: Bearer <token>
```

O token é obtido nas rotas de registro ou login.

## Endpoints

### Autenticação

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| POST | /api/auth/registrar | Criar conta | Não |
| POST | /api/auth/login | Fazer login | Não |

#### POST /api/auth/registrar

Body:
```json
{
  "nome": "string",
  "email": "string",
  "senha": "string (min 6 caracteres)"
}
```

Resposta (201):
```json
{
  "token": "eyJhbG..."
}
```

#### POST /api/auth/login

Body:
```json
{
  "email": "string",
  "senha": "string"
}
```

Resposta (200):
```json
{
  "token": "eyJhbG..."
}
```

### Produtos

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| GET | /api/produtos | Listar todos | Não |
| GET | /api/produtos/:id | Buscar por ID | Não |
| POST | /api/produtos | Criar produto | Sim |
| PUT | /api/produtos/:id | Atualizar produto | Sim |
| DELETE | /api/produtos/:id | Remover produto | Sim |

#### GET /api/produtos

Query params opcionais:
- `categoria` - Filtrar por categoria (Eletrônicos, Roupas, Alimentos, Livros, Outros)
- `ordem` - Ordenar por `preco`
- `pagina` - Número da página (default: 1)
- `limite` - Itens por página (default: 10)

Resposta (200):
```json
{
  "produtos": [...],
  "total": 47,
  "pagina": 1,
  "paginas": 5
}
```

#### POST /api/produtos (requer auth)

Body:
```json
{
  "nome": "Notebook",
  "preco": 2999.90,
  "categoria": "Eletrônicos",
  "descricao": "Notebook 16GB RAM",
  "estoque": 10
}
```

Resposta (201): produto criado

#### PUT /api/produtos/:id (requer auth)

Resposta (200): produto atualizado

#### DELETE /api/produtos/:id (requer auth)

Resposta (204): sem body

## Documentação Interativa

Acesse `/docs` para a documentação Swagger.

## Status Codes

| Código | Significado |
|--------|-------------|
| 200 | Sucesso |
| 201 | Criado com sucesso |
| 204 | Removido (sem body) |
| 400 | Dados inválidos |
| 401 | Não autorizado |
| 404 | Não encontrado |
| 409 | Registro duplicado |
| 500 | Erro do servidor |
