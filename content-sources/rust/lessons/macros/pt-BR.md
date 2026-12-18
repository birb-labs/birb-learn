---
title: Macros
---

:::text
## Código que escreve código

**Macros** são programas que geram código **durante a compilação**. Você já usa várias: `println!`, `vec!`, `format!`, `assert_eq!`, `matches!`. Elas existem porque certas coisas as funções não conseguem fazer, como aceitar um número variável de argumentos ou gerar definições de tipos e `impl`.

Há duas famílias:

| Família | Como se escreve | Poder |
|---|---|---|
| **Declarativas** (`macro_rules!`) | Padrões de casamento sobre os tokens, como um `match` de código | Bom para a maioria dos casos simples |
| **Procedurais** | Funções Rust que recebem e devolvem tokens, em um crate especial | Máximo: `#[derive(...)]`, atributos, macros "de função" |

Macros se distinguem de funções pelo `!` na chamada e rodam **antes** da verificação de tipos: o resultado delas é que é verificado.

<svg viewBox="0 0 840 100" width="100%" role="img" aria-label="A macro é expandida antes da checagem de tipos; só o código resultante é compilado."><defs><marker id="ar-macro_expansao" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M187.5 50.0L242.5 50.0" markerEnd="url(#ar-macro_expansao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M392.5 50.0L447.5 50.0" markerEnd="url(#ar-macro_expansao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M597.5 50.0L652.5 50.0" markerEnd="url(#ar-macro_expansao)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="37.5" y="22.0" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="112.5" y="45.5">Código com</tspan><tspan x="112.5" y="64.5">square!(4)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="242.5" y="22.0" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="317.5" y="55.0">Expansão da macro</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="447.5" y="22.0" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="522.5" y="55.0">Código com 4 * 4</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="652.5" y="22.0" width="150" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="727.5" y="45.5">Verificação de</tspan><tspan x="727.5" y="64.5">tipos e compilação</tspan></text></svg>

*Figura: A macro é expandida antes da checagem de tipos; só o código resultante é compilado.*
:::

:::text
## Macros declarativas

Uma `macro_rules!` define um ou mais **braços**, cada um com um padrão e um modelo de expansão:

```rust
macro_rules! square {
    ($x:expr) => {
        $x * $x
    };
}

macro_rules! my_vec {
    ( $( $item:expr ),* ) => {
        {
            let mut v = Vec::new();
            $( v.push($item); )*
            v
        }
    };
}

fn main() {
    println!("{}", square!(4));          // 16
    let v = my_vec![1, 2, 3];
    println!("{:?}", v);                 // [1, 2, 3]
}
```

`$x:expr` captura uma expressão e `:expr`, `:ident`, `:ty`, `:tt` e outros são **especificadores de fragmento**. A parte `$( ... ),*` significa "repita para cada item separado por vírgula".

Macros são **higiênicas**: variáveis internas (como o `v` acima) não colidem com variáveis do código que as chama.
:::

:::text
## Macros procedurais

São as que fazem coisas como `#[derive(Debug)]`, `#[tokio::main]` e `#[derive(Serialize)]`. Existem três tipos:

- **derive**: gera implementações de traits (`#[derive(Clone)]`).
- **atributo**: transforma o item anotado (`#[tokio::main]`, `#[test]`).
- **função**: parece uma chamada de macro comum (`sql!(...)`).

Elas ficam em um crate próprio (com `proc-macro = true`) e geralmente usam os crates `syn` (analisar código) e `quote` (gerar código). Escrever uma é um tópico avançado, mas **usar** é trivial e muito comum no ecossistema.

## Quando usar

Prefira, em ordem: **função comum**, **genérico**, e só então **macro**. Macros são mais difíceis de ler, depurar e ter erros claros. Use quando precisa de sintaxe variável, reduzir repetição muito mecânica ou gerar código a partir de definições. Para ver o que uma macro gera, existe a ferramenta `cargo expand`.
:::

:::solved_exercise Uma macro max
Escreva `max_of!` que receba dois valores e devolva o maior.
---resolution---
```rust
macro_rules! max_of {
    ($a:expr, $b:expr) => {{
        let a = $a;
        let b = $b;
        if a > b { a } else { b }
    }};
}

fn main() {
    println!("{}", max_of!(3, 9));      // 9
    println!("{}", max_of!(2.5, 1.0));  // 2.5
}
```

Guardar `$a` e `$b` em variáveis evita **avaliar a expressão duas vezes** (o que repetiria efeitos colaterais). As chaves duplas `{{ }}` criam um bloco como expressão. Em código real, a função genérica `std::cmp::max` é melhor; a macro serve para entender o mecanismo.
:::
