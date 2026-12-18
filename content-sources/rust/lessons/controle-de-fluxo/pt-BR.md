---
title: Controle de fluxo
---

:::text
## if é uma expressão

A condição de um `if` **precisa ser `bool`**, sem parênteses obrigatórios:

```rust
fn main() {
    let number = 7;
    if number % 2 == 0 {
        println!("even");
    } else if number % 3 == 0 {
        println!("multiple of three");
    } else {
        println!("other");
    }
}
```

Como `if` é uma expressão, pode ser usado em atribuições. Todos os ramos devem ter o **mesmo tipo**:

```rust
let label = if number > 5 { "big" } else { "small" };
```
:::

:::text
## Laços: loop, while e for

**`loop`** repete para sempre até um `break`, e `break` pode devolver um valor:

```rust
fn main() {
    let mut counter = 0;
    let result = loop {
        counter += 1;
        if counter == 10 {
            break counter * 2;
        }
    };
    println!("{result}"); // 20
}
```

**`while`** repete enquanto a condição for verdadeira:

```rust
let mut n = 3;
while n > 0 {
    println!("{n}");
    n -= 1;
}
```

**`for`** percorre qualquer coisa iterável. É o laço mais usado em Rust e o mais seguro, pois não há índice para errar:

```rust
for i in 0..5 {          // 0, 1, 2, 3, 4  (o fim é exclusivo)
    println!("{i}");
}
for i in (1..=3).rev() { // 3, 2, 1  (=3 inclui o fim)
    println!("{i}");
}
let names = ["Ana", "Bia", "Caio"];
for name in names {
    println!("{name}");
}
```

Use `continue` para pular para a próxima volta e `break` para sair. Com **rótulos** (`'outer: for ...`), `break 'outer` sai de laços aninhados.

<svg viewBox="0 0 620 210" width="100%" role="img" aria-label="Como um for sobre um intervalo se comporta: repete o corpo até acabarem os valores."><defs><marker id="ar-fluxo_for" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M185.0 55.0L225.0 55.0" markerEnd="url(#ar-fluxo_for)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M395.0 55.0L435.0 55.0" markerEnd="url(#ar-fluxo_for)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="415.0" y="49.0">sim</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M310.0 95.0L310.0 127.0" markerEnd="url(#ar-fluxo_for)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="start"><tspan x="320.0" y="115.0">não</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="35.0" y="27.0" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="60.0">Começa em 0</tspan></text><polygon fill="currentColor" fillOpacity="0.06" stroke="#2a9bc0" strokeWidth="2" points="310.0,15.0 395.0,55.0 310.0,95.0 225.0,55.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="310.0" y="41.0">Ainda há</tspan><tspan x="310.0" y="60.0">valor no</tspan><tspan x="310.0" y="79.0">intervalo?</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="435.0" y="27.0" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="510.0" y="50.5">Executa o corpo</tspan><tspan x="510.0" y="69.5">com o valor</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="235.0" y="127.0" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="310.0" y="160.0">Fim do laço</tspan></text></svg>

*Figura: Como um for sobre um intervalo se comporta: repete o corpo até acabarem os valores.*
:::

:::text
## Escolhendo o laço

| Situação | Laço recomendado |
|---|---|
| Percorrer uma coleção ou intervalo | `for` |
| Repetir até uma condição mudar | `while` |
| Repetir até algo acontecer dentro do corpo, ou devolver um valor | `loop` |
| Tentar de novo após uma falha | `loop` com `break` |
:::

:::solved_exercise Soma dos múltiplos
Escreva um programa que some todos os números de 1 a 100 que sejam múltiplos de 3 ou de 5.
---resolution---
```rust
fn main() {
    let mut sum = 0;
    for n in 1..=100 {
        if n % 3 == 0 || n % 5 == 0 {
            sum += n;
        }
    }
    println!("{sum}");
}
```

`1..=100` inclui o 100. O operador `||` é o "ou" lógico. O resultado é **2418**.

Quando você conhecer os iteradores, o mesmo cálculo cabe em uma linha: `(1..=100).filter(|n| n % 3 == 0 || n % 5 == 0).sum::<i32>()`.
:::
