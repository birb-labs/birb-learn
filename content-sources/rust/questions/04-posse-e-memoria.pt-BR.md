:::question rs-40 multiple_choice easy rust-posse lessons=pilha-e-heap
Onde ficam armazenados os caracteres de uma `String`?
---options---
- [ ] Na pilha, dentro da variável.
- [x] No heap; a pilha guarda apenas ponteiro, tamanho e capacidade.
- [ ] Em um registrador da CPU.
- [ ] No arquivo `Cargo.lock`.
---hints---
- O tamanho de uma `String` pode mudar durante a execução.
- Dados de tamanho variável não cabem na pilha.
- A pilha guarda um "cabeçalho" de três campos.
---resolution---
O conteúdo de `String` (e de `Vec`) fica no **heap**, pois seu tamanho varia. Na pilha ficam o ponteiro para o heap, o tamanho (`len`) e a capacidade (`capacity`).
:::

:::question rs-41 multiple_choice easy rust-posse lessons=posse-ownership
Qual destas **não** é uma regra de posse do Rust?
---options---
- [ ] Cada valor tem um dono.
- [ ] Só pode haver um dono por vez.
- [ ] Quando o dono sai de escopo, o valor é descartado.
- [x] Um valor deve ser liberado manualmente com `free`.
---hints---
- Uma das opções descreve o modelo de C, não o de Rust.
- A liberação é automática.
- O descarte acontece no fim do escopo do dono.
---resolution---
Em Rust, a liberação é **automática** quando o dono sai de escopo (via `drop`). Não há `free` manual. As outras três opções são as regras de posse.
:::

:::question rs-42 multiple_choice medium rust-posse lessons=posse-ownership
O que acontece neste código?

```rust
fn main() {
    let a = String::from("hi");
    let b = a;
    println!("{a}");
}
```
---options---
- [ ] Imprime `hi`.
- [ ] Imprime uma string vazia.
- [x] Erro de compilação: `a` foi movida para `b`.
- [ ] Pânico em execução.
---hints---
- `String` não implementa `Copy`.
- A atribuição transfere a posse.
- Depois do movimento, `a` não pode mais ser usada.
---resolution---
`let b = a;` **move** a posse da `String` para `b`, e `a` fica inválida. Usá-la depois dá o erro `borrow of moved value: a`. Para manter as duas, use `a.clone()`.
:::

:::question rs-43 multiple_choice easy rust-posse lessons=posse-ownership,pilha-e-heap
Qual destes tipos implementa `Copy` (é copiado na atribuição, em vez de movido)?
---options---
- [ ] `String`
- [ ] `Vec<i32>`
- [x] `i32`
- [ ] `Box<i32>`
---hints---
- Tipos que gerenciam memória no heap não são `Copy`.
- Valores pequenos que ficam inteiros na pilha são baratos de copiar.
- Pense nos tipos numéricos primitivos.
---resolution---
`i32` (e os demais inteiros, floats, `bool`, `char`) é `Copy`. `String`, `Vec` e `Box` gerenciam heap e **movem** na atribuição.
:::

:::question rs-44 multiple_choice medium rust-posse lessons=referencias-e-emprestimos
Quantas referências **mutáveis** (`&mut T`) a um mesmo valor podem existir ao mesmo tempo?
---options---
- [ ] Quantas se quiser.
- [x] Exatamente uma, e sem nenhuma referência imutável ativa ao mesmo tempo.
- [ ] Duas.
- [ ] Nenhuma: referências nunca são mutáveis.
---hints---
- A regra impede corridas de dados.
- Leitores simultâneos são aceitos; escritores não.
- Se há um escritor, não pode haver leitores.
---resolution---
Em qualquer momento: **ou** várias referências imutáveis, **ou** uma única mutável. Isso previne corridas de dados e invalidação de iteradores.
:::

:::question rs-45 multiple_choice hard rust-posse lessons=referencias-e-emprestimos
Por que este código não compila?

```rust
fn main() {
    let mut v = vec![1, 2, 3];
    let first = &v[0];
    v.push(4);
    println!("{first}");
}
```
---options---
- [ ] `push` não existe para vetores.
- [x] `first` é uma referência imutável ainda em uso quando `push` pede uma referência mutável.
- [ ] `v[0]` não pode ser emprestado.
- [ ] O vetor precisa de capacidade explícita.
---hints---
- O empréstimo `&v[0]` continua ativo até o último uso de `first`.
- `push` precisa de `&mut v`.
- `push` pode realocar o vetor, deixando `first` apontando para memória liberada.
---resolution---
`first` empresta `v` de forma imutável e é usada **depois** do `push`, que exige `&mut v`. O compilador impede porque `push` pode realocar o vetor e invalidar `first`. Copie o valor antes (`let first = v[0];`) ou use `first` antes do `push`.
:::

:::question rs-46 true_false medium rust-posse answer=true lessons=referencias-e-emprestimos
O Rust não permite devolver uma referência para uma variável local de uma função, pois ela seria liberada ao fim da função.
---hints---
- Pense no que acontece com variáveis locais no fim da função.
- Uma referência assim apontaria para memória já liberada.
- É o erro de "referência pendurada".
---resolution---
**Verdadeiro.** Seria uma referência pendurada (*dangling*). O compilador recusa (`missing lifetime specifier` / `returns a reference to data owned by the current function`). A solução é devolver o valor, transferindo a posse.
:::

:::question rs-47 multiple_choice medium rust-lifetimes lessons=lifetimes
Em `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str`, o que a anotação `'a` expressa?
---options---
- [ ] Que o resultado vive para sempre.
- [ ] Que a função aloca memória no heap.
- [x] Que o resultado é válido pelo tempo em que ambas as entradas forem válidas.
- [ ] Que `x` e `y` têm obrigatoriamente o mesmo conteúdo.
---hints---
- Lifetimes descrevem relações, não alteram quanto tempo algo vive.
- O resultado pode apontar para `x` ou para `y`.
- Ele só é seguro de usar enquanto as duas ainda existirem.
---resolution---
A anotação liga as três referências: o retorno não pode viver mais que a **menor** das entradas. Anotações de lifetime não mudam a duração de nada; só informam o compilador para verificar o uso.
:::

:::question rs-48 multiple_choice medium rust-lifetimes lessons=ponteiros-inteligentes
Qual ponteiro inteligente permite **vários donos** em uma única thread, liberando o valor quando o último deixa de existir?
---options---
- [ ] `Box<T>`
- [x] `Rc<T>`
- [ ] `&T`
- [ ] `Cell<T>`
---hints---
- A sigla vem de *reference counted*.
- Cada `clone` aumenta uma contagem.
- Em várias threads, a versão atômica se chama `Arc`.
---resolution---
`Rc<T>` mantém uma contagem de donos; quando chega a zero, o valor é liberado. `Box<T>` tem um único dono. Para threads, use `Arc<T>`.
:::

:::question rs-49 numeric medium rust-lifetimes answer=2 lessons=ponteiros-inteligentes
Qual é o valor de `Rc::strong_count(&a)` no final?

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
---hints---
- `Rc::clone` aumenta a contagem em 1.
- `drop` diminui a contagem em 1.
- Começa em 1, sobe para 3 e depois desce uma vez.
---resolution---
1 (a) + 1 (b) + 1 (c) = 3; `drop(b)` reduz para **2** (restam `a` e `c`).
---check---
3 - 1
:::

:::question rs-50 multiple_choice hard rust-lifetimes lessons=ponteiros-inteligentes
Qual ponteiro inteligente move a verificação das regras de empréstimo para o **tempo de execução**, causando pânico se elas forem violadas?
---options---
- [ ] `Box<T>`
- [ ] `Rc<T>`
- [x] `RefCell<T>`
- [ ] `Weak<T>`
---hints---
- Fornece "mutabilidade interior".
- Os métodos `borrow` e `borrow_mut` aplicam as regras em execução.
- Costuma ser usado junto com `Rc`.
---resolution---
`RefCell<T>` permite emprestar e mutar mesmo através de uma referência imutável ao `RefCell`, verificando as regras (`uma mutável OU várias imutáveis`) **em execução**: se forem violadas, ocorre pânico em vez de erro de compilação.
:::
