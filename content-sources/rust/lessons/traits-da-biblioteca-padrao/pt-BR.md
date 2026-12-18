---
title: Traits da biblioteca padrão
---

:::text
## Os traits que você encontra o tempo todo

Boa parte do que torna Rust confortável vem de traits da biblioteca padrão. Conhecê-los permite que seus tipos se integrem à linguagem:

| Trait | Dá a seus tipos | Como obter |
|---|---|---|
| `Debug` | Impressão com `{:?}` | `#[derive(Debug)]` |
| `Display` | Impressão para o usuário com `{}` | Implementar à mão |
| `Clone` | Duplicação explícita com `.clone()` | `#[derive(Clone)]` |
| `Copy` | Duplicação implícita na atribuição | `#[derive(Clone, Copy)]` |
| `PartialEq` / `Eq` | Comparação com `==` | `#[derive(PartialEq, Eq)]` |
| `PartialOrd` / `Ord` | Comparação com `<`, ordenação | `#[derive(PartialOrd, Ord)]` |
| `Hash` | Uso como chave de `HashMap` | `#[derive(Hash)]` |
| `Default` | Valor padrão com `Default::default()` | `#[derive(Default)]` |
| `Drop` | Código executado na liberação | Implementar à mão |
| `From` / `Into` | Conversões que não falham | Implementar `From` |
| `Iterator` | Uso em `for` e métodos como `map` | Implementar `next` |

`derive` gera a implementação automaticamente quando todos os campos já a possuem.
:::

:::text
## Display e From na prática

`Display` define como um valor é exibido para pessoas:

```rust
use std::fmt;

struct Money {
    cents: i64,
}

impl fmt::Display for Money {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "R$ {}.{:02}", self.cents / 100, self.cents % 100)
    }
}

fn main() {
    let m = Money { cents: 1250 };
    println!("{m}");               // R$ 12.50
    let text = m.to_string();      // ganho gratuito: to_string
    println!("{}", text.len());
}
```

Ao implementar `Display`, você ganha `to_string()` de graça. Já `From` define conversões, e `Into` vem automaticamente na direção oposta:

```rust
struct Celsius(f64);
struct Fahrenheit(f64);

impl From<Celsius> for Fahrenheit {
    fn from(c: Celsius) -> Self {
        Fahrenheit(c.0 * 9.0 / 5.0 + 32.0)
    }
}

fn main() {
    let f: Fahrenheit = Celsius(100.0).into();
    println!("{}", f.0); // 212
}
```
:::

:::text
## Drop e o fim da vida de um valor

`Drop` permite executar código quando o valor sai de escopo, ideal para liberar recursos (fechar arquivo, soltar uma trava):

```rust
struct Guard(&'static str);

impl Drop for Guard {
    fn drop(&mut self) {
        println!("releasing {}", self.0);
    }
}

fn main() {
    let _a = Guard("a");
    let _b = Guard("b");
    println!("working");
}
// imprime: working, releasing b, releasing a
```

Os valores são descartados na **ordem inversa** da declaração. Você não chama `drop` do trait diretamente; para liberar antes do fim do escopo, use a função `std::mem::drop(valor)`.

<svg viewBox="0 0 760 170" width="100%" role="img" aria-label="Valores locais são descartados na ordem inversa da criação."><defs><marker id="ar-drop_ordem" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="30" y="40" width="150" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="67.0">1. cria _a</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="200" y="40" width="150" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="275.0" y="67.0">2. cria _b</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="370" y="40" width="150" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="445.0" y="67.0">3. working</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="540" y="40" width="190" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="635.0" y="67.0">4. drop _b, depois _a</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="180" y1="62" x2="200" y2="62" markerEnd="url(#ar-drop_ordem)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="350" y1="62" x2="370" y2="62" markerEnd="url(#ar-drop_ordem)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="520" y1="62" x2="540" y2="62" markerEnd="url(#ar-drop_ordem)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380" y="135.0">Última a nascer, primeira a ser descartada (pilha)</tspan></text></svg>

*Figura: Valores locais são descartados na ordem inversa da criação.*
:::

:::solved_exercise Ordenando uma struct
Faça `Person { name: String, age: u32 }` poder ser ordenada por idade usando `sort_by_key`, e impressa com `{:?}`.
---resolution---
```rust
#[derive(Debug)]
struct Person {
    name: String,
    age: u32,
}

fn main() {
    let mut people = vec![
        Person { name: "Ana".into(), age: 31 },
        Person { name: "Bia".into(), age: 24 },
    ];
    people.sort_by_key(|p| p.age);
    println!("{:?}", people);
}
```

`#[derive(Debug)]` habilita `{:?}`. `sort_by_key` recebe uma closure que extrai a chave de ordenação (aqui `age`, um `u32`, que já é `Ord`); não é preciso implementar `Ord` na struct para ordenar por um campo.
:::
