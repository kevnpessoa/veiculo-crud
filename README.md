# Veículo CRUD API

API RESTful para gerenciamento de veículos, construída com NestJS.

## Instalação

```bash
npm install
```

## Comandos

```bash
npm run start:dev   # Inicia em modo watch (http://localhost:3000)
npm run start       # Inicia em modo produção
npm run build       # Compila o projeto
npm test            # Roda os testes unitários
```

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/veiculos` | Listar todos os veículos |
| GET | `/veiculos/:id` | Buscar veículo por ID |
| POST | `/veiculos` | Criar novo veículo |
| PUT | `/veiculos/:id` | Atualizar veículo |
| DELETE | `/veiculos/:id` | Remover veículo |

## Exemplos com cURL

### Criar veículo (POST)

```bash
curl -X POST http://localhost:3000/veiculos \
  -H "Content-Type: application/json" \
  -d '{
    "placa": "ABC-1234",
    "chassi": "9BWZZZ377VT004251",
    "renavam": "00123456789",
    "modelo": "Gol",
    "marca": "Volkswagen",
    "ano": 2023
  }'
```

### Atualizar veículo (PUT)

```bash
curl -X PUT http://localhost:3000/veiculos/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "modelo": "Polo",
    "ano": 2024
  }'
```

### Remover veículo (DELETE)

```bash
curl -X DELETE http://localhost:3000/veiculos/{id}
```
