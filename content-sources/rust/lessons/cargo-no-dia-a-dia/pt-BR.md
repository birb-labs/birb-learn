---
title: Cargo no dia a dia
---

:::text
## Os comandos essenciais

Dentro da pasta de um projeto, estes comandos cobrem quase todo o fluxo de trabalho:

| Comando | O que faz |
|---|---|
| `cargo build` | Compila em modo de depuração (saída em `target/debug`) |
| `cargo run` | Compila (se necessário) e executa |
| `cargo check` | Só verifica se compila, sem gerar executável: **muito mais rápido** |
| `cargo build --release` | Compila com otimizações (saída em `target/release`) |
| `cargo test` | Roda os testes |
| `cargo fmt` | Formata o código |
| `cargo clippy` | Executa a análise estática |
| `cargo doc --open` | Gera e abre a documentação |

Durante o desenvolvimento, use `cargo check` com frequência para ter feedback rápido, e `cargo run` para testar o programa.

<svg viewBox="0 0 780 200" width="100%" role="img" aria-label="Um ciclo de trabalho típico com o Cargo."><defs><marker id="ar-cargo_fluxo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M180.0 52.5L220.0 52.5" markerEnd="url(#ar-cargo_fluxo)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M370.0 52.5L410.0 52.5" markerEnd="url(#ar-cargo_fluxo)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M560.0 52.5L600.0 52.5" markerEnd="url(#ar-cargo_fluxo)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M485.0 80.5L485.0 119.5" markerEnd="url(#ar-cargo_fluxo)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M560.0 147.5L600.0 147.5" markerEnd="url(#ar-cargo_fluxo)"/><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30.0" y="24.5" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="105.0" y="57.5">Editar o código</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="220.0" y="24.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="295.0" y="57.5">cargo check</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="410.0" y="24.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="485.0" y="57.5">cargo test</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="600.0" y="24.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="675.0" y="57.5">cargo run</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="410.0" y="119.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="485.0" y="152.5">cargo fmt e clippy</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="600.0" y="119.5" width="150" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="675.0" y="143.0">cargo build</tspan><tspan x="675.0" y="162.0">--release</tspan></text></svg>

*Figura: Um ciclo de trabalho típico com o Cargo.*
:::

:::text
## Debug e release

Há dois perfis de compilação principais:

- **dev** (padrão): compila rápido e inclui informação para depuração, mas o programa é mais lento. Verificações de estouro aritmético ficam ativas.
- **release**: compila mais devagar, porém aplica otimizações pesadas e gera um programa muito mais rápido. É o que você distribui.

Nunca meça desempenho em modo debug: a diferença pode ser de dezenas de vezes.

## Adicionando dependências

Para usar uma biblioteca do repositório público **crates.io**:

```bash
cargo add rand
```

O comando escreve a dependência em `[dependencies]` no `Cargo.toml`. Na próxima compilação, o Cargo baixa o crate e todas as suas dependências, e registra as versões no `Cargo.lock`. Para atualizar dentro das versões compatíveis, use `cargo update`.

Versões no manifesto seguem regras de compatibilidade semântica: escrever `rand = "0.9"` aceita `0.9.x` mais novos, mas não `0.10`.
:::

:::solved_exercise Qual comando usar?
Você editou algumas linhas e quer apenas saber se o código ainda compila, o mais rápido possível. Qual comando usar?
---resolution---
`cargo check`. Ele executa todas as fases de análise do compilador (inclusive o verificador de empréstimos), mas **pula a geração de código de máquina**, que é a parte mais demorada. Use `cargo build` ou `cargo run` quando precisar do executável.
:::

:::real_world_application Ferramentas que acompanham o Cargo
Em projetos profissionais, o fluxo costuma ser automatizado: a cada mudança, um servidor de integração contínua roda `cargo fmt --check`, `cargo clippy` com avisos tratados como erros e `cargo test`. Como essas ferramentas vêm com o Rust, qualquer pessoa consegue reproduzir localmente exatamente o que o servidor executa.
:::
