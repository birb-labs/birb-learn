---
title: Trait objects e despacho dinâmico
---

:::text
## Quando o tipo só é conhecido em execução

Com genéricos, o compilador sabe cada tipo concreto (**despacho estático**). Mas e se você precisa de uma **lista com tipos diferentes** que compartilham um comportamento, como vários componentes de interface ou formas geométricas? Um `Vec<T>` exige um único `T`.

A solução é o **trait object**: `dyn Trait`. Como o tamanho de cada tipo varia, ele só pode ser usado atrás de um ponteiro, como `&dyn Trait` ou `Box<dyn Trait>`:

```rust
trait Shape {
    fn area(&self) -> f64;
    fn name(&self) -> String;
}

struct Circle(f64);
struct Rect(f64, f64);

impl Shape for Circle {
    fn area(&self) -> f64 { std::f64::consts::PI * self.0 * self.0 }
    fn name(&self) -> String { "circle".to_string() }
}
impl Shape for Rect {
    fn area(&self) -> f64 { self.0 * self.1 }
    fn name(&self) -> String { "rect".to_string() }
}

fn main() {
    let shapes: Vec<Box<dyn Shape>> = vec![
        Box::new(Circle(1.0)),
        Box::new(Rect(2.0, 3.0)),
    ];
    for s in &shapes {
        println!("{} {:.2}", s.name(), s.area());
    }
}
```
:::

:::text
## Como funciona por dentro

Um `Box<dyn Shape>` é um **ponteiro gordo**: guarda dois ponteiros. Um para o dado e outro para a **vtable**, uma tabela com os endereços dos métodos do tipo concreto. Chamar `s.area()` consulta a tabela e salta para o método certo, em tempo de execução.

<svg viewBox="0 0 760 240" width="100%" role="img" aria-label="Um Box&lt;dyn Shape&gt; guarda um ponteiro para o dado e um para a tabela de métodos."><defs><marker id="ar-vtable" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30" y="40" width="180" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="120.0" y="65.0">ponteiro para o dado</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="30" y="90" width="180" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="120.0" y="105.5">ponteiro para a</tspan><tspan x="120.0" y="124.5">vtable</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="320" y="30" width="180" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="410.0" y="60.0">Circle(1.0)</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="320" y="110" width="180" height="100" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="410.0" y="127.0">vtable de Circle</tspan><tspan x="410.0" y="146.0">drop</tspan><tspan x="410.0" y="165.0">tamanho</tspan><tspan x="410.0" y="184.0">area</tspan><tspan x="410.0" y="203.0">name</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="210" y1="60" x2="320" y2="55" markerEnd="url(#ar-vtable)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="210" y1="110" x2="320" y2="150" markerEnd="url(#ar-vtable)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="620" y="155.0">chamada = ler o endereço na tabela e saltar</tspan></text></svg>

*Figura: Um Box&lt;dyn Shape&gt; guarda um ponteiro para o dado e um para a tabela de métodos.*

| | Despacho estático (`T: Trait`) | Despacho dinâmico (`dyn Trait`) |
|---|---|---|
| Decisão | Compilação | Execução |
| Velocidade | Máxima (pode inline) | Pequeno custo por chamada |
| Tamanho do binário | Cresce com cada tipo | Menor |
| Coleção heterogênea | Não | Sim |
| Quando usar | Padrão, sempre que possível | Tipos variados em uma coleção, plugins |

## Segurança de objeto

Nem todo trait pode virar `dyn`. É preciso ser **compatível com objeto** (*object safe*): métodos não podem devolver `Self` nem ter parâmetros de tipo genérico, pois o compilador não saberia o tipo concreto no ponto da chamada.
:::

:::solved_exercise Lista de animais
Crie um trait `Animal` com `speak(&self) -> String` e guarde um cão e um gato em `Vec<Box<dyn Animal>>`, imprimindo o que cada um diz.
---resolution---
```rust
trait Animal {
    fn speak(&self) -> String;
}

struct Dog;
struct Cat;

impl Animal for Dog {
    fn speak(&self) -> String { "woof".to_string() }
}
impl Animal for Cat {
    fn speak(&self) -> String { "meow".to_string() }
}

fn main() {
    let zoo: Vec<Box<dyn Animal>> = vec![Box::new(Dog), Box::new(Cat)];
    for animal in &zoo {
        println!("{}", animal.speak());
    }
}
```

`Dog` e `Cat` são tipos diferentes, então só cabem no mesmo vetor pela indireção do `Box<dyn Animal>`. Cada chamada a `speak` é resolvida pela vtable do tipo real.
:::
