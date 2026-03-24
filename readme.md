# Projeto Integração de Software <a name="unifaat-frontend-project"></a>

## 📑 Sumário

- [Evidências](#evidencias)
- [Instalação e Execução](#instalacao-e-execucao)
- [Entry point Command](#entry-point-command)
- [Acesse](#acesse)

---

## Evidências <a name="evidencias"></a>

### Webhook — `POST /webhook/payment`

Rota criada em `routes/web.js` e controller em `app/Http/Controllers/PaymentWebhookController.js`.

Teste com curl:
```sh
curl -X POST http://localhost:3000/webhook/payment \
  -H "Content-Type: application/json" \
  -d '{"event": "payment.approved"}'
```

Ao receber o payload, a aplicação exibe no console:
```
Evento recebido: payment.approved
```
A aplicação exibe no console:
```
Evento recebido: payment.approved
```

### Command — `sync`

Command criado em `app/Commands/SyncCommand.js`.

Para executar:
```sh
node _command.js sync
```

Saída esperada:
```
sync executado
```

### Cron Job

Regra configurada no Linux/WSL via `crontab -e`:
```
*/4 * 10-31 * 1-5 /usr/bin/node "/caminho/do/projeto/_command.js" sync
```

- A cada 4 minutos
- Apenas de segunda a sexta
- Do dia 10 até o final do mês

---

## Instalação e Execução <a name="instalacao-e-execucao"></a>
...restante do readme original

# Projeto Integração de Software <a name="unifaat-frontend-project"></a>

## 📑 Sumário

- [Instalação e Execução](#instalacao-e-execucao)
- [Entry point Command](#entry-point-command)
- [Acesse](#acesse)

---

## Instalação e Execução <a name="instalacao-e-execucao"></a>

### Siga os passos abaixo para rodar o projeto via Docker:

1. Clonar o repositório:

   ```sh
   git clone https://github.com/luan-tavares/unifaat-2026-is-bimestre01
   ```

2. Entrar na pasta do projeto:

   ```sh
   cd unifaat-2026-is-bimestre01
   ```

3. Criar o arquivo `.env` na raiz do projeto copiando o `.env.example`:

   ```sh
   cp .env.example .env
   ```

4. Instalar as dependências:

   ```sh
   npm install
   ```

5. Subir a aplicação com Docker Compose:

   ```sh
   docker compose up --build
   ```

---

## Entry point Command <a name="entry-point-command"></a>

Os comandos da aplicação ficam na pasta `app/Commands`.

Cada arquivo dentro dessa pasta representa um comando que pode ser executado pelo entry point de CLI da aplicação.

### Estrutura esperada

```txt
app/
└── Commands/
    └── MeuComando.js
```

### Executando um comando

```sh
node command [comando]
```

### Exemplo

Se existir um arquivo como:

```txt
app/Commands/TesteCommand.js
```

você pode executá-lo com:

```sh
node command TesteCommand
```

---

## Acesse <a name="acesse"></a>

- Servidor nginx: [http://localhost:8080](http://localhost:8080)

---
```