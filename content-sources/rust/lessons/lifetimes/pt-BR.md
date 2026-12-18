---
title: Lifetimes
---

:::text
## O problema

Toda referência tem um **tempo de vida** (*lifetime*): o trecho do programa durante o qual ela é válida. Na maioria das vezes o compilador descobre sozinho. Mas, quando uma função recebe referências e devolve outra, ele precisa saber **de qual das entradas** a saída depende:

```rust
fn longest(a: &str, b: &str) -> &str {   // erro: missing lifetime specifier
    if a.len() >= b.len() { a } else { b }
}
```

O resultado pode apontar para `a` ou para `b`. Sem saber qual, o compilador não consegue garantir que a referência devolvida não será usada depois de o dono ser liberado.

## Anotando lifetimes

Anotações de lifetime descrevem **relações** entre referências. Elas começam com apóstrofo e geralmente se chamam `'a`, `'b`:

```rust
fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}
```

Leia como: "para algum lifetime `'a`, as duas entradas valem pelo menos `'a`, e o resultado vale `'a`". Na prática, o resultado vive **tanto quanto a menor das entradas**.

**As anotações não alteram quanto tempo algo vive.** Elas só dão ao compilador a informação para verificar se o código é seguro.
:::

:::text
## Um erro que a anotação evita

```rust
fn main() {
    let outer = String::from("long string");
    let result;
    {
        let inner = String::from("xyz");
        result = longest(outer.as_str(), inner.as_str());
    } // inner é liberada aqui
    println!("{result}");  // erro: `inner` does not live long enough
}
```

`result` poderia apontar para `inner`, que já foi liberada. O compilador recusa. Sem esse mecanismo, seria um *use after free*.

<svg viewBox="0 0 760 230" width="100%" role="img" aria-label="result só poderia viver enquanto inner existisse; o compilador rejeita o uso depois do bloco."><defs><marker id="ar-lifetime_escopos" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="30" y="30" width="700" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="380.0" y="53.0">escopo externo: outer vive aqui até o fim</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="120" y="80" width="420" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="330.0" y="103.0">escopo interno: inner vive aqui</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="560" y="80" width="170" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="645.0" y="103.0">inner liberada</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="120" y="130" width="420" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="330.0" y="153.0">result = longest(outer, inner)</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="560" y="130" width="170" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="645.0" y="153.0">println result</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="645" y1="116" x2="645" y2="130" markerEnd="url(#ar-lifetime_escopos)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380" y="195.5">result apontaria para memória já liberada: erro de</tspan><tspan x="380" y="214.5">compilação</tspan></text></svg>

*Figura: result só poderia viver enquanto inner existisse; o compilador rejeita o uso depois do bloco.*
:::

:::text
## Lifetimes em structs

Uma struct que **guarda uma referência** precisa declarar o lifetime, para garantir que o dono do dado viva mais que a struct:

```rust
struct Excerpt<'a> {
    part: &'a str,
}

fn main() {
    let novel = String::from("Call me Ishmael. Some years ago...");
    let first = novel.split('.').next().unwrap();
    let e = Excerpt { part: first };
    println!("{}", e.part);
}
```

## Elisão: quando você não precisa escrever

Há três regras de **elisão** que permitem omitir lifetimes nos casos comuns:

1. Cada parâmetro de referência recebe seu próprio lifetime.
2. Se há **exatamente um** lifetime de entrada, ele é atribuído a todas as saídas.
3. Se um dos parâmetros é `&self` ou `&mut self`, o lifetime de `self` vale para as saídas.

Por isso `fn first_word(s: &str) -> &str` compila sem anotações. Em `longest` existem dois parâmetros e nenhum `self`, então a regra não resolve, e é preciso anotar.

O lifetime especial **`'static`** significa "vale durante todo o programa". Literais de string têm tipo `&'static str`. Cuidado: pedir `'static` para fazer um erro sumir geralmente esconde um problema de design.
:::

:::solved_exercise Qual lifetime?
A função `fn pick<'a>(x: &'a str, _y: &str) -> &'a str { x }` compila. Por que `_y` não precisa de `'a`?
---resolution---
O resultado depende **só de `x`**: a função devolve sempre `x`, nunca `_y`. A anotação diz exatamente isso: o retorno tem o lifetime de `x`, e `_y` pode ter qualquer outro (o compilador dá a ele um lifetime anônimo próprio, pela regra 1).

Isso mostra que anotar lifetimes é **descrever dependências**: só ligamos o que realmente se relaciona. Quanto menos amarras, mais flexível fica a função para quem a chama.
:::
