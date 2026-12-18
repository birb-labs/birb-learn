---
title: Closures
---

:::text
## Funções anônimas que capturam o ambiente

Uma **closure** é uma função sem nome que pode **capturar variáveis** do escopo onde foi criada. A sintaxe usa barras verticais para os parâmetros:

```rust
fn main() {
    let factor = 3;
    let times = |x: i32| x * factor;   // captura factor
    println!("{}", times(5));          // 15

    let add = |a, b| a + b;            // tipos inferidos
    println!("{}", add(2, 3));
}
```

Os tipos dos parâmetros e do retorno costumam ser inferidos. Diferentemente de funções declaradas com `fn`, closures conseguem usar variáveis ao redor, e é isso que as torna úteis para passar comportamento como argumento: `sort_by_key`, `map`, `filter`, e `thread::spawn` usam closures.
:::

:::text
## Como a captura funciona

O compilador escolhe automaticamente a **forma mais fraca** de captura que o corpo da closure exige:

| O corpo faz | Captura | Trait implementado |
|---|---|---|
| Só lê a variável | Empresta `&` | `Fn` |
| Modifica a variável | Empresta `&mut` | `FnMut` |
| Move ou consome a variável | Toma a posse | `FnOnce` |

```rust
fn main() {
    let mut count = 0;
    let mut inc = || count += 1;   // FnMut
    inc();
    inc();
    println!("{count}");           // 2

    let name = String::from("Ferris");
    let consume = move || println!("{name}"); // move força a posse
    consume();
    // println!("{name}");  // erro: name foi movida para a closure
}
```

A palavra **`move`** força a closure a tomar a posse das variáveis capturadas. É obrigatória ao enviar uma closure para outra thread, pois a closure pode viver mais que a função que a criou.

<svg viewBox="0 0 760 220" width="100%" role="img" aria-label="Toda closure que implementa Fn também implementa FnMut e FnOnce; o contrário não vale."><defs><marker id="ar-fn_hierarquia" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="230" y="15" width="300" height="56" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="380.0" y="48.0">FnOnce: pode ser chamada uma vez</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="150" y="80" width="460" height="56" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="380.0" y="113.0">FnMut: pode ser chamada várias vezes e muda o estado</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="70" y="145" width="620" height="56" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="380.0" y="178.0">Fn: várias vezes, sem alterar o ambiente capturado</tspan></text></svg>

*Figura: Toda closure que implementa Fn também implementa FnMut e FnOnce; o contrário não vale.*
:::

:::text
## Closures como parâmetros e retornos

Para receber uma closure, usa-se um genérico com limite de trait:

```rust
fn apply_twice<F>(f: F, x: i32) -> i32
where
    F: Fn(i32) -> i32,
{
    f(f(x))
}

fn make_adder(n: i32) -> impl Fn(i32) -> i32 {
    move |x| x + n
}

fn main() {
    println!("{}", apply_twice(|v| v * 2, 5));    // 20
    let add10 = make_adder(10);
    println!("{}", add10(5));                      // 15
}
```

Para guardar closures de tipos diferentes juntas, use `Box<dyn Fn(i32) -> i32>`. Ponteiros de função (`fn(i32) -> i32`) também aceitam closures que **não capturam nada**.
:::

:::solved_exercise Contador com closure
Crie uma função `make_counter()` que devolva uma closure que, a cada chamada, devolva 1, 2, 3...
---resolution---
```rust
fn make_counter() -> impl FnMut() -> u32 {
    let mut n = 0;
    move || {
        n += 1;
        n
    }
}

fn main() {
    let mut c = make_counter();
    println!("{} {} {}", c(), c(), c()); // 1 2 3
}
```

A closure **captura `n` por movimento** (`move`), pois `n` morreria ao fim de `make_counter`. Como modifica `n`, implementa `FnMut`, e por isso a variável `c` precisa ser `mut` para ser chamada.
:::
