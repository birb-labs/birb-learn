---
title: Testes e documentação
---

:::text
## Testes embutidos na linguagem

Rust tem testes como parte da linguagem e do Cargo. Uma função anotada com `#[test]` é um teste: passa se terminar sem pânico e falha se houver um. As macros `assert!`, `assert_eq!` e `assert_ne!` provocam o pânico quando a verificação falha, mostrando os valores comparados.

```rust
pub fn add(a: i32, b: i32) -> i32 {
    a + b
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn adds_two_numbers() {
        assert_eq!(add(2, 3), 5);
    }

    #[test]
    #[should_panic(expected = "divide by zero")]
    fn panics_on_zero() {
        let _ = 1 / (add(0, 0));
    }

    #[test]
    fn returns_result() -> Result<(), String> {
        if add(1, 1) == 2 { Ok(()) } else { Err("math is broken".into()) }
    }
}
```

`#[cfg(test)]` faz o módulo ser compilado **apenas** nos testes. Testes podem devolver `Result`, e `#[should_panic]` espera um pânico. Execute com `cargo test`. Para filtrar: `cargo test adds`. Para ver a saída dos `println!`: `cargo test -- --nocapture`.
:::

:::text
## Os três níveis de teste

| Nível | Onde fica | O que verifica |
|---|---|---|
| **Unitário** | `mod tests` no mesmo arquivo | Uma função ou módulo isolado, inclusive itens privados |
| **De integração** | Pasta `tests/` na raiz do projeto | A biblioteca usada de fora, só pela API pública |
| **Documentação** | Blocos de código nos comentários `///` | Que os exemplos da documentação compilam e funcionam |

<svg viewBox="0 0 860 144" width="100%" role="img" aria-label="Proporção recomendada de testes por nível: muitos unitários, alguns de integração."><defs><marker id="ar-piramide_testes" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="end"><tspan x="208" y="32.0">Unitários</tspan></text><rect stroke="none" fill="#e0a000" x="220" y="14" width="580.0" height="26"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="start"><tspan x="808.0" y="32">70%</tspan></text><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="end"><tspan x="208" y="70.0">Integração</tspan></text><rect stroke="none" fill="#2a9bc0" x="220" y="52" width="165.7" height="26"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="start"><tspan x="393.7" y="70">20%</tspan></text><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="end"><tspan x="208" y="108.0">Documentação</tspan></text><rect stroke="none" fill="#8e5bc8" x="220" y="90" width="82.9" height="26"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="start"><tspan x="310.9" y="108">10%</tspan></text></svg>

*Figura: Proporção recomendada de testes por nível: muitos unitários, alguns de integração.*

Cada arquivo em `tests/` é compilado como um crate separado. Para testar código assíncrono, usa-se o atributo do runtime (por exemplo `#[tokio::test]`). Para dados variados, há crates como `proptest`, que gera entradas aleatórias e busca contraexemplos (*testes baseados em propriedades*).
:::

:::text
## Documentação com rustdoc

Comentários com três barras documentam o item que vem logo abaixo e aceitam Markdown. Os blocos de código dentro deles são **executados como testes**:

```rust
/// Soma dois números.
///
/// # Examples
///
/// ```
/// let total = my_crate::add(2, 2);
/// assert_eq!(total, 4);
/// ```
///
/// # Panics
///
/// Nunca entra em pânico.
pub fn add(a: i32, b: i32) -> i32 {
    a + b
}
```

`//!` documenta o item que **contém** o comentário (usado no topo do módulo ou do crate). Seções convencionais: `# Examples`, `# Panics`, `# Errors` e `# Safety`. O comando `cargo doc --open` gera o site da documentação, o mesmo formato de `docs.rs`. Como os exemplos são testados, a documentação **não apodrece**: se a API mudar e o exemplo quebrar, `cargo test` avisa.
:::

:::solved_exercise Teste de uma função
Escreva a função `is_even(n: i32) -> bool` e dois testes: um para um número par e outro para um ímpar.
---resolution---
```rust
pub fn is_even(n: i32) -> bool {
    n % 2 == 0
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn four_is_even() {
        assert!(is_even(4));
    }

    #[test]
    fn seven_is_not_even() {
        assert!(!is_even(7));
    }
}
```

`cargo test` compila o módulo `tests`, executa as duas funções e reporta `2 passed`. Um bom hábito: dar a cada teste um nome que descreva o comportamento esperado, para que a falha explique sozinha o que quebrou.
:::
