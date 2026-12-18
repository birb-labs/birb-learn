---
title: HashMap e HashSet
---

:::text
## Associando chaves a valores

`HashMap<K, V>` guarda pares chave-valor e permite buscar um valor pela chave em tempo médio constante. Fica em `std::collections`, então precisa ser importado:

```rust
use std::collections::HashMap;

fn main() {
    let mut scores: HashMap<String, u32> = HashMap::new();
    scores.insert(String::from("Ana"), 90);
    scores.insert(String::from("Bia"), 75);

    match scores.get("Ana") {
        Some(points) => println!("Ana: {points}"),
        None => println!("sem registro"),
    }

    for (name, points) in &scores {
        println!("{name}: {points}");
    }
}
```

Pontos importantes:

- A **ordem de iteração não é garantida** (e muda a cada execução, por segurança contra ataques). Se precisar de ordem, use `BTreeMap`, que mantém as chaves ordenadas.
- A chave precisa implementar `Eq` e `Hash`. Inteiros, `String`, `bool`, `char` e tuplas deles já implementam; `f64` **não**.
- `insert` com uma chave existente **substitui** o valor e devolve o antigo.
- Valores e chaves **movem** para dentro do mapa (a posse é transferida).
:::

:::text
## A API entry

Um padrão muito comum é "se a chave não existe, inserir um valor inicial; depois atualizá-lo". A API `entry` faz isso com uma única busca:

```rust
use std::collections::HashMap;

fn main() {
    let text = "the cat and the dog and the bird";
    let mut counts: HashMap<&str, u32> = HashMap::new();

    for word in text.split_whitespace() {
        *counts.entry(word).or_insert(0) += 1;
    }

    let mut pairs: Vec<_> = counts.into_iter().collect();
    pairs.sort();
    println!("{:?}", pairs);
    // [("and", 2), ("bird", 1), ("cat", 1), ("dog", 1), ("the", 3)]
}
```

`entry(chave)` devolve um valor que representa "ocupado ou vago"; `or_insert(0)` devolve uma **referência mutável** ao valor, que atualizamos com `*...  += 1`.

<svg viewBox="0 0 840 110" width="100%" role="img" aria-label="Para cada palavra: buscar a chave, criar com 0 se faltar e somar um."><defs><marker id="ar-contador_palavras" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M187.5 55.0L232.5 55.0" markerEnd="url(#ar-contador_palavras)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M402.5 55.0L652.5 55.0" markerEnd="url(#ar-contador_palavras)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="527.5" y="49.0">sim</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M402.5 55.0L447.5 55.0" markerEnd="url(#ar-contador_palavras)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="425.0" y="49.0">não</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M597.5 55.0L652.5 55.0" markerEnd="url(#ar-contador_palavras)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="37.5" y="27.0" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="112.5" y="60.0">Próxima palavra</tspan></text><polygon fill="currentColor" fillOpacity="0.06" stroke="#2a9bc0" strokeWidth="2" points="317.5,15.0 402.5,55.0 317.5,95.0 232.5,55.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="317.5" y="41.0">Chave já</tspan><tspan x="317.5" y="60.0">existe no</tspan><tspan x="317.5" y="79.0">mapa?</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="447.5" y="27.0" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="522.5" y="50.5">Inserir com valor</tspan><tspan x="522.5" y="69.5">0</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="652.5" y="27.0" width="150" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="727.5" y="60.0">Somar 1 ao valor</tspan></text></svg>

*Figura: Para cada palavra: buscar a chave, criar com 0 se faltar e somar um.*
:::

:::text
## HashSet

`HashSet<T>` é um conjunto: não guarda repetidos e responde rápido "este elemento está aqui?". Também oferece operações de teoria dos conjuntos:

```rust
use std::collections::HashSet;

fn main() {
    let a: HashSet<i32> = [1, 2, 3, 4].into_iter().collect();
    let b: HashSet<i32> = [3, 4, 5].into_iter().collect();

    let mut common: Vec<_> = a.intersection(&b).copied().collect();
    common.sort();
    println!("{:?}", common);          // [3, 4]
    println!("{}", a.contains(&2));    // true
}
```

Escolha a coleção pela necessidade: sequência (`Vec`), busca por chave (`HashMap`), unicidade (`HashSet`), ordem por chave (`BTreeMap`, `BTreeSet`), fila de duas pontas (`VecDeque`).
:::

:::solved_exercise Agrupar por tamanho
Dada uma lista de palavras, crie um mapa de tamanho para a lista de palavras desse tamanho.
---resolution---
```rust
use std::collections::HashMap;

fn main() {
    let words = ["sol", "mar", "lua", "estrela", "terra"];
    let mut by_len: HashMap<usize, Vec<&str>> = HashMap::new();

    for word in words {
        by_len.entry(word.len()).or_default().push(word);
    }

    let mut keys: Vec<_> = by_len.keys().copied().collect();
    keys.sort();
    for k in keys {
        println!("{k}: {:?}", by_len[&k]);
    }
}
```

`or_default()` insere o valor padrão do tipo (um `Vec` vazio) quando a chave não existe e devolve uma referência mutável a ele, e então `push` adiciona a palavra. A saída é `3: ["sol", "mar", "lua"]`, `5: ["terra"]` e `7: ["estrela"]`.
:::
