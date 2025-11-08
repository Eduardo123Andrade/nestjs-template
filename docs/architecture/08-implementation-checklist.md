# Checklist de Implementação

Use este checklist ao implementar uma nova feature.

## 📋 Planejamento

- [ ] Definir casos de uso (Use Cases)
- [ ] Identificar entidades do domínio
- [ ] Identificar value objects
- [ ] Definir eventos de domínio (se necessário)
- [ ] Mapear integrações externas

## 🎯 Domain Layer

- [ ] Criar entidades com factory methods
  - [ ] `create()` para criação
  - [ ] `fromPersisted()` para hidratação
  - [ ] `toPersistence()` para persistência
- [ ] Criar value objects imutáveis
- [ ] Definir interfaces de repositórios
- [ ] Definir interfaces de serviços
- [ ] Criar erros de domínio
- [ ] ✅ Testes unitários das entities
- [ ] ✅ Testes unitários dos value objects

## 📦 Application Layer

- [ ] Criar use cases (1 por operação)
- [ ] Injetar dependências via interfaces
- [ ] Implementar lógica de orquestração
- [ ] Emitir eventos (se necessário)
- [ ] ✅ Testes unitários dos use cases

## 🔧 Infrastructure Layer

- [ ] Implementar repositories
- [ ] Implementar services
- [ ] Configurar ORM/Database
- [ ] ✅ Testes de integração dos repositories
- [ ] ✅ Testes de integração dos services

## 🌐 Presentation Layer

- [ ] Criar controller
- [ ] Criar DTOs de entrada com validações
- [ ] Criar DTOs de saída
- [ ] Documentar com Swagger decorators
- [ ] ✅ Testes unitários do controller
- [ ] ✅ Testes E2E

## 📦 Module Configuration

- [ ] Criar {Feature}Module
- [ ] Registrar providers com tokens
- [ ] Exportar o que for necessário
- [ ] Importar módulos necessários
- [ ] Adicionar ao AppModule

## 🎪 Event Listeners (se necessário)

- [ ] Criar event classes
- [ ] Adicionar ao EventName enum
- [ ] Criar listeners
- [ ] Registrar listeners no module
- [ ] ✅ Testes dos listeners

## ✅ Quality Assurance

- [ ] Todos os testes passando
- [ ] Cobertura de testes > 80%
- [ ] ESLint sem erros
- [ ] Prettier aplicado
- [ ] Commits seguem Conventional Commits
- [ ] PR criado com descrição clara
- [ ] Code review aprovado
- [ ] CI/CD passando

---

**Próximo:** [09-solid-principles.md](./09-solid-principles.md)
