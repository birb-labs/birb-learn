---
title: Strings: String e &str
---

:::text
## Dois tipos de texto

Rust tem dois tipos principais para texto, e entender a diferença evita muita confusão:

| | `&str` | `String` |
|---|---|---|
| O que é | Uma **slice** de texto, emprestada | Texto **próprio**, que cresce |
| Onde fica o conteúdo | Em qualquer lugar (binário, heap, pilha) | No heap |
| Pode mudar | Não | Sim (se `mut`) |
| Literais | `"olá"` é `&'static str` | Criada com `String::from` ou `to_string` |

```rust
fn main() {
    let literal: &str = "hello";
    let mut owned: String = String::from("hello");
    owned.push_str(", world");
    owned.push('!');
    println!("{literal} / {owned}");

    let slice: &str = &owned[0..5]; // "hello"
    println!("{slice}");
}
```

Funções que apenas **leem** texto devem receber `&str`; assim aceitam literais e `&String` (que é convertido automaticamente).

<svg viewBox="0 0 760 230" width="100%" role="img" aria-label="String é dona do texto no heap; &amp;str apenas aponta para um trecho dele."><defs><marker id="ar-string_str" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="20" y="10" width="320" height="210" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="32" y="32">Pilha</tspan></text><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="400" y="10" width="340" height="210" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="412" y="32">Heap</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="40" y="50" width="140" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="73.0">String: ponteiro</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="40" y="90" width="140" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="113.0">len = 5</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="40" y="130" width="140" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="153.0">capacity = 8</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="190" y="50" width="130" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="255.0" y="73.0">&amp;str: ponteiro</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="190" y="90" width="130" height="36" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="255.0" y="113.0">len = 3</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="430" y="70" width="40" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="450.0" y="97.0">h</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="470" y="70" width="40" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="490.0" y="97.0">e</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="510" y="70" width="40" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="530.0" y="97.0">l</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="550" y="70" width="40" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="570.0" y="97.0">l</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="590" y="70" width="40" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="610.0" y="97.0">o</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="180" y1="68" x2="430" y2="88" markerEnd="url(#ar-string_str)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" strokeDasharray="6 5" x1="320" y1="68" x2="470" y2="76" markerEnd="url(#ar-string_str)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="570" y="165.0">&amp;str de 3 bytes começando em &quot;e&quot;</tspan></text></svg>

*Figura: String é dona do texto no heap; &amp;str apenas aponta para um trecho dele.*
:::

:::text
## Tudo é UTF-8

Strings Rust são sempre texto **UTF-8 válido**. Um caractere pode ocupar de 1 a 4 bytes: `"a"` ocupa 1, `"é"` ocupa 2, `"🦀"` ocupa 4. Por isso:

- `text.len()` conta **bytes**, não caracteres.
- Não é possível indexar com `text[0]`: o que seria o "primeiro caractere"? O compilador recusa.
- Fatiar com `&text[0..2]` funciona, mas entra em **pânico** se o corte cair no meio de um caractere.

```rust
fn main() {
    let word = "olá";
    println!("{}", word.len());          // 4 (o 'á' usa 2 bytes)
    println!("{}", word.chars().count()); // 3 caracteres
    for c in word.chars() {
        print!("{c} ");
    }
    println!();
    println!("{}", word.to_uppercase()); // OLÁ
}
```

Use `.chars()` para iterar por caracteres Unicode e `.bytes()` para bytes. Lembre que mesmo um "caractere visível" pode ser vários `char` (por exemplo, letras com acentos combinados); para esse nível de detalhe existem crates como `unicode-segmentation`.
:::

:::text
## Operações do dia a dia

```rust
fn main() {
    let line = "  name = Ferris  ";
    let trimmed = line.trim();
    let parts: Vec<&str> = trimmed.split('=').map(|p| p.trim()).collect();
    println!("{:?}", parts); // ["name", "Ferris"]

    let greeting = format!("Hello, {}!", parts[1]);
    println!("{greeting}");

    let a = String::from("abc");
    let b = String::from("def");
    let c = a + &b;            // a foi movida; b continua válida
    println!("{c}");

    println!("{}", "rust".contains("us"));
    println!("{}", "a,b,c".replace(',', ";"));
}
```

`format!` monta uma `String` sem consumir os argumentos, e é geralmente melhor que encadear `+`. O operador `+` consome o lado esquerdo.
:::

:::solved_exercise Contar vogais
Escreva `count_vowels(text: &str) -> usize` que conte as vogais `a e i o u` (minúsculas).
---resolution---
```rust
fn count_vowels(text: &str) -> usize {
    text.chars().filter(|c| "aeiou".contains(*c)).count()
}

fn main() {
    println!("{}", count_vowels("programming in rust")); // 5
}
```

`chars()` itera por caracteres, `filter` mantém os que estão em `"aeiou"` e `count()` conta. Em `programming in rust` as vogais são o, a, i, i, u: **5**.
:::
