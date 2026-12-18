---
title: Iteradores
---

:::text
## O que é um iterador

Um **iterador** produz uma sequência de valores, um de cada vez. Qualquer tipo que implemente o trait `Iterator` (basicamente o método `next`, que devolve `Option<Item>`) pode ser usado em um `for` e ganha dezenas de métodos prontos:

```rust
fn main() {
    let v = vec![1, 2, 3];
    let mut it = v.iter();
    println!("{:?}", it.next()); // Some(1)
    println!("{:?}", it.next()); // Some(2)
    println!("{:?}", it.next()); // Some(3)
    println!("{:?}", it.next()); // None
}
```

Existem três formas de obter um iterador de uma coleção:

| Método | Itera sobre | Posse |
|---|---|---|
| `iter()` | `&T` | Empresta |
| `iter_mut()` | `&mut T` | Empresta mutável |
| `into_iter()` | `T` | Consome a coleção |

**Iteradores são preguiçosos**: criar uma cadeia de adaptadores não faz nenhum trabalho até que algo consuma o resultado.
:::

:::text
## Adaptadores e consumidores

**Adaptadores** transformam um iterador em outro (e são preguiçosos). **Consumidores** produzem um resultado final e executam a cadeia.

| Adaptadores | Consumidores |
|---|---|
| `map(f)` transforma cada item | `collect()` reúne em uma coleção |
| `filter(p)` mantém os que passam | `sum()`, `product()` |
| `enumerate()` junta o índice | `count()`, `last()` |
| `zip(outro)` forma pares | `min()`, `max()` |
| `take(n)`, `skip(n)` | `fold(inicial, f)` |
| `chain(outro)` concatena | `any(p)`, `all(p)`, `find(p)` |
| `rev()` inverte | `for_each(f)` |
| `flat_map(f)` achata | `position(p)` |

```rust
fn main() {
    let numbers = vec![1, 2, 3, 4, 5, 6];

    let result: Vec<i32> = numbers
        .iter()
        .filter(|n| **n % 2 == 0)
        .map(|n| n * n)
        .collect();
    println!("{:?}", result);             // [4, 16, 36]

    let total: i32 = numbers.iter().sum();
    println!("{total}");                  // 21

    let first_big = numbers.iter().find(|n| **n > 4);
    println!("{:?}", first_big);          // Some(5)
}
```

<svg viewBox="0 0 870 100" width="100%" role="img" aria-label="Um pipeline de iteradores: nada executa até o consumidor pedir os valores."><defs><marker id="ar-pipeline_iterador" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M160.0 50.0L200.0 50.0" markerEnd="url(#ar-pipeline_iterador)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M330.0 50.0L370.0 50.0" markerEnd="url(#ar-pipeline_iterador)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M500.0 50.0L540.0 50.0" markerEnd="url(#ar-pipeline_iterador)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M670.0 50.0L710.0 50.0" markerEnd="url(#ar-pipeline_iterador)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="30.0" y="22.0" width="130" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="95.0" y="55.0">1,2,3,4,5,6</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="200.0" y="22.0" width="130" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="265.0" y="55.0">filter: pares</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="370.0" y="22.0" width="130" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="435.0" y="55.0">map: quadrado</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="540.0" y="22.0" width="130" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="605.0" y="55.0">collect</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="710.0" y="22.0" width="130" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="775.0" y="55.0">[4, 16, 36]</tspan></text></svg>

*Figura: Um pipeline de iteradores: nada executa até o consumidor pedir os valores.*
:::

:::text
## Mais exemplos úteis

```rust
fn main() {
    let words = ["apple", "kiwi", "banana"];

    for (i, w) in words.iter().enumerate() {
        println!("{i}: {w}");
    }

    let lengths: Vec<usize> = words.iter().map(|w| w.len()).collect();
    println!("{:?}", lengths);            // [5, 4, 6]

    let longest = words.iter().max_by_key(|w| w.len());
    println!("{:?}", longest);            // Some("banana")

    let product = (1..=5).fold(1, |acc, x| acc * x);
    println!("{product}");                // 120

    let text: String = words.iter().map(|w| w.to_uppercase()).collect::<Vec<_>>().join("-");
    println!("{text}");                   // APPLE-KIWI-BANANA
}
```

`collect` precisa saber o tipo de destino: anote a variável (`Vec<i32>`) ou use *turbofish* (`collect::<Vec<_>>()`). Ele também reúne em `HashMap`, `String` e até em `Result<Vec<T>, E>` (falhando no primeiro erro).

Em Rust, iteradores são **abstração de custo zero**: um encadeamento de `map` e `filter` costuma gerar código tão rápido quanto o laço escrito à mão.
:::

:::solved_exercise Soma dos quadrados ímpares
Calcule a soma dos quadrados dos números ímpares de 1 a 10.
---resolution---
```rust
fn main() {
    let total: u32 = (1..=10)
        .filter(|n| n % 2 == 1)
        .map(|n| n * n)
        .sum();
    println!("{total}");
}
```

Ímpares de 1 a 10: 1, 3, 5, 7, 9. Quadrados: 1, 9, 25, 49, 81. Soma: **165**.
:::
