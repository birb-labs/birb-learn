---
title: Referências e empréstimos
---

:::text
## Usar sem tomar posse

Uma **referência** permite acessar um valor sem se tornar seu dono. Criar uma referência é **emprestar** o valor. Escreve-se `&valor`, e o tipo é `&T`:

```rust
fn length(text: &String) -> usize {
    text.len()
} // a referência sai de escopo, mas não libera nada: não é dona

fn main() {
    let s = String::from("hello");
    let n = length(&s);     // empresta s
    println!("{s} tem {n}"); // s continua válida
}
```

Uma referência é um ponteiro que o compilador garante **sempre válido**: ela nunca aponta para memória liberada.

Para modificar, é preciso uma **referência mutável**, `&mut T`, e a variável também precisa ser `mut`:

```rust
fn add_world(text: &mut String) {
    text.push_str(", world");
}

fn main() {
    let mut s = String::from("hello");
    add_world(&mut s);
    println!("{s}");
}
```
:::

:::text
## As regras de empréstimo

Em qualquer momento, você pode ter **uma** destas situações:

- **Qualquer número** de referências imutáveis (`&T`), **ou**
- **Exatamente uma** referência mutável (`&mut T`).

Além disso, referências **sempre devem ser válidas** (nunca sobreviver ao dono).

```rust
fn main() {
    let mut s = String::from("hi");

    let r1 = &s;
    let r2 = &s;           // várias leituras: ok
    println!("{r1} {r2}");

    let r3 = &mut s;       // ok: r1 e r2 não são mais usadas
    r3.push('!');
    println!("{r3}");
}
```

O compilador considera um empréstimo ativo **até o seu último uso** (e não até o fim do escopo). Isso se chama *non-lexical lifetimes*. Misturar uma leitura ativa com uma escrita é erro:

```rust
let mut s = String::from("hi");
let r1 = &s;
let r2 = &mut s;   // erro: cannot borrow `s` as mutable because it is also borrowed as immutable
println!("{r1} {r2}");
```

<svg viewBox="0 0 760 230" width="100%" role="img" aria-label="Ou muitos leitores, ou um único escritor: nunca os dois ao mesmo tempo."><defs><marker id="ar-regras_emprestimo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30" y="30" width="200" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="130.0" y="57.0">valor</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="330" y="20" width="160" height="38" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="410.0" y="44.0">&amp;T leitor 1</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="330" y="64" width="160" height="38" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="410.0" y="88.0">&amp;T leitor 2</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="330" y="108" width="160" height="38" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="410.0" y="132.0">&amp;T leitor N</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="230" y1="52" x2="330" y2="39" markerEnd="url(#ar-regras_emprestimo)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="230" y1="52" x2="330" y2="83" markerEnd="url(#ar-regras_emprestimo)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="230" y1="52" x2="330" y2="127" markerEnd="url(#ar-regras_emprestimo)"/><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="560" y="60" width="170" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="645.0" y="90.0">&amp;mut T escritor</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" strokeDasharray="6 5" x1="230" y1="60" x2="560" y2="80" markerEnd="url(#ar-regras_emprestimo)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="395.0" y="62.0">ou</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380" y="205.0">Leitores simultâneos: ok. Escritor: exclusivo.</tspan></text></svg>

*Figura: Ou muitos leitores, ou um único escritor: nunca os dois ao mesmo tempo.*
:::

:::text
## Por que essa regra existe

É exatamente a regra que impede **corridas de dados**: duas partes do programa acessando o mesmo dado ao mesmo tempo, com pelo menos uma escrevendo. Também evita o clássico erro do **iterador invalidado**: modificar um vetor enquanto se percorre.

```rust
let mut v = vec![1, 2, 3];
for x in &v {
    v.push(*x);   // erro: não é possível emprestar v como mutável enquanto o laço o lê
}
```

Outra proteção é impedir **referências penduradas** (*dangling*):

```rust
fn dangle() -> &String {          // erro: missing lifetime specifier
    let s = String::from("hi");
    &s                            // s será liberada ao fim; a referência apontaria para o nada
}
```

A solução é devolver o valor (`String`), transferindo a posse para quem chamou.
:::

:::solved_exercise Corrija o empréstimo
Por que este código não compila e como corrigi-lo?

```rust
fn main() {
    let mut scores = vec![10, 20, 30];
    let first = &scores[0];
    scores.push(40);
    println!("{first}");
}
```
---resolution---
`first` é uma referência imutável a um elemento do vetor, **usada depois** do `push`. Mas `push` precisa de `&mut scores` e pode realocar o vetor, deixando `first` apontando para memória liberada. O compilador impede essa situação.

Correção: usar `first` **antes** de modificar, ou copiar o valor:

```rust
fn main() {
    let mut scores = vec![10, 20, 30];
    let first = scores[0];   // i32 é Copy: copia o número
    scores.push(40);
    println!("{first}");     // 10
}
```

A lição: o compilador não impede você de fazer algo útil, impede o **bug que realocar causaria**.
:::
