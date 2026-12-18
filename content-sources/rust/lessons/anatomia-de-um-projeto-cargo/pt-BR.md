---
title: Anatomia de um projeto Cargo
---

:::text
## Por que usar o Cargo

Compilar um arquivo com `rustc` serve para testes rápidos. Projetos reais têm vários arquivos, dependências externas, testes e configurações de compilação. O **Cargo** cuida de tudo isso. Ele é, ao mesmo tempo, gerenciador de projetos, de dependências e sistema de build.

Para criar um projeto novo:

```bash
cargo new hello_cargo
cd hello_cargo
```

O comando cria uma pasta com um repositório Git já inicializado e esta estrutura:

<svg viewBox="0 0 760 260" width="100%" role="img" aria-label="Estrutura criada por cargo new."><defs><marker id="ar-estrutura_cargo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="10" y="10" width="740" height="240" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="22" y="32">hello_cargo/</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="40" y="50" width="200" height="48" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="140.0" y="79.0">Cargo.toml  manifesto</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="40" y="110" width="200" height="48" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="140.0" y="129.5">Cargo.lock  versões</tspan><tspan x="140.0" y="148.5">exatas</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="40" y="170" width="200" height="48" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="140.0" y="199.0">.gitignore</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="300" y="50" width="200" height="48" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="400.0" y="69.5">src/main.rs  ponto de</tspan><tspan x="400.0" y="88.5">entrada</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="300" y="110" width="200" height="48" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="400.0" y="129.5">target/  gerado, não</tspan><tspan x="400.0" y="148.5">versionar</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="300" y="170" width="200" height="48" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="400.0" y="199.0">src/lib.rs  (opcional)</tspan></text></svg>

*Figura: Estrutura criada por cargo new.*
:::

:::text
## O arquivo Cargo.toml

O `Cargo.toml` é o **manifesto** do projeto, escrito em TOML. O gerado pelo comando acima tem este formato:

```toml
[package]
name = "hello_cargo"
version = "0.1.0"
edition = "2024"

[dependencies]
```

- `[package]` descreve o projeto: nome, versão (seguindo o versionamento semântico) e a **edição** da linguagem.
- `[dependencies]` lista as bibliotecas externas, chamadas **crates**. Está vazio por enquanto.

O arquivo `src/main.rs` já vem com um *Hello, world!*. Código de **binário** parte de `main.rs`; código de **biblioteca** parte de `lib.rs`. Um mesmo projeto pode ter os dois.

O arquivo `Cargo.lock` é criado na primeira compilação e registra as versões **exatas** de cada dependência usada. Ele garante compilações reprodutíveis: para aplicativos, deve ser guardado no controle de versão.

A pasta `target/` recebe tudo que é gerado pela compilação. Nunca vai para o Git; o `.gitignore` criado pelo Cargo já a ignora.
:::

:::text
## Pacotes, crates e módulos

Estes três termos aparecem o tempo todo e são diferentes:

| Termo | O que é |
|---|---|
| **Crate** | A menor unidade de compilação: um binário ou uma biblioteca |
| **Pacote** (*package*) | Um ou mais crates descritos por um `Cargo.toml` |
| **Workspace** | Vários pacotes que compartilham `Cargo.lock` e pasta `target` |
| **Módulo** | Uma forma de organizar código dentro de um crate (veremos adiante) |

Projetos maiores costumam usar um *workspace*, por exemplo uma biblioteca com a lógica e um binário separado com a interface.
:::

:::solved_exercise Interpretando um manifesto
Em um `Cargo.toml`, o que significa a linha `edition = "2024"`?
---resolution---
Ela diz com qual **edição da linguagem** o crate deve ser compilado. As edições são pontos de corte que permitem alterar a sintaxe e algumas regras sem quebrar projetos antigos. Cada crate escolhe a sua, e crates de edições diferentes podem ser usados juntos no mesmo programa.

Não confunda com a versão do compilador: o mesmo compilador entende várias edições.
:::
