---
title: Tipos escalares
---

:::text
## Rust é estaticamente tipado

Todo valor em Rust tem um tipo conhecido **na compilação**. Na maioria das vezes o compilador o infere; quando há ambiguidade, você anota:

```rust
let guess: u32 = "42".parse().expect("not a number");
```

Sem a anotação `u32`, o compilador não saberia para qual tipo converter o texto. Um tipo **escalar** representa um único valor. Rust tem quatro: inteiros, números de ponto flutuante, booleanos e caracteres.
:::

:::text
## Inteiros

O nome indica sinal e tamanho em bits: `i` é com sinal (admite negativos), `u` é sem sinal.

| Tamanho | Com sinal | Sem sinal | Faixa (com sinal) |
|---|---|---|---|
| 8 bits | `i8` | `u8` | -128 a 127 |
| 16 bits | `i16` | `u16` | -32 768 a 32 767 |
| 32 bits | `i32` | `u32` | cerca de ±2,1 bilhões |
| 64 bits | `i64` | `u64` | cerca de ±9,2 quintilhões |
| 128 bits | `i128` | `u128` | enorme |
| Tamanho do ponteiro | `isize` | `usize` | depende da plataforma |

Um inteiro sem anotação é `i32`. Use `usize` para **índices e tamanhos de coleções**, pois ele acompanha o tamanho de endereço da máquina. Literais aceitam sufixo de tipo e separadores: `1_000_000`, `255u8`, `0xff`, `0b1010`, `0o77`, e o byte `b'A'`.

### Estouro (overflow)

Um `u8` guarda de 0 a 255. O que acontece com `255 + 1`?

- No modo **debug**, o programa entra em *pânico* (encerra com erro).
- No modo **release**, o valor "dá a volta" (*wrapping*): vira 0.

Como depender disso é perigoso, a biblioteca padrão oferece métodos explícitos:

```rust
fn main() {
    let x: u8 = 250;
    println!("{:?}", x.checked_add(10));   // None
    println!("{}", x.wrapping_add(10));    // 4
    println!("{}", x.saturating_add(10));  // 255
    println!("{:?}", x.overflowing_add(10)); // (4, true)
}
```

<svg viewBox="0 0 760 170" width="100%" role="img" aria-label="Os valores de u8 formam um círculo: depois de 255 vem 0 no modo wrapping."><defs><marker id="ar-overflow_u8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="30" y="50" width="70" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="65.0" y="80.0">0</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="110" y="50" width="70" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="145.0" y="80.0">1</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="190" y="50" width="70" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="225.0" y="80.0">2</tspan></text><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="300" y="80.0">...</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="340" y="50" width="90" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="385.0" y="80.0">254</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="440" y="50" width="90" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="485.0" y="80.0">255</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="530" y1="75" x2="560" y2="75" markerEnd="url(#ar-overflow_u8)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="570" y="50" width="150" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="645.0" y="80.0">256 vira 0</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380" y="135.5">checked: None   wrapping: 0   saturating: 255   debug:</tspan><tspan x="380" y="154.5">pânico</tspan></text></svg>

*Figura: Os valores de u8 formam um círculo: depois de 255 vem 0 no modo wrapping.*
:::

:::text
## Ponto flutuante, booleano e caractere

- `f32` (precisão simples) e `f64` (dupla, o padrão). Seguem o padrão IEEE 754: `0.1 + 0.2` não dá exatamente `0.3`. Não compare floats com `==`; verifique se a diferença é pequena.
- `bool`: `true` ou `false`, ocupa 1 byte. É o tipo exigido em condições: Rust **não** converte inteiros em booleanos.
- `char`: um **valor escalar Unicode** de 4 bytes, escrito com aspas simples: `'a'`, `'é'`, `'中'`, `'🦀'`. Não é o mesmo que um byte nem que uma "letra" no sentido humano.

```rust
fn main() {
    let heart_eyed_cat = '😻';
    let sum = 5 + 10;          // soma
    let quotient = 56.7 / 32.2; // divisão de floats
    let remainder = 43 % 5;     // resto
    println!("{heart_eyed_cat} {sum} {quotient:.3} {remainder}");
}
```

A divisão de dois inteiros é inteira e trunca em direção a zero: `7 / 2` vale `3`, e `-7 / 2` vale `-3`.
:::

:::text
## Conversões explícitas

Rust **nunca** converte tipos numéricos automaticamente. Para mudar de tipo, use `as` (que pode truncar) ou os métodos de conversão seguros:

```rust
fn main() {
    let big: i32 = 300;
    let a = big as u8;                 // 44, truncou
    let b = u8::try_from(big);         // Err: não cabe
    let c: i64 = i64::from(big);       // sempre seguro, só amplia
    println!("{a} {b:?} {c}");
}
```

`From` só existe quando a conversão **nunca perde informação**; `TryFrom` devolve um `Result` quando pode falhar.
:::

:::solved_exercise Qual é o valor?
Qual é o resultado de `let x: u8 = 200; x.saturating_add(100)` e de `x.wrapping_add(100)`?
---resolution---
`200 + 100 = 300`, que não cabe em `u8` (máximo 255).

- `saturating_add` "trava" no limite: resultado **255**.
- `wrapping_add` dá a volta módulo 256: `300 - 256 = ` **44**.

Se usássemos `x + 100` diretamente, o programa entraria em pânico em modo debug.
:::
