# WARP.md

Este arquivo fornece orientações para o WARP (warp.dev) ao trabalhar com código neste repositório.

## Visão Geral do Projeto

Esta é uma aplicação NestJS TypeScript usando Drizzle ORM com banco de dados SQLite. O projeto segue padrões de arquitetura NestJS padrão com uma estrutura simples de módulo de autenticação.

## Comandos Comuns de Desenvolvimento

### Gerenciamento de Pacotes
Este projeto usa **pnpm** como gerenciador de pacotes:
```bash
pnpm install
```

### Fluxo de Desenvolvimento
```bash
# Iniciar servidor de desenvolvimento com hot reload
pnpm run start:dev

# Iniciar em modo debug
pnpm run start:debug

# Build para produção
pnpm run build

# Iniciar build de produção
pnpm run start:prod
```

### Testes
```bash
# Executar testes unitários
pnpm run test

# Executar testes em modo watch
pnpm run test:watch

# Executar testes e2e
pnpm run test:e2e

# Gerar relatório de cobertura de testes
pnpm run test:cov

# Debug de testes
pnpm run test:debug
```

### Qualidade de Código
```bash
# Formatar código com Prettier
pnpm run format

# Lint e corrigir código com ESLint
pnpm run lint
```

### Operações de Banco de Dados
```bash
# Gerar migrações do banco (após mudanças no schema)
npx drizzle-kit generate

# Aplicar mudanças do schema diretamente no banco
npx drizzle-kit push

# Abrir Drizzle Studio (interface gráfica do banco)
npx drizzle-kit studio
```

## Visão Geral da Arquitetura

### Estrutura da Aplicação
- **Ponto de Entrada**: `src/main.ts` - Bootstrap da aplicação na porta 3000 (configurável via env PORT)
- **Módulo Raiz**: `src/app.module.ts` - Módulo principal da aplicação com controllers básicos de app e auth
- **Banco de Dados**: SQLite com configuração Drizzle ORM

### Camada de Banco de Dados
- **ORM**: Drizzle ORM com driver better-sqlite3
- **Schema**: Definido em `src/db/schema.ts`
- **Conexão**: Configurada em `src/db/db.ts` usando arquivo SQLite local (`db.sqlite`)
- **Migrações**: Geradas no diretório `./drizzle/`
- **Configuração**: `drizzle.config.ts` aponta para o banco SQLite

### Schema Atual
- Tabela `users` com `id` (chave primária auto-incremento) e `username` (texto, não nulo)

### Estrutura de Módulos
- **App Module**: Controller básico com endpoint "Hello World!"
- **Auth Module**: Módulo de autenticação esqueleto (controller e service atualmente vazios)

### Configuração de Testes
- **Testes Unitários**: Jest com suporte TypeScript, testes localizados em `src/` com extensão `.spec.ts`
- **Testes E2E**: Localizados no diretório `test/` com extensão `.e2e-spec.ts`
- **Cobertura**: Gerada no diretório `./coverage/`

## Diretrizes de Desenvolvimento

### Desenvolvimento de Banco de Dados
- Mudanças no schema devem ser feitas em `src/db/schema.ts`
- Sempre gere migrações após mudanças no schema usando `npx drizzle-kit generate`
- Use a instância de conexão do banco de `src/db/db.ts`

### Estratégia de Testes
- Testes unitários devem estar co-localizados com arquivos fonte usando sufixo `.spec.ts`
- Testes E2E ficam no diretório `test/`
- Use a configuração de teste existente em `test/app.e2e-spec.ts` como template

### Desenvolvimento de Módulos
- Siga padrões NestJS: Controllers lidam com requisições HTTP, Services contêm lógica de negócio
- Use injeção de dependência para services
- Registre novos módulos em `src/app.module.ts`

### Padrões de Código
- TypeScript com configurações strict habilitadas
- ESLint e Prettier configurados para qualidade e formatação de código
- Use decorators para recursos NestJS (controllers, services, etc.)
