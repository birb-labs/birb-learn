---
title: Módulos e visibilidade
---

:::text
## Organizando o código em módulos

À medida que o programa cresce, colocar tudo em `main.rs` deixa de funcionar. **Módulos** agrupam itens (funções, structs, enums, constantes) sob um nome e controlam o que é visível de fora. A árvore de módulos de um crate começa na **raiz** (`main.rs` ou `lib.rs`).

```rust
mod shapes {
    pub struct Circle {
        pub radius: f64,
    }

    impl Circle {
        pub fn area(&self) -> f64 {
            std::f64::consts::PI * self.radius * self.radius
        }
    }

    fn helper() {}   // privada: só visível dentro de shapes
}

fn main() {
    let c = shapes::Circle { radius: 2.0 };
    println!("{:.2}", c.area());
}
```

**Tudo é privado por padrão.** `pub` torna um item visível para o módulo pai e além. Em uma struct, cada campo também precisa de `pub` individualmente: uma struct pública com campos privados só pode ser criada por funções do próprio módulo, o que permite proteger invariantes.

<svg viewBox="0 0 760 240" width="100%" role="img" aria-label="A árvore de módulos do exemplo: a raiz do crate e seus filhos."><defs><marker id="ar-arvore_modulos" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="280" y="10" width="200" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="380.0" y="37.0">crate (raiz: main.rs)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="80" y="100" width="200" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="180.0" y="127.0">mod shapes</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="480" y="100" width="200" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="580.0" y="127.0">fn main</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="10" y="190" width="150" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="85.0" y="215.0">pub struct Circle</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="180" y="190" width="150" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="255.0" y="205.5">fn helper</tspan><tspan x="255.0" y="224.5">(privada)</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="340" y1="54" x2="200" y2="100" markerEnd="url(#ar-arvore_modulos)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="420" y1="54" x2="560" y2="100" markerEnd="url(#ar-arvore_modulos)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="160" y1="144" x2="90" y2="190" markerEnd="url(#ar-arvore_modulos)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="200" y1="144" x2="250" y2="190" markerEnd="url(#ar-arvore_modulos)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="600" y="195.0">main acessa shapes::Circle, mas não helper</tspan></text></svg>

*Figura: A árvore de módulos do exemplo: a raiz do crate e seus filhos.*
:::

:::text
## Módulos em arquivos

Para separar em arquivos, declare o módulo na raiz e crie o arquivo com o mesmo nome:

```text
src/
  main.rs        // contém: mod shapes;
  shapes.rs      // o conteúdo do módulo
  net/
    mod.rs       // ou net.rs ao lado da pasta
    client.rs    // declarado em net com: mod client;
```

`mod shapes;` (com ponto e vírgula, sem chaves) significa "o conteúdo está no arquivo `shapes.rs`". O arquivo só entra na compilação se alguém o declarar com `mod`.

## Caminhos e use

Um **caminho** localiza um item. Pode ser *absoluto*, a partir da raiz do crate (`crate::shapes::Circle`), ou *relativo* (`self::`, `super::` para o módulo pai). Para não repetir o caminho, traga o item ao escopo com `use`:

```rust
use crate::shapes::Circle;
use std::collections::{HashMap, HashSet};
use std::io::{self, Write};
use std::fmt::Result as FmtResult;
```

Convenções: importe o **módulo pai** de funções (`use std::mem; mem::swap(..)`), mas o **próprio item** de structs e enums. Use `as` para renomear em conflitos de nomes.
:::

:::text
## Graus de visibilidade

| Modificador | Visível em |
|---|---|
| (nenhum) | Apenas no módulo atual e nos filhos |
| `pub` | Qualquer lugar que alcance o módulo |
| `pub(crate)` | Em todo o crate, mas não fora dele |
| `pub(super)` | No módulo pai |
| `pub(in caminho)` | Em um módulo ancestral específico |

Prefira o **mínimo de visibilidade** necessário. Em uma biblioteca, o que é `pub` forma sua API pública e deve ser mantido compatível. Um truque comum: manter os módulos internos privados e reexportar só o que interessa com `pub use`.
:::

:::solved_exercise Encapsulando um contador
Crie um módulo `counter` com uma struct `Counter` cujo valor interno não possa ser alterado de fora, com `new`, `increment` e `value`.
---resolution---
```rust
mod counter {
    pub struct Counter {
        value: u32, // privado
    }

    impl Counter {
        pub fn new() -> Self {
            Self { value: 0 }
        }
        pub fn increment(&mut self) {
            self.value += 1;
        }
        pub fn value(&self) -> u32 {
            self.value
        }
    }
}

fn main() {
    let mut c = counter::Counter::new();
    c.increment();
    c.increment();
    println!("{}", c.value()); // 2
    // c.value = 100;  // erro: o campo é privado
}
```

Como `value` não é `pub`, só o código dentro de `counter` pode criar ou alterar o campo diretamente. Fora do módulo, só as funções públicas operam, o que garante que o contador nunca seja alterado de forma inesperada.
:::
