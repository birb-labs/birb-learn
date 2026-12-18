---
title: Option e Result
---

:::text
## Sem null, sem exceções

Rust não tem `null` nem exceções. Dois enums da biblioteca padrão representam, **no tipo**, as duas situações que outras linguagens escondem:

```rust
enum Option<T> {
    Some(T),   // há um valor
    None,      // não há valor
}

enum Result<T, E> {
    Ok(T),     // deu certo, com o resultado
    Err(E),    // deu errado, com o erro
}
```

Como `Option<i32>` **não é** `i32`, é impossível usar um valor ausente por engano: o compilador obriga a tratar o caso `None`. Esse é o motivo de erros do tipo "null pointer" simplesmente não existirem em Rust seguro. `Some`, `None`, `Ok` e `Err` estão disponíveis sem importação.

<svg viewBox="0 0 760 200" width="100%" role="img" aria-label="Option representa presença ou ausência; Result representa sucesso ou falha."><defs><marker id="ar-option_result" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30" y="30" width="150" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="57.0">Option&lt;T&gt;</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="180" y1="52" x2="260" y2="36" markerEnd="url(#ar-option_result)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="180" y1="52" x2="260" y2="68" markerEnd="url(#ar-option_result)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="260" y="15" width="140" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="330.0" y="40.0">Some(valor)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="260" y="60" width="140" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="330.0" y="85.0">None</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="400" y="120" width="150" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="475.0" y="147.0">Result&lt;T, E&gt;</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="550" y1="142" x2="610" y2="126" markerEnd="url(#ar-option_result)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="550" y1="142" x2="610" y2="158" markerEnd="url(#ar-option_result)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="610" y="105" width="130" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="675.0" y="130.0">Ok(valor)</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="610" y="150" width="130" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="675.0" y="175.0">Err(erro)</tspan></text></svg>

*Figura: Option representa presença ou ausência; Result representa sucesso ou falha.*
:::

:::text
## Usando Option

Qualquer operação que pode não devolver nada devolve `Option`: buscar em um vetor, procurar um caractere, ler a chave de um mapa.

```rust
fn main() {
    let names = vec!["Ana", "Bia"];

    match names.get(5) {
        Some(name) => println!("found {name}"),
        None => println!("no such index"),
    }

    let first = names.first().copied().unwrap_or("nobody");
    println!("{first}");
}
```

Métodos que evitam um `match` explícito:

| Método | O que faz |
|---|---|
| `unwrap_or(padrão)` | Valor ou um padrão |
| `unwrap_or_else(f)` | Valor ou o resultado de uma função (calculado só se preciso) |
| `map(f)` | Transforma o valor dentro de `Some`, mantém `None` |
| `and_then(f)` | Encadeia operações que também devolvem `Option` |
| `is_some()` / `is_none()` | Testes rápidos |
| `ok_or(erro)` | Converte em `Result` |
| `unwrap()` / `expect(msg)` | Extrai ou **entra em pânico**: evite em código de produção |
:::

:::text
## Usando Result e o operador ?

Operações que podem falhar devolvem `Result`. O operador `?` propaga o erro: se for `Err`, a função retorna imediatamente com esse erro; se for `Ok`, extrai o valor.

```rust
use std::num::ParseIntError;

fn parse_sum(a: &str, b: &str) -> Result<i32, ParseIntError> {
    let x: i32 = a.trim().parse()?;
    let y: i32 = b.trim().parse()?;
    Ok(x + y)
}

fn main() {
    println!("{:?}", parse_sum("3", " 4 "));   // Ok(7)
    println!("{:?}", parse_sum("3", "abc"));   // Err(ParseIntError { .. })
}
```

O `?` só pode ser usado em funções cujo tipo de retorno seja compatível (`Result` ou `Option`). Sem ele, o código teria um `match` em cada chamada. Veremos erros com profundidade na lição de tratamento de erros.
:::

:::solved_exercise Divisão segura
Escreva `safe_div(a: i32, b: i32) -> Option<i32>` que devolva `None` quando `b` for zero.
---resolution---
```rust
fn safe_div(a: i32, b: i32) -> Option<i32> {
    if b == 0 {
        None
    } else {
        Some(a / b)
    }
}

fn main() {
    println!("{:?}", safe_div(10, 2)); // Some(5)
    println!("{:?}", safe_div(1, 0));  // None
}
```

Em Rust, dividir inteiros por zero causa pânico, então a função torna a falha **explícita no tipo**. Quem chamar precisa decidir o que fazer no caso `None`. Existe também o método `checked_div`, que já faz exatamente isso.
:::
