---
title: Tuplas e arrays
---

:::text
## Tuplas

Uma **tupla** agrupa um número fixo de valores, que podem ter tipos diferentes. O tamanho e os tipos fazem parte do tipo:

```rust
fn main() {
    let person: (&str, u32, f64) = ("Ana", 30, 1.68);

    println!("{}", person.0);       // acesso por posição
    let (name, age, height) = person; // desestruturação
    println!("{name} {age} {height}");
}
```

Tuplas são úteis para devolver vários valores de uma função:

```rust
fn min_max(values: &[i32]) -> (i32, i32) {
    let mut min = values[0];
    let mut max = values[0];
    for &v in values {
        if v < min { min = v; }
        if v > max { max = v; }
    }
    (min, max)
}
```

A tupla vazia `()` é o tipo **unitário**, o valor de funções que não retornam nada.
:::

:::text
## Arrays

Um **array** tem um número fixo de elementos, **todos do mesmo tipo**, e o tamanho faz parte do tipo: `[i32; 5]` e `[i32; 6]` são tipos diferentes. Ficam na **pilha**.

```rust
fn main() {
    let days = ["Mon", "Tue", "Wed"];
    let zeros = [0; 5];        // [0, 0, 0, 0, 0]
    let primes: [u32; 4] = [2, 3, 5, 7];

    println!("{}", days[1]);
    println!("{}", zeros.len());
    println!("{:?}", primes);
}
```

Acessar `array[i]` com `i` fora dos limites causa **pânico em tempo de execução**, e não leitura de memória inválida como em C. Quando o índice é uma constante, o compilador pode até recusar o programa. Para evitar o pânico, `array.get(i)` devolve `Option`, assunto de uma lição futura.

<svg viewBox="0 0 760 170" width="100%" role="img" aria-label="Um array de cinco i32 ocupa 20 bytes contíguos na pilha."><defs><marker id="ar-array_pilha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="20" y="10" width="720" height="150" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="32" y="32">Pilha</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="60" y="60" width="100" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="90.0">2</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="160" y="60" width="100" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="210.0" y="90.0">3</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="260" y="60" width="100" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="310.0" y="90.0">5</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="360" y="60" width="100" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="410.0" y="90.0">7</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="460" y="60" width="100" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="510.0" y="90.0">11</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="110" y="135.0">[0]</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="210" y="135.0">[1]</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="310" y="135.0">[2]</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="410" y="135.0">[3]</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="510" y="135.0">[4]</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380" y="153.0">4 bytes por elemento, sem espaços entre eles</tspan></text></svg>

*Figura: Um array de cinco i32 ocupa 20 bytes contíguos na pilha.*
:::

:::text
## Tupla ou array?

| | Tupla | Array |
|---|---|---|
| Tipos dos elementos | Podem diferir | Todos iguais |
| Acesso | `.0`, `.1`, ... | `[i]` |
| Percorrer com `for` | Não | Sim |
| Quando usar | Agrupar poucos valores heterogêneos | Sequência de tamanho fixo e conhecido |

Quando o número de elementos não é conhecido na compilação, usa-se `Vec`, que veremos na lição de coleções.
:::

:::solved_exercise Inverter uma tupla
Escreva uma função que receba `(i32, &str)` e devolva `(&str, i32)`.
---resolution---
```rust
fn swap(pair: (i32, &str)) -> (&str, i32) {
    let (number, text) = pair;
    (text, number)
}

fn main() {
    println!("{:?}", swap((7, "seven"))); // ("seven", 7)
}
```

A desestruturação `let (number, text) = pair;` dá nome a cada posição, e a última expressão (sem `;`) monta a tupla invertida. A formatação `{:?}` usa o trait `Debug`, que tuplas implementam automaticamente.
:::
