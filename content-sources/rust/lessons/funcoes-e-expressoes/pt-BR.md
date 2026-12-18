---
title: Funções e expressões
---

:::text
## Declarando funções

Funções usam `fn`, nomes em `snake_case`, e **os tipos dos parâmetros e do retorno são obrigatórios** na assinatura:

```rust
fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn greet(name: &str) {
    println!("Hello, {name}!");
}

fn main() {
    let total = add(2, 3);
    greet("Ferris");
    println!("{total}");
}
```

A ordem em que as funções aparecem no arquivo não importa. Funções sem `->` retornam o tipo **unitário** `()`, o "nada" de Rust.
:::

:::text
## Instruções e expressões

Esta é uma das ideias mais importantes para ler código Rust:

- **Instrução** executa algo e **não produz valor**. `let y = 6;` é uma instrução.
- **Expressão** é avaliada e **produz um valor**. `5 + 1`, uma chamada de função, um bloco `{ ... }` e um `if` são expressões.

O detalhe fundamental é o ponto e vírgula. **Sem `;` no final, a linha é uma expressão e seu valor é devolvido.** Com `;`, vira instrução e o valor é descartado.

```rust
fn main() {
    let y = {
        let x = 3;
        x + 1      // sem ponto e vírgula: é o valor do bloco
    };
    println!("{y}"); // 4
}
```

Por isso a função `add` acima retorna `a + b` sem `return`. A palavra `return` existe e é usada para **saídas antecipadas**:

```rust
fn sign(n: i32) -> &'static str {
    if n < 0 {
        return "negative";
    }
    if n == 0 { "zero" } else { "positive" }
}
```
:::

:::text
## O erro clássico do ponto e vírgula

```rust
fn plus_one(x: i32) -> i32 {
    x + 1;   // erro: mismatched types
}
```

Com o `;`, o corpo termina em uma instrução e a função devolve `()`, mas a assinatura promete `i32`. O compilador aponta exatamente isso e sugere remover o ponto e vírgula.

<svg viewBox="0 0 760 190" width="100%" role="img" aria-label="Sem ponto e vírgula o bloco devolve o valor; com ele, devolve ()."><defs><marker id="ar-expressao_vs_instrucao" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="30" y="30" width="330" height="60" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="195.0" y="65.0">fn f() -&gt; i32 &#123; x + 1 &#125;</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="360" y1="60" x2="420" y2="60" markerEnd="url(#ar-expressao_vs_instrucao)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="430" y="30" width="300" height="60" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="580.0" y="65.0">devolve o valor de x + 1</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="30" y="110" width="330" height="60" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="195.0" y="145.0">fn f() -&gt; i32 &#123; x + 1; &#125;</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="360" y1="140" x2="420" y2="140" markerEnd="url(#ar-expressao_vs_instrucao)"/><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="430" y="110" width="300" height="60" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="580.0" y="145.0">devolve () : erro de tipos</tspan></text></svg>

*Figura: Sem ponto e vírgula o bloco devolve o valor; com ele, devolve ().*
:::

:::solved_exercise Retorno implícito
Qual é o valor impresso?

```rust
fn double(n: i32) -> i32 {
    n * 2
}

fn main() {
    let a = double(double(3));
    println!("{a}");
}
```
---resolution---
Avaliação de dentro para fora: `double(3)` vale `6`, depois `double(6)` vale `12`. Cada chamada é uma expressão cujo valor é a última expressão do corpo (`n * 2`, sem ponto e vírgula).

Resposta: `12`.
:::
