# Dicas e Referências

## 💡 Dicas Finais

### 1. Comece pelo Domínio
Sempre implemente nesta ordem:
```
Domain → Application → Infrastructure → Presentation
```

### 2. Teste Primeiro (TDD)
Escreva o teste antes da implementação. Isso ajuda a pensar na API.

### 3. Domain Puro
ZERO dependências externas no domain layer. Sem exceções.

### 4. Use Interfaces
Sempre injete via interfaces usando tokens, nunca classes concretas.

### 5. Eventos para Desacoplamento
Use eventos em vez de chamadas diretas entre módulos.

### 6. Value Objects
Use-os para validação e type safety. Evitam primitive obsession.

### 7. Classes Pequenas
É melhor muitas classes pequenas que uma classe grande.

### 8. Documente Decisões
Use ADRs (Architecture Decision Records) para decisões importantes.

## 🚀 Próximos Passos

Após implementar a arquitetura base:

### 1. Observabilidade
- Logs estruturados (Winston, Pino)
- Métricas (Prometheus)
- Tracing (OpenTelemetry)

### 2. Cache
- Redis para cache distribuído
- Cache em memória para dados quentes

### 3. Rate Limiting
- Proteger APIs contra abuso
- ThrottlerModule do NestJS

### 4. CQRS (opcional)
- Separar comandos (write) de queries (read)
- Event Sourcing para auditoria completa

### 5. API Versioning
- Versionamento de endpoints
- Backward compatibility

### 6. Feature Flags
- Deploy contínuo com flags
- A/B testing

## 📚 Referências

### Livros
- [Clean Architecture - Robert C. Martin](https://www.amazon.com/Clean-Architecture-Craftsmans-Software-Structure/dp/0134494164)
- [Domain-Driven Design - Eric Evans](https://www.domainlanguage.com/ddd/)
- [Implementing Domain-Driven Design - Vaughn Vernon](https://www.amazon.com/Implementing-Domain-Driven-Design-Vaughn-Vernon/dp/0321834577)

### Artigos
- [The Clean Architecture - Uncle Bob](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Conventional Commits](https://www.conventionalcommits.org/)

### Documentação
- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

## 🏆 Lições Aprendidas

1. **Não tenha pressa:** Arquitetura bem feita economiza tempo no longo prazo
2. **Refatore com frequência:** Mantenha o código limpo sempre
3. **Testes são investimento:** Não são custo, são economia
4. **Convenções importam:** Facilita muito o trabalho em equipe
5. **Documente o porquê:** O código mostra o "o quê", documente o "por quê"

---

**Fim do guia** - Voltar ao [README.md](./README.md)
