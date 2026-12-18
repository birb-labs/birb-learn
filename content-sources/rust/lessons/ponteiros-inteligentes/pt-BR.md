---
title: Ponteiros inteligentes
---

:::text
## Mais que referências

Uma referência apenas empresta. Um **ponteiro inteligente** é uma struct que se comporta como um ponteiro, mas também **é dona** do dado e adiciona comportamento: libera o valor automaticamente, conta donos, etc. `String` e `Vec` já são ponteiros inteligentes. Os mais importantes da biblioteca padrão:

| Tipo | Para que serve |
|---|---|
| `Box<T>` | Guardar um valor no heap, com um único dono |
| `Rc<T>` | Vários donos em uma única thread (contagem de referências) |
| `Arc<T>` | O mesmo, mas seguro entre threads (veremos em concorrência) |
| `RefCell<T>` | Mutabilidade interior: verifica os empréstimos **em execução** |
| `Cell<T>` | Mutabilidade interior para tipos `Copy` |
:::

:::text
## Box: um valor no heap

`Box<T>` aloca o valor no heap e guarda só o ponteiro na pilha. Usos típicos:

- Tipos **recursivos**, cujo tamanho seria infinito sem indireção.
- Mover valores grandes sem copiá-los.
- Guardar **objetos de trait** (`Box<dyn Trait>`, veremos adiante).

```rust
enum List {
    Cons(i32, Box<List>),
    Nil,
}

use List::{Cons, Nil};

fn main() {
    let list = Cons(1, Box::new(Cons(2, Box::new(Nil))));
    if let Cons(first, _) = &list {
        println!("{first}");
    }
}
```

Sem o `Box`, o compilador não saberia calcular o tamanho de `List`, pois ela conteria a si mesma. Com ele, o tamanho é o de um inteiro mais um ponteiro. Quando o `Box` sai de escopo, o valor no heap é liberado.
:::

:::text
## Rc: vários donos

Às vezes um valor tem naturalmente vários donos (nós de um grafo, por exemplo). `Rc<T>` (*reference counted*) mantém uma **contagem** de donos e libera o valor quando ela chega a zero:

```rust
use std::rc::Rc;

fn main() {
    let shared = Rc::new(String::from("data"));
    let a = Rc::clone(&shared);
    {
        let b = Rc::clone(&shared);
        println!("{}", Rc::strong_count(&b)); // 3
    }
    println!("{}", Rc::strong_count(&a));     // 2
}
```

`Rc::clone` **não copia os dados**: só incrementa a contagem. O conteúdo de um `Rc` é **imutável**. Para mudar, combina-se com `RefCell`.

<svg viewBox="0 0 760 230" width="100%" role="img" aria-label="Três donos apontam para o mesmo dado; a contagem decide quando liberar."><defs><marker id="ar-rc_contagem" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30" y="20" width="150" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="45.0">dono a</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30" y="80" width="150" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="105.0">dono b</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30" y="140" width="150" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="165.0">dono c</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="400" y="70" width="320" height="90" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="560.0" y="120.0">dado no heap   |   contagem forte = 3</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="180" y1="40" x2="400" y2="90" markerEnd="url(#ar-rc_contagem)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="180" y1="100" x2="400" y2="115" markerEnd="url(#ar-rc_contagem)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="180" y1="160" x2="400" y2="140" markerEnd="url(#ar-rc_contagem)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="560" y="195.0">Chega a 0: o dado é liberado</tspan></text></svg>

*Figura: Três donos apontam para o mesmo dado; a contagem decide quando liberar.*
:::

:::text
## RefCell e mutabilidade interior

As regras de empréstimo são verificadas na compilação, o que é conservador: algumas situações seguras são rejeitadas. `RefCell<T>` move essa verificação para a **execução**: `borrow()` e `borrow_mut()` seguem as mesmas regras, mas violá-las causa **pânico** em vez de erro de compilação.

```rust
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let counter = Rc::new(RefCell::new(0));
    let other = Rc::clone(&counter);

    *other.borrow_mut() += 5;
    *counter.borrow_mut() += 1;

    println!("{}", counter.borrow()); // 6
}
```

A combinação `Rc<RefCell<T>>` dá "vários donos que podem alterar". Use com moderação: ela troca garantias do compilador por verificações em execução. E cuidado com **ciclos**: dois `Rc` que se apontam nunca chegam a contagem zero e vazam memória; para quebrar ciclos existe `Weak<T>`, que não conta como dono.
:::

:::solved_exercise Contando donos
Quanto vale `Rc::strong_count(&a)` no final?

```rust
use std::rc::Rc;
fn main() {
    let a = Rc::new(5);
    let b = Rc::clone(&a);
    let c = Rc::clone(&b);
    drop(b);
    println!("{}", Rc::strong_count(&a));
}
```
---resolution---
Começa em 1 (`a`). `Rc::clone(&a)` leva a 2, e `Rc::clone(&b)` a 3. `drop(b)` descarta uma das referências, voltando a **2** (restam `a` e `c`).

Resposta: `2`.
:::
