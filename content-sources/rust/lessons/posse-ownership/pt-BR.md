---
title: Posse (ownership)
---

:::text
## As três regras

A posse é o recurso mais característico do Rust. Ela se resume a três regras:

1. Cada valor tem exatamente **um dono** (uma variável).
2. Só pode haver **um dono por vez**.
3. Quando o dono sai de escopo, o valor é **descartado** (liberado) automaticamente.

```rust
fn main() {
    {
        let s = String::from("hello"); // s é a dona
        println!("{s}");
    } // s sai de escopo: a memória é liberada aqui, via função drop
}
```

O Rust insere a chamada de liberação na chave de fechamento (`}`). Esse padrão tem um nome em C++: *RAII*. Aqui ele é garantido pelo compilador em todo o programa.
:::

:::text
## Mover (move)

O que acontece ao atribuir uma `String` a outra variável?

```rust
fn main() {
    let s1 = String::from("hello");
    let s2 = s1;              // a posse MOVE para s2
    println!("{s2}");
    // println!("{s1}");      // erro: borrow of moved value: `s1`
}
```

`s1` guarda um ponteiro, um tamanho e uma capacidade. A atribuição copia esses três campos para `s2`, mas **os dados no heap não são duplicados**. Se as duas variáveis continuassem válidas, ambas tentariam liberar o mesmo bloco ao sair de escopo (*double free*). Por isso o Rust **invalida** `s1` no momento do movimento. Esse é um erro na compilação, não um defeito em execução.

<svg viewBox="0 0 760 260" width="100%" role="img" aria-label="Mover copia só os campos da pilha; o heap não é duplicado e s1 deixa de ser válida."><defs><marker id="ar-move_string" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="20" y="10" width="330" height="240" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="32" y="32">Pilha</tspan></text><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="430" y="10" width="310" height="240" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="442" y="32">Heap</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="40" y="50" width="140" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="75.0">s1: ponteiro</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="40" y="95" width="140" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="120.0">len = 5, cap = 5</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="110" y="165.0">s1 inválida</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="200" y="50" width="140" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="270.0" y="75.0">s2: ponteiro</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="200" y="95" width="140" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="270.0" y="120.0">len = 5, cap = 5</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="470" y="70" width="230" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="585.0" y="100.0">h e l l o</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="340" y1="70" x2="470" y2="90" markerEnd="url(#ar-move_string)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" strokeDasharray="6 5" x1="180" y1="70" x2="260" y2="72" markerEnd="url(#ar-move_string)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="580" y="165.0">um único dono: s2</tspan></text></svg>

*Figura: Mover copia só os campos da pilha; o heap não é duplicado e s1 deixa de ser válida.*

Para ter duas cópias independentes, peça explicitamente: `let s2 = s1.clone();`.
:::

:::text
## Posse e funções

Passar um valor a uma função também **move** (ou copia, se o tipo for `Copy`). Devolver um valor transfere a posse de volta:

```rust
fn consume(text: String) {
    println!("{text}");
} // text é descartada aqui

fn make() -> String {
    String::from("created")   // a posse sai da função com o retorno
}

fn main() {
    let a = make();
    consume(a);
    // println!("{a}");  // erro: a foi movida para consume
}
```

Se toda função que usasse um valor precisasse devolvê-lo para você continuar usando, o código seria insuportável. Para resolver isso existem as **referências**, que permitem usar um valor sem tomar a posse. É o assunto da próxima lição.
:::

:::text
## Resumo das regras de movimento

| Situação | O que acontece |
|---|---|
| `let b = a;` (tipo `Copy`) | Cópia; `a` continua válida |
| `let b = a;` (tipo não `Copy`) | Move; `a` fica inválida |
| `f(a)` | Move (ou copia) para o parâmetro |
| `let b = a.clone();` | Duplica os dados; ambas válidas |
| Retornar `a` da função | A posse vai para quem chamou |
| Fim do escopo do dono | Valor descartado (`drop`) |
:::

:::solved_exercise Corrigindo um uso após mover
Este código não compila. Corrija de duas maneiras diferentes.

```rust
fn main() {
    let name = String::from("Ferris");
    let upper = shout(name);
    println!("{name} {upper}");
}

fn shout(text: String) -> String {
    text.to_uppercase()
}
```
---resolution---
O erro: `name` foi movida para `shout` e não pode ser usada depois.

**1. Clonar** (a função recebe uma cópia):

```rust
let upper = shout(name.clone());
println!("{name} {upper}");
```

**2. Emprestar** (mudando a função para receber referência, a melhor solução):

```rust
fn shout(text: &str) -> String {
    text.to_uppercase()
}

fn main() {
    let name = String::from("Ferris");
    let upper = shout(&name);
    println!("{name} {upper}");
}
```

A segunda evita copiar os dados do heap sem necessidade. A regra prática: **clone só quando precisar de dois donos de verdade**.
:::
