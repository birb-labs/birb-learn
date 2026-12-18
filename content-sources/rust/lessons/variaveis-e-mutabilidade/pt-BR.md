---
title: Variáveis e mutabilidade
---

:::text
## Variáveis são imutáveis por padrão

Em Rust, `let` cria uma variável e, a menos que se diga o contrário, **o valor não pode mudar** depois de atribuído:

```rust
fn main() {
    let x = 5;
    println!("x = {x}");
    x = 6; // erro: cannot assign twice to immutable variable
}
```

Isso não é uma restrição arbitrária. Saber que um valor não muda facilita raciocinar sobre o programa e é essencial para o compilador garantir segurança em código concorrente. Quando a mudança é realmente necessária, você a declara explicitamente com `mut`:

```rust
fn main() {
    let mut count = 0;
    count += 1;
    count += 1;
    println!("count = {count}");
}
```

Dentro das chaves de `println!`, `{count}` insere o valor da variável. Para expressões ou formatação mais elaborada, usa-se `{}` com argumentos: `println!("{}", a + b)`.
:::

:::text
## Constantes

`const` declara um valor que **nunca** muda e que é conhecido na compilação. Diferente de `let`, exige a anotação de tipo e o nome é escrito em MAIÚSCULAS com sublinhados:

```rust
const MAX_PLAYERS: u32 = 100;
const SECONDS_PER_DAY: u32 = 60 * 60 * 24;
```

Constantes podem ser declaradas em qualquer escopo, inclusive o global, e a expressão do lado direito é calculada na compilação.

| | `let` | `let mut` | `const` |
|---|---|---|---|
| Pode mudar | Não | Sim | Nunca |
| Tipo obrigatório | Não (inferido) | Não | Sim |
| Escopo global | Não | Não | Sim |
| Valor conhecido na compilação | Não precisa | Não precisa | Obrigatório |
:::

:::text
## Sombreamento (shadowing)

Você pode declarar uma **nova** variável com o mesmo nome de uma anterior. A nova *sombreia* a antiga:

```rust
fn main() {
    let value = "42";
    let value: i32 = value.parse().unwrap();
    let value = value * 2;
    println!("{value}"); // 84
}
```

Aqui o nome `value` passou de texto para número. Isso é diferente de `mut`: com sombreamento é uma variável nova, e por isso **o tipo pode mudar**. Com `mut`, o tipo permanece o mesmo; tentar guardar um texto em uma variável numérica é erro.

O sombreamento vale até o fim do escopo (as chaves em que foi declarado). Fora delas, a variável anterior volta a valer.

<svg viewBox="0 0 760 200" width="100%" role="img" aria-label="Sombreamento cria uma variável nova; a antiga fica inacessível naquele escopo."><defs><marker id="ar-sombreamento" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="30" y="40" width="200" height="52" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="130.0" y="71.0">value: &amp;str  &quot;42&quot;</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="280" y="40" width="200" height="52" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="380.0" y="71.0">value: i32  42</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="530" y="40" width="200" height="52" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="630.0" y="71.0">value: i32  84</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="230" y1="66" x2="280" y2="66" markerEnd="url(#ar-sombreamento)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="255.0" y="58.0">let value = parse</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="480" y1="66" x2="530" y2="66" markerEnd="url(#ar-sombreamento)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="505.0" y="58.0">let value = value * 2</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380" y="145.5">Três variáveis diferentes com o mesmo nome. Só a última é</tspan><tspan x="380" y="164.5">visível no fim.</tspan></text></svg>

*Figura: Sombreamento cria uma variável nova; a antiga fica inacessível naquele escopo.*
:::

:::solved_exercise Imutável ou mutável?
O código abaixo não compila. Corrija-o.

```rust
fn main() {
    let total = 10;
    total = total + 5;
    println!("{total}");
}
```
---resolution---
O erro é atribuir a uma variável imutável. Há duas correções, e a escolha depende da intenção:

**1. Tornar a variável mutável:**

```rust
fn main() {
    let mut total = 10;
    total = total + 5;
    println!("{total}");
}
```

**2. Usar sombreamento**, se não for preciso mutar a mesma variável:

```rust
fn main() {
    let total = 10;
    let total = total + 5;
    println!("{total}");
}
```

Ambas imprimem `15`. Prefira `mut` quando o valor muda ao longo do tempo (um contador em um laço) e sombreamento quando está apenas transformando um valor em etapas.
:::
