---
title: Pilha e heap
---

:::text
## Dois lugares para guardar dados

Antes de estudar posse, é preciso entender onde os dados vivem. Um programa usa dois tipos de memória:

| | Pilha (*stack*) | Heap |
|---|---|---|
| Organização | Estrutura LIFO: o último a entrar é o primeiro a sair | Região livre, alocada sob demanda |
| Tamanho dos dados | Conhecido na compilação | Pode ser decidido na execução |
| Velocidade | Muito rápida (só move um ponteiro) | Mais lenta (é preciso achar espaço) |
| Liberação | Automática ao sair da função | Precisa ser liberada explicitamente |
| Exemplos em Rust | Inteiros, `bool`, `char`, arrays, tuplas, structs simples | Conteúdo de `String`, `Vec`, `Box` |

Cada chamada de função cria um **quadro** (*frame*) na pilha com seus parâmetros e variáveis locais; ao retornar, o quadro é descartado de uma vez.

<svg viewBox="0 0 760 260" width="100%" role="img" aria-label="A pilha cresce a cada chamada e encolhe no retorno; o heap guarda dados de tamanho variável."><defs><marker id="ar-pilha_quadros" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="20" y="10" width="320" height="240" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="32" y="32">Pilha</tspan></text><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="400" y="10" width="340" height="240" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="412" y="32">Heap</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="50" y="50" width="260" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="180.0" y="67.5">quadro de main: s</tspan><tspan x="180.0" y="86.5">(ptr,len,cap)</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="50" y="100" width="260" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="180.0" y="127.0">quadro de f: x = 10</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="50" y="150" width="260" height="44" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="180.0" y="177.0">quadro de g: y = 3</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="430" y="70" width="280" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="570.0" y="100.0">r u s t  (conteúdo de s)</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="310" y1="72" x2="430" y2="90" markerEnd="url(#ar-pilha_quadros)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="190" y="225.0">g retorna primeiro: seu quadro some antes do de f</tspan></text></svg>

*Figura: A pilha cresce a cada chamada e encolhe no retorno; o heap guarda dados de tamanho variável.*
:::

:::text
## O que a posse resolve

Dados no heap precisam ser liberados quando ninguém mais os usa. Existem três estratégias na história das linguagens:

1. **Manual** (C, C++): o programador chama `free`/`delete`. Erros típicos: esquecer (vazamento), liberar duas vezes, usar depois de liberar.
2. **Coletor de lixo** (Java, Go, Python): um mecanismo em execução descobre o que não é mais usado. Seguro, mas com custo de tempo e memória, e pausas imprevisíveis.
3. **Posse verificada na compilação** (Rust): regras estáticas determinam **exatamente quando** cada dado é liberado, sem custo em execução.

O restante desta seção explica essas regras. A ideia central é simples: **cada valor no heap tem um único dono, e quando o dono sai de escopo, o valor é liberado automaticamente.**
:::

:::text
## Tipos Copy e tipos que movem

Valores que ficam inteiramente na pilha e são baratos de duplicar implementam o trait **`Copy`**: atribuí-los cria uma cópia independente. Inteiros, floats, `bool`, `char` e tuplas só de tipos `Copy` são `Copy`.

Tipos que gerenciam heap, como `String` e `Vec`, **não** são `Copy`. Para eles, atribuir significa **mover** a posse (próxima lição), ou duplicar explicitamente com `.clone()`, que copia os dados no heap e custa tempo.

```rust
fn main() {
    let a = 5;
    let b = a;               // cópia: a continua válida
    println!("{a} {b}");

    let s1 = String::from("hi");
    let s2 = s1.clone();     // cópia profunda explícita
    println!("{s1} {s2}");
}
```
:::

:::solved_exercise Onde está cada coisa?
Em `let n = 10; let s = String::from("rust"); let v = vec![1, 2, 3];`, onde ficam `n`, o conteúdo de `s` e o conteúdo de `v`?
---resolution---
- `n` é um `i32`, tamanho fixo: **pilha**.
- `s` é uma `String`: a variável (ponteiro, tamanho, capacidade) fica na **pilha**, mas o texto `rust` fica no **heap**.
- `v` é um `Vec<i32>`: ponteiro, tamanho e capacidade na **pilha**; os três números no **heap**.

Em ambos os casos, quando a variável sai de escopo, o Rust libera o bloco do heap automaticamente.
:::
