---
title: Traits
---

:::text
## Definindo comportamento compartilhado

Um **trait** descreve um conjunto de métodos que um tipo pode ter. É o mecanismo de Rust para abstração, parecido com *interfaces* em outras linguagens:

```rust
trait Summary {
    fn author(&self) -> String;

    fn summarize(&self) -> String {          // implementação padrão
        format!("(read more from {}...)", self.author())
    }
}

struct Tweet {
    user: String,
    text: String,
}

struct Article {
    title: String,
    writer: String,
}

impl Summary for Tweet {
    fn author(&self) -> String {
        format!("@{}", self.user)
    }
}

impl Summary for Article {
    fn author(&self) -> String {
        self.writer.clone()
    }
    fn summarize(&self) -> String {          // sobrescreve o padrão
        format!("{}, by {}", self.title, self.writer)
    }
}
```

Cada `impl Trait for Tipo` mostra que o tipo **sabe fazer** aquilo. Métodos com implementação padrão podem ser sobrescritos ou usados como estão.
:::

:::text
## Traits como limites

Com traits, funções genéricas exigem apenas o comportamento de que precisam:

```rust
fn notify(item: &impl Summary) {
    println!("Breaking! {}", item.summarize());
}

// forma equivalente, mais explícita:
fn notify_generic<T: Summary>(item: &T) {
    println!("Breaking! {}", item.summarize());
}

fn pair_summary<T>(a: &T, b: &T) -> String
where
    T: Summary,
{
    format!("{} | {}", a.summarize(), b.summarize())
}
```

Também se pode **devolver** um tipo opaco: `fn make() -> impl Summary { ... }`. O chamador só sabe que o resultado implementa `Summary`.

Vários limites se combinam com `+`: `T: Summary + Clone + std::fmt::Debug`.

<svg viewBox="0 0 760 230" width="100%" role="img" aria-label="Um trait define o contrato; cada tipo o implementa à sua maneira."><defs><marker id="ar-trait_impls" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="260" y="20" width="240" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="380.0" y="40.5">trait Summary: author,</tspan><tspan x="380.0" y="59.5">summarize</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="30" y="140" width="200" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="130.0" y="170.0">Tweet</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="280" y="140" width="200" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="380.0" y="170.0">Article</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="530" y="140" width="200" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="630.0" y="170.0">qualquer tipo seu</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="380" y1="70" x2="130" y2="140" markerEnd="url(#ar-trait_impls)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="255.0" y="97.0">impl</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="380" y1="70" x2="380" y2="140" markerEnd="url(#ar-trait_impls)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380.0" y="97.0">impl</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="380" y1="70" x2="630" y2="140" markerEnd="url(#ar-trait_impls)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="505.0" y="97.0">impl</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380" y="220.0">notify(&amp;impl Summary) aceita todos eles</tspan></text></svg>

*Figura: Um trait define o contrato; cada tipo o implementa à sua maneira.*
:::

:::text
## A regra do órfão e traits associados

Você só pode implementar um trait para um tipo se **o trait ou o tipo for seu** (definido no seu crate). Assim, é possível implementar `Summary` para `Vec<i32>` (o trait é seu), mas não `Display` para `Vec<i32>` (nenhum dos dois é seu). Essa regra, chamada *orphan rule*, impede que dois crates implementem o mesmo trait para o mesmo tipo e entrem em conflito. A saída é o padrão **newtype**: envolver o tipo em uma struct sua.

Traits também podem declarar **tipos associados** e constantes. O `Iterator` é o exemplo mais famoso: declara `type Item;` e o método `next(&mut self) -> Option<Self::Item>`, e cada tipo iterável define o seu `Item`.

```rust
trait Shape {
    const SIDES: u32;
    fn area(&self) -> f64;
}

struct Square(f64);
impl Shape for Square {
    const SIDES: u32 = 4;
    fn area(&self) -> f64 { self.0 * self.0 }
}
```
:::

:::solved_exercise Um trait Describe
Defina um trait `Describe` com o método `describe(&self) -> String` e implemente-o para `i32` e para `bool`.
---resolution---
```rust
trait Describe {
    fn describe(&self) -> String;
}

impl Describe for i32 {
    fn describe(&self) -> String {
        format!("integer {self}")
    }
}

impl Describe for bool {
    fn describe(&self) -> String {
        if *self { String::from("yes") } else { String::from("no") }
    }
}

fn main() {
    println!("{}", 7.describe());     // integer 7
    println!("{}", true.describe());  // yes
}
```

É permitido implementar um trait **seu** para tipos da biblioteca padrão, pois o trait pertence ao seu crate. Isso funciona como "adicionar métodos" a tipos existentes de forma segura.
:::
