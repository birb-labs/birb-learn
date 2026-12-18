---
title: Tipos genéricos
---

:::text
## Escrever uma vez, usar com vários tipos

Imagine uma função que devolve o maior de dois números. Sem **genéricos**, seria preciso uma versão para `i32`, outra para `f64`, outra para `char`. Com genéricos, escreve-se uma vez com um **parâmetro de tipo** `T`:

```rust
fn largest<T: PartialOrd>(a: T, b: T) -> T {
    if a > b { a } else { b }
}

fn main() {
    println!("{}", largest(3, 8));        // i32
    println!("{}", largest(2.5, 1.1));    // f64
    println!("{}", largest('a', 'z'));    // char
}
```

`<T: PartialOrd>` significa: "`T` é qualquer tipo, **desde que** saiba ser comparado com `>`". Essa restrição se chama **limite de trait** (*trait bound*). Sem ela, o compilador recusaria o `>`, pois nem todo tipo é comparável.

## Genéricos em structs, enums e métodos

```rust
struct Point<T> {
    x: T,
    y: T,
}

impl<T> Point<T> {
    fn x(&self) -> &T {
        &self.x
    }
}

impl Point<f64> {
    fn distance_from_origin(&self) -> f64 {
        (self.x * self.x + self.y * self.y).sqrt()
    }
}
```

`Option<T>`, `Result<T, E>` e `Vec<T>` são genéricos que você já usa. O método `distance_from_origin` só existe para `Point<f64>`, pois só ali faz sentido.
:::

:::text
## Monomorfização: sem custo em execução

Genéricos em Rust não custam nada em tempo de execução. Na compilação, o Rust gera uma **versão especializada** da função para cada tipo concreto usado. É a **monomorfização**: `largest(3, 8)` e `largest(2.5, 1.1)` viram duas funções separadas, cada uma tão rápida quanto se tivesse sido escrita à mão.

<svg viewBox="0 0 635 265" width="100%" role="img" aria-label="O compilador gera uma versão concreta da função genérica para cada tipo usado."><defs><marker id="ar-monomorfizacao" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M187.5 132.5L317.5 132.5L317.5 75.5" markerEnd="url(#ar-monomorfizacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M187.5 132.5L242.5 132.5" markerEnd="url(#ar-monomorfizacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M187.5 132.5L317.5 132.5L317.5 189.5" markerEnd="url(#ar-monomorfizacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M392.5 47.5L522.5 47.5L522.5 104.5" markerEnd="url(#ar-monomorfizacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M392.5 132.5L447.5 132.5" markerEnd="url(#ar-monomorfizacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M392.5 217.5L522.5 217.5L522.5 160.5" markerEnd="url(#ar-monomorfizacao)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="37.5" y="104.5" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="112.5" y="128.0">largest&lt;T&gt;</tspan><tspan x="112.5" y="147.0">(genérica)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="242.5" y="19.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="317.5" y="52.5">largest_i32</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="242.5" y="104.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="317.5" y="137.5">largest_f64</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="242.5" y="189.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="317.5" y="222.5">largest_char</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="447.5" y="104.5" width="150" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="522.5" y="137.5">Binário final</tspan></text></svg>

*Figura: O compilador gera uma versão concreta da função genérica para cada tipo usado.*

O custo é **tamanho do binário e tempo de compilação**, pois há uma cópia por tipo. Quando isso pesa, usa-se despacho dinâmico (`dyn Trait`, na lição de *trait objects*).

## Cláusula where

Quando os limites ficam longos, a cláusula `where` mantém a assinatura legível:

```rust
use std::fmt::{Debug, Display};

fn show<T, U>(a: T, b: U) -> String
where
    T: Display + Clone,
    U: Debug,
{
    format!("{} / {:?}", a.clone(), b)
}
```

Também é possível usar `impl Trait` em parâmetros como forma abreviada: `fn print_all(items: impl IntoIterator<Item = i32>)`.
:::

:::solved_exercise Par genérico
Crie uma struct `Pair<T>` com dois campos e um método `larger(&self) -> &T` que devolva o maior. Que limite `T` precisa ter?
---resolution---
```rust
struct Pair<T> {
    a: T,
    b: T,
}

impl<T: PartialOrd> Pair<T> {
    fn larger(&self) -> &T {
        if self.a >= self.b { &self.a } else { &self.b }
    }
}

fn main() {
    let p = Pair { a: 10, b: 4 };
    println!("{}", p.larger()); // 10
}
```

`T` precisa de `PartialOrd` para usar `>=`. Colocar o limite no `impl` (e não na struct) é a boa prática: a struct em si aceita qualquer `T`, e só o método exige comparação.
:::
