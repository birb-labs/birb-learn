---
title: Tratamento de erros
---

:::text
## Dois tipos de falha

Rust separa erros em duas categorias:

| | Erro recuperável | Erro irrecuperável |
|---|---|---|
| Exemplo | Arquivo não existe, entrada inválida | Índice fora dos limites, bug lógico |
| Mecanismo | `Result<T, E>` | `panic!` (pânico) |
| O que acontece | O chamador decide o que fazer | O programa encerra (desfazendo a pilha) |
| Quando usar | Falhas **esperadas** no uso normal | Estados que **nunca** deveriam ocorrer |

Um pânico indica um **bug**. Funções de biblioteca devem preferir devolver `Result` e deixar a decisão para quem chama. Nunca use `unwrap()` em dados vindos de fora (usuário, arquivo, rede); use-o só em testes, protótipos ou quando a falha é logicamente impossível (e, mesmo assim, prefira `expect("motivo")`).
:::

:::text
## Propagando com ?

O operador `?` devolve o erro para o chamador em uma linha:

```rust
use std::fs;
use std::io;

fn read_username(path: &str) -> Result<String, io::Error> {
    let content = fs::read_to_string(path)?;   // erro? retorna Err agora
    Ok(content.trim().to_string())
}

fn main() {
    match read_username("user.txt") {
        Ok(name) => println!("hello {name}"),
        Err(e) => eprintln!("could not read: {e}"),
    }
}
```

`?` também **converte** o erro, usando `From`, para o tipo de erro da função. Isso permite que uma função misture falhas de tipos diferentes devolvendo um único tipo de erro.

<svg viewBox="0 0 820 200" width="100%" role="img" aria-label="O operador ? em uma cadeia de chamadas: o primeiro erro interrompe tudo e sobe."><defs><marker id="ar-propagacao_erro" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M185.0 52.5L225.0 52.5" markerEnd="url(#ar-propagacao_erro)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M395.0 52.5L435.0 52.5" markerEnd="url(#ar-propagacao_erro)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="415.0" y="46.5">Ok</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M310.0 92.5L310.0 119.5" markerEnd="url(#ar-propagacao_erro)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="start"><tspan x="320.0" y="110.0">Err</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M585.0 52.5L635.0 52.5" markerEnd="url(#ar-propagacao_erro)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="35.0" y="24.5" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="48.0">Passo 1 devolve</tspan><tspan x="110.0" y="67.0">Result</tspan></text><polygon fill="currentColor" fillOpacity="0.06" stroke="#2a9bc0" strokeWidth="2" points="310.0,12.5 395.0,52.5 310.0,92.5 225.0,52.5"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="310.0" y="57.5">Ok?</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="435.0" y="24.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="510.0" y="48.0">Passo 2 com o</tspan><tspan x="510.0" y="67.0">valor</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="635.0" y="24.5" width="150" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="710.0" y="48.0">Ok? ... até o fim:</tspan><tspan x="710.0" y="67.0">Ok(final)</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="235.0" y="119.5" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="310.0" y="133.5">Retorna Err</tspan><tspan x="310.0" y="152.5">imediatamente ao</tspan><tspan x="310.0" y="171.5">chamador</tspan></text></svg>

*Figura: O operador ? em uma cadeia de chamadas: o primeiro erro interrompe tudo e sobe.*
:::

:::text
## Tipos de erro próprios

Em bibliotecas, defina um **enum de erros**, com uma variante por causa, e implemente `Display`, `std::error::Error` e `From` para as causas internas:

```rust
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum ConfigError {
    Missing(String),
    InvalidNumber(ParseIntError),
}

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            ConfigError::Missing(key) => write!(f, "missing key {key}"),
            ConfigError::InvalidNumber(e) => write!(f, "invalid number: {e}"),
        }
    }
}

impl std::error::Error for ConfigError {}

impl From<ParseIntError> for ConfigError {
    fn from(e: ParseIntError) -> Self {
        ConfigError::InvalidNumber(e)
    }
}

fn parse_port(text: Option<&str>) -> Result<u16, ConfigError> {
    let text = text.ok_or_else(|| ConfigError::Missing("port".into()))?;
    Ok(text.parse::<u16>()?)   // ParseIntError vira ConfigError
}
```

Escrever tudo isso à mão é repetitivo, então a comunidade criou crates: **`thiserror`** gera essas implementações para bibliotecas, e **`anyhow`** oferece um tipo de erro genérico (`anyhow::Result<T>`) para aplicações, com contexto (`.context("ao ler a configuração")`). Regra comum: `thiserror` em bibliotecas, `anyhow` em binários.
:::

:::solved_exercise Convertendo texto em número
Escreva `double(text: &str) -> Result<i32, std::num::ParseIntError>` que converta o texto e devolva o dobro.
---resolution---
```rust
use std::num::ParseIntError;

fn double(text: &str) -> Result<i32, ParseIntError> {
    let n: i32 = text.trim().parse()?;
    Ok(n * 2)
}

fn main() {
    println!("{:?}", double("21"));   // Ok(42)
    println!("{:?}", double("x"));    // Err(...)
}
```

`parse` devolve `Result<i32, ParseIntError>`; o `?` extrai o número ou retorna o erro. O `Ok(n * 2)` final embrulha o sucesso, pois a função promete devolver `Result`.
:::
