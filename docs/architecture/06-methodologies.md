# Metodologias de Desenvolvimento

## 🔴 Test-Driven Development (TDD)

### O que é TDD?
Escrever testes ANTES da implementação.

### Ciclo Red-Green-Refactor

```
1. 🔴 RED: Escreva um teste que falha
   ↓
2. 🟢 GREEN: Escreva o mínimo de código para passar
   ↓
3. 🔵 REFACTOR: Melhore o código mantendo testes verdes
   ↓
Repeat
```

### Benefícios
- Design emergente (API bem pensada)
- Alta cobertura de testes naturalmente
- Confiança para refatorar
- Documentação viva

## 📋 Conventional Commits

### Formato

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação (sem mudança de código)
- `refactor`: Refatoração (sem feat ou fix)
- `test`: Adicionar/modificar testes
- `chore`: Tarefas de build, configs, etc.
- `perf`: Melhorias de performance
- `ci`: Mudanças em CI/CD

### Exemplos

```bash
feat(auth): add password reset functionality
fix(users): correct email validation regex
docs(readme): update installation instructions
refactor(orders): extract calculation logic to separate class
test(auth): add unit tests for sign-in use case
```

## 🌿 Git Workflow

### Branch Strategy

```
main (produção)
  ↑
  └── develop (desenvolvimento)
       ↑
       ├── feature/add-user-profile
       ├── feature/implement-payment
       ├── fix/email-validation
       └── refactor/auth-module
```

### Workflow Completo

1. **Criar branch:**
```bash
git checkout develop
git pull origin develop
git checkout -b feature/my-feature
```

2. **Desenvolver** seguindo TDD

3. **Commits** seguindo Conventional Commits

4. **Push e PR:**
```bash
git push origin feature/my-feature
# Abrir Pull Request no GitHub
```

5. **CI roda** automaticamente (lint + tests)

6. **Code Review**

7. **Merge** para develop

8. **Deploy** para produção via main

---

**Próximo:** [07-testing-strategy.md](./07-testing-strategy.md)
