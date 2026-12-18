---
title: Enums e match
---

:::text
## Enums: um valor entre várias possibilidades

Um **enum** define um tipo cujo valor é exatamente **uma** de suas variantes. Em Rust, cada variante pode carregar dados, o que torna os enums muito mais poderosos que os de outras linguagens (são *tipos soma* ou *uniões etiquetadas*):

```rust
enum Message {
    Quit,                       // sem dados
    Move { x: i32, y: i32 },    // campos nomeados
    Write(String),              // um valor
    Color(u8, u8, u8),          // vários valores
}
```

Todas as variantes pertencem ao mesmo tipo `Message`, então uma função pode receber qualquer uma delas. Como structs, enums também têm blocos `impl` com métodos.

<svg viewBox="0 0 760 250" width="100%" role="img" aria-label="Um valor de Message guarda uma etiqueta (qual variante) e os dados da variante atual."><defs><marker id="ar-enum_memoria" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="30" y="30" width="150" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="57.0">etiqueta: Quit</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="30" y="90" width="150" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="117.0">etiqueta: Move</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="190" y="90" width="120" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="250.0" y="117.0">x: i32</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="320" y="90" width="120" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="380.0" y="117.0">y: i32</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="30" y="150" width="150" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="177.0">etiqueta: Write</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="190" y="150" width="250" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="315.0" y="167.5">String (ponteiro, tamanho,</tspan><tspan x="315.0" y="186.5">capacidade)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="30" y="210" width="150" height="34" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="232.0">etiqueta: Color</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="190" y="210" width="60" height="34" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="220.0" y="232.0">r</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="260" y="210" width="60" height="34" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="290.0" y="232.0">g</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="330" y="210" width="60" height="34" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="360.0" y="232.0">b</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="600" y="125.0">O tamanho do enum é o da maior variante mais a etiqueta</tspan></text></svg>

*Figura: Um valor de Message guarda uma etiqueta (qual variante) e os dados da variante atual.*
:::

:::text
## match: o desvio exaustivo

`match` compara um valor com **padrões** e executa o primeiro que casar. A regra de ouro: **os braços precisam cobrir todos os casos possíveis**, e o compilador verifica isso.

```rust
fn describe(msg: Message) -> String {
    match msg {
        Message::Quit => String::from("quit"),
        Message::Move { x, y } => format!("move to {x},{y}"),
        Message::Write(text) => format!("write {text}"),
        Message::Color(r, g, b) => format!("color {r},{g},{b}"),
    }
}
```

Dentro do braço, os dados da variante são extraídos em variáveis. Se mais tarde você adicionar uma variante ao enum, **todo `match` que não a trata deixa de compilar**, apontando exatamente os lugares a atualizar. É uma das grandes fontes de segurança em refatorações.

Padrões úteis:

| Padrão | Exemplo | Casa com |
|---|---|---|
| Valor literal | `1 => ...` | O valor 1 |
| Alternativas | `1 \| 2 => ...` | 1 ou 2 |
| Intervalo | `3..=9 => ...` | De 3 a 9 |
| Guarda | `n if n < 0 => ...` | Condição extra |
| Curinga | `_ => ...` | Qualquer coisa restante |
| Vinculação | `n @ 1..=5 => ...` | Intervalo, guardando o valor em `n` |
:::

:::text
## if let e let else

Quando só um caso interessa, `match` fica verboso. `if let` trata um padrão e ignora o resto:

```rust
let config_max = Some(3u8);
if let Some(max) = config_max {
    println!("max is {max}");
}
```

`let ... else` extrai ou sai cedo, mantendo o fluxo principal sem aninhamento:

```rust
fn first_word_len(text: &str) -> usize {
    let Some(word) = text.split_whitespace().next() else {
        return 0;
    };
    word.len()
}
```

`matches!(valor, padrão)` devolve um `bool` e serve para testes curtos.
:::

:::solved_exercise Semáforo
Crie um enum `Light` com `Red`, `Yellow` e `Green`, e uma função que devolva quantos segundos cada uma fica acesa (30, 5 e 25).
---resolution---
```rust
enum Light {
    Red,
    Yellow,
    Green,
}

fn seconds(light: Light) -> u32 {
    match light {
        Light::Red => 30,
        Light::Yellow => 5,
        Light::Green => 25,
    }
}

fn main() {
    println!("{}", seconds(Light::Green)); // 25
}
```

Se removêssemos o braço de `Yellow`, o compilador reclamaria de "non-exhaustive patterns", citando a variante que falta. O `match` é uma expressão, então devolve o valor diretamente.
:::
