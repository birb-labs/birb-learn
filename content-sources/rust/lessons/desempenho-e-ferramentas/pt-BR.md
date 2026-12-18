---
title: Desempenho e ferramentas
---

:::text
## Meça antes de otimizar

Rust dá bom desempenho por padrão, mas "rápido por padrão" não significa que todo código seja rápido. A regra de ouro de qualquer linguagem vale aqui: **meça antes de mexer**. Intuição sobre gargalos costuma estar errada.

O primeiro passo é sempre compilar em modo `--release`. Em seguida, siga um ciclo:

1. Escreva um teste ou *benchmark* que represente o uso real.
2. Meça (tempo, memória).
3. Use um *profiler* para achar **onde** o tempo é gasto.
4. Altere uma coisa de cada vez e meça de novo.

<svg viewBox="0 0 820 190" width="100%" role="img" aria-label="O ciclo de otimização: medir, localizar, alterar uma coisa, medir de novo."><defs><marker id="ar-ciclo_otimizacao" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M185.0 50.0L235.0 50.0" markerEnd="url(#ar-ciclo_otimizacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M385.0 50.0L435.0 50.0" markerEnd="url(#ar-ciclo_otimizacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M585.0 50.0L635.0 50.0" markerEnd="url(#ar-ciclo_otimizacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M710.0 78.0L710.0 100.0" markerEnd="url(#ar-ciclo_otimizacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M625.0 140.0L585.0 140.0" markerEnd="url(#ar-ciclo_otimizacao)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="605.0" y="134.0">sim</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="35.0" y="22.0" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="45.5">Compilar em</tspan><tspan x="110.0" y="64.5">release</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="235.0" y="22.0" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="310.0" y="55.0">Medir (benchmark)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="435.0" y="22.0" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="510.0" y="45.5">Achar o gargalo</tspan><tspan x="510.0" y="64.5">(profiler)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="635.0" y="22.0" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="710.0" y="55.0">Alterar uma coisa</tspan></text><polygon fill="currentColor" fillOpacity="0.06" stroke="#2a9bc0" strokeWidth="2" points="710.0,100.0 795.0,140.0 710.0,180.0 625.0,140.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="710.0" y="135.5">Bom o</tspan><tspan x="710.0" y="154.5">bastante?</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="435.0" y="112.0" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="510.0" y="145.0">Pronto</tspan></text></svg>

*Figura: O ciclo de otimização: medir, localizar, alterar uma coisa, medir de novo.*

Ferramentas úteis: `criterion` e `divan` (benchmarks), `cargo flamegraph` e `perf` (onde o tempo vai), `heaptrack` e `dhat` (alocações) e `cargo bloat` (o que ocupa espaço no binário).
:::

:::text
## Fontes comuns de lentidão

| Problema | Sintoma | Direção |
|---|---|---|
| Clonar demais | Muitos `.clone()` em laços | Emprestar com referências |
| Alocações repetidas | `String`/`Vec` novos a cada volta | Reutilizar buffers, `with_capacity` |
| Coleção errada | Buscas lentas em `Vec` | `HashMap`, `HashSet` ou `BTreeMap` |
| E/S sem buffer | Muitas pequenas escritas | `BufReader`, `BufWriter` |
| Travas disputadas | Threads esperando o `Mutex` | Reduzir a seção crítica, `RwLock`, canais |
| Debug em vez de release | Programa dezenas de vezes mais lento | `cargo build --release` |

No `Cargo.toml`, o perfil de release pode ser ajustado para extrair mais: `lto = true` (otimização entre crates), `codegen-units = 1` e `opt-level = 3`. Para reduzir o tamanho do binário: `opt-level = "z"`, `strip = true` e `panic = "abort"`. Cada ajuste troca tempo de compilação por desempenho ou tamanho.
:::

:::text
## Ferramentas de qualidade

Um projeto saudável usa, a cada mudança, um conjunto automático de verificações:

| Comando | O que garante |
|---|---|
| `cargo fmt --check` | Formatação padrão em todo o time |
| `cargo clippy -- -D warnings` | Sem construções suspeitas ou não idiomáticas |
| `cargo test` | Testes e exemplos de documentação passando |
| `cargo audit` | Nenhuma dependência com vulnerabilidade conhecida |
| `cargo deny` | Licenças e fontes de dependências permitidas |
| `cargo miri test` | Ausência de comportamento indefinido em `unsafe` |

Coloque esses passos em um fluxo de integração contínua e a qualidade deixa de depender de memória e disciplina individual.

## Para onde ir a partir daqui

Você percorreu da instalação até macros e `unsafe`. Para continuar: leia *The Rust Programming Language* (o "Livro", gratuito em `doc.rust-lang.org/book`), faça os exercícios do *Rustlings*, explore *Rust by Example* e escreva projetos reais: uma ferramenta de linha de comando é um excelente começo, e depois um servidor, um jogo ou um aplicativo com interface gráfica.
:::

:::solved_exercise Escolhendo a otimização
Um programa em modo debug leva 12 s para processar um arquivo. O que você faz **primeiro**?
---resolution---
**Compilar com `cargo build --release` e medir de novo.** Em modo debug o compilador não otimiza, e a diferença para release é frequentemente de uma ordem de grandeza. Só se o tempo em release ainda for inaceitável faz sentido usar um profiler para encontrar o gargalo real e então otimizar aquele trecho.

Otimizar antes de medir leva a mexer em código que não era o problema e a piorar a legibilidade sem ganho.
:::
