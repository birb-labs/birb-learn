---
title: Vec e slices
---

:::text
## Vec: o array que cresce

`Vec<T>` (vetor) é uma sequência de elementos do mesmo tipo que pode **crescer e diminuir**. Os elementos ficam em memória contígua no **heap**, e o próprio `Vec` guarda três campos na pilha: ponteiro, tamanho (`len`) e capacidade (`capacity`).

```rust
fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    numbers.push(10);
    numbers.push(20);
    numbers.push(30);

    let squares = vec![1, 4, 9, 16];   // macro vec!

    println!("{} {}", numbers.len(), squares[2]);
    println!("{:?}", numbers.pop());   // Some(30)
}
```

Quando `len` alcança `capacity`, o vetor aloca um bloco maior (geralmente o dobro), copia os elementos e libera o antigo. Se você sabe quantos elementos virão, `Vec::with_capacity(n)` evita essas realocações.

<svg viewBox="0 0 760 230" width="100%" role="img" aria-label="Um Vec guarda três campos na pilha e os elementos no heap."><defs><marker id="ar-vec_layout" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="20" y="10" width="300" height="210" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="32" y="32">Pilha</tspan></text><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="380" y="10" width="360" height="210" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="392" y="32">Heap</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="50" y="50" width="130" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="75.0">ponteiro</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="50" y="100" width="130" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="125.0">len = 3</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="50" y="150" width="130" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="175.0">capacity = 4</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="410" y="80" width="70" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="445.0" y="110.0">10</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="480" y="80" width="70" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="515.0" y="110.0">20</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="550" y="80" width="70" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="585.0" y="110.0">30</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="620" y="80" width="70" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="655.0" y="110.0">livre</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="180" y1="70" x2="410" y2="98" markerEnd="url(#ar-vec_layout)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="550" y="165.0">len elementos usados, o resto é capacidade reservada</tspan></text></svg>

*Figura: Um Vec guarda três campos na pilha e os elementos no heap.*
:::

:::text
## Acessando elementos

Há duas formas, com comportamentos diferentes:

```rust
let v = vec![5, 6, 7];

let a = v[1];          // pânico se o índice não existir
let b = v.get(10);     // Option<&i32>: None se não existir

match v.get(1) {
    Some(x) => println!("{x}"),
    None => println!("fora dos limites"),
}
```

Para percorrer: `for x in &v` (empresta, o vetor continua usável), `for x in &mut v` (altera cada elemento com `*x += 1`) e `for x in v` (**consome** o vetor).

Operações comuns: `push`, `pop`, `insert(i, x)`, `remove(i)`, `contains(&x)`, `sort()`, `dedup()`, `iter()`, `extend(outro)`, `clear()`, `is_empty()`.
:::

:::text
## Slices: uma janela sobre os dados

Uma **slice** (`&[T]`) é uma referência a uma sequência contígua de elementos, sem ser dona deles. Ela guarda um ponteiro e um tamanho. Funciona para vetores, arrays e partes deles:

```rust
fn sum(values: &[i32]) -> i32 {
    let mut total = 0;
    for v in values {
        total += v;
    }
    total
}

fn main() {
    let v = vec![1, 2, 3, 4, 5];
    println!("{}", sum(&v));        // vetor inteiro
    println!("{}", sum(&v[1..4]));  // 2 + 3 + 4
    let arr = [10, 20];
    println!("{}", sum(&arr));      // também aceita arrays
}
```

**Regra prática:** em parâmetros de função, prefira `&[T]` a `&Vec<T>`. A função fica mais geral sem perder nada. O mesmo vale para `&str` em lugar de `&String`.
:::

:::solved_exercise Maior elemento
Escreva `largest(values: &[i32]) -> Option<i32>` que devolva o maior valor, ou `None` se a slice estiver vazia.
---resolution---
```rust
fn largest(values: &[i32]) -> Option<i32> {
    let mut iter = values.iter();
    let mut best = *iter.next()?;
    for &v in iter {
        if v > best {
            best = v;
        }
    }
    Some(best)
}

fn main() {
    println!("{:?}", largest(&[3, 9, 4])); // Some(9)
    println!("{:?}", largest(&[]));        // None
}
```

`iter.next()?` devolve `None` imediatamente se a slice for vazia, aproveitando o operador `?` com `Option`. A biblioteca padrão já tem `values.iter().copied().max()`, que faz o mesmo.
:::
