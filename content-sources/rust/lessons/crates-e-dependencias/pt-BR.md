---
title: Crates e dependências
---

:::text
## O ecossistema do crates.io

Grande parte do poder do Rust vem do seu ecossistema. O **crates.io** é o repositório público de crates, e o Cargo o usa automaticamente. Para adicionar uma dependência:

```bash
cargo add serde --features derive
cargo add rand
```

ou editando o manifesto diretamente:

```toml
[dependencies]
rand = "0.9"
serde = { version = "1", features = ["derive"] }
```

**Features** são opções de compilação de um crate: permitem ativar apenas as partes de que você precisa, reduzindo tempo de compilação e tamanho do programa.

## Como funcionam as versões

O Cargo usa **versionamento semântico** (`MAJOR.MINOR.PATCH`). Escrever `"1.4"` significa "qualquer versão compatível com 1.4", ou seja, `>=1.4.0, <2.0.0`. Para `0.x`, a regra é mais restrita: `"0.9"` aceita `0.9.x`, mas não `0.10`, pois em versões `0.x` mudanças incompatíveis podem ocorrer a cada versão menor.

O `Cargo.lock` fixa as versões exatas resolvidas, e `cargo update` as atualiza dentro das restrições do manifesto.
:::

:::text
## Usando o que foi baixado

Depois de adicionada, a dependência é usada pelo nome do crate:

```rust
use rand::Rng;

fn main() {
    let mut rng = rand::rng();
    let dice: u8 = rng.random_range(1..=6);
    println!("rolled {dice}");
}
```

Para descobrir como usar um crate, leia a documentação gerada automaticamente em **docs.rs**. Ela existe para todo crate publicado e tem exatamente o formato da documentação da biblioteca padrão.

<svg viewBox="0 0 820 200" width="100%" role="img" aria-label="O Cargo resolve a árvore de dependências e fixa as versões no Cargo.lock."><defs><marker id="ar-resolucao_dependencias" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M185.0 52.5L235.0 52.5" markerEnd="url(#ar-resolucao_dependencias)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M385.0 52.5L435.0 52.5" markerEnd="url(#ar-resolucao_dependencias)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M585.0 52.5L635.0 52.5" markerEnd="url(#ar-resolucao_dependencias)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M710.0 80.5L710.0 119.5" markerEnd="url(#ar-resolucao_dependencias)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="35.0" y="24.5" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="38.5">Cargo.toml</tspan><tspan x="110.0" y="57.5">(intervalos de</tspan><tspan x="110.0" y="76.5">versão)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="235.0" y="24.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="310.0" y="48.0">Resolver árvore</tspan><tspan x="310.0" y="67.0">(inclui indiretas)</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="435.0" y="24.5" width="150" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="510.0" y="48.0">Cargo.lock</tspan><tspan x="510.0" y="67.0">(versões exatas)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="635.0" y="24.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="710.0" y="48.0">Baixar do</tspan><tspan x="710.0" y="67.0">crates.io</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="635.0" y="119.5" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="710.0" y="152.5">Compilar tudo</tspan></text></svg>

*Figura: O Cargo resolve a árvore de dependências e fixa as versões no Cargo.lock.*
:::

:::text
## Escolhendo dependências com critério

Cada dependência é código de terceiros executando no seu programa. Antes de adicionar, verifique:

| Pergunta | Onde ver |
|---|---|
| Está mantida? | Data da última versão e atividade no repositório |
| É popular e confiável? | Número de downloads e quem depende dele |
| A licença é compatível? | Campo `license` e arquivo de licença |
| Traz muitas dependências indiretas? | `cargo tree` |
| Há vulnerabilidades conhecidas? | `cargo audit` (ferramenta da comunidade) |

## Workspaces

Quando um projeto tem várias partes, um **workspace** reúne vários crates em um repositório. Eles compartilham o `Cargo.lock` e a pasta `target`, e podem declarar versões de dependências uma vez só. É o formato típico de aplicações com uma biblioteca de lógica e um binário de interface.
:::

:::solved_exercise Interpretando versões
O manifesto diz `foo = "1.2.3"`. Quais destas versões o Cargo pode usar: `1.2.9`, `1.9.0`, `2.0.0`, `1.2.2`?
---resolution---
`"1.2.3"` equivale a `^1.2.3`, isto é, `>=1.2.3, <2.0.0`.

- `1.2.9`: **sim** (mais nova e compatível).
- `1.9.0`: **sim** (mesma versão maior).
- `2.0.0`: **não** (muda a versão maior, pode quebrar a API).
- `1.2.2`: **não** (é anterior à mínima declarada).
:::
