# React - Anotações de Aprendizado

## Renderizar um Componente

### Regra Importante: Nomes em PascalCase

Ao renderizar um componente (função JavaScript), **a primeira letra DEVE ser maiúscula**. Esta convenção é chamada de **PascalCase** e é essencial para o React diferenciar componentes de elementos HTML padrão.

### Por quê?

- React diferencia componentes (PascalCase) de tags HTML (lowercase)
- `<App />` é reconhecido como um componente
- `<app />` seria tratado como uma tag HTML desconhecida

### Exemplo Prático

```jsx
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App /> {/* ✓ Correto - Componente com letra maiúscula */}
  </StrictMode>,
);
```

## Estado (State)

State armazena dados que podem mudar. Use state quando o dado:

- Afeta o que é renderizado na tela
- Pode ser alterado pelo usuário (inputs, cliques, etc)

### Quando Criar

✓ Valores de inputs, contadores, abas ativas  
✗ Dados que nunca mudam ou vêm de props

### Exemplo

```jsx
import { useState } from "react";

export default function Contador() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Contagem: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </div>
  );
}
```

**Sintaxe**: `const [valor, setValor] = useState(inicial)`
