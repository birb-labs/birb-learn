---
title: Instalando Rust e o primeiro programa
---

:::text
## Instalando com rustup

A forma recomendada de instalar Rust é o **rustup**, o instalador e gerenciador de versões da linguagem. Ele instala o compilador (`rustc`), o gerenciador de pacotes (`cargo`) e permite trocar entre os canais de lançamento: *stable* (padrão), *beta* e *nightly*.

No Linux e no macOS, abra o terminal e use o comando indicado na página oficial `rust-lang.org/tools/install`. No Windows, baixe o `rustup-init.exe` da mesma página. No Windows também é necessário ter as ferramentas de compilação C++ da Microsoft (Build Tools), pois o Rust usa o ligador do sistema.

Depois de instalar, abra um novo terminal e confirme:

```bash
rustc --version
cargo --version
```

Cada comando mostra o número da versão instalada. Para atualizar no futuro, use `rustup update`.

| Ferramenta | Função |
|---|---|
| `rustup` | Instala e atualiza o Rust |
| `rustc` | Compila arquivos Rust |
| `cargo` | Cria projetos, baixa dependências, compila, testa |
| `rustfmt` | Formata o código no estilo padrão |
| `clippy` | Aponta construções suspeitas e sugere melhorias |
:::

:::text
## O primeiro programa

Crie um arquivo chamado `main.rs` com o conteúdo:

```rust
fn main() {
    println!("Hello, world!");
}
```

Compile e execute:

```bash
rustc main.rs
./main
```

No Windows, o executável se chama `main.exe`. O que cada parte faz:

- `fn main()` declara a função `main`, o **ponto de entrada**: a execução do programa sempre começa por ela.
- `println!` termina com `!` porque é uma **macro**, não uma função comum. Macros geram código na compilação (veremos no fim do curso). Esta imprime o texto e uma quebra de linha.
- `"Hello, world!"` é uma **string literal**.
- O `;` encerra a instrução.
- O recuo é de **quatro espaços**, o padrão da comunidade.

<svg viewBox="0 0 860 105" width="100%" role="img" aria-label="Do arquivo main.rs ao programa em execução."><defs><marker id="ar-hello_passos" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M190.0 52.5L250.0 52.5" markerEnd="url(#ar-hello_passos)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="220.0" y="46.5">compilar</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M400.0 52.5L460.0 52.5" markerEnd="url(#ar-hello_passos)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M610.0 52.5L670.0 52.5" markerEnd="url(#ar-hello_passos)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="640.0" y="46.5">executar</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="40.0" y="24.5" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="57.5">main.rs</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="250.0" y="24.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="325.0" y="57.5">rustc main.rs</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="460.0" y="24.5" width="150" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="535.0" y="57.5">Executável main</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="670.0" y="24.5" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="745.0" y="48.0">Saída: Hello,</tspan><tspan x="745.0" y="67.0">world!</tspan></text></svg>

*Figura: Do arquivo main.rs ao programa em execução.*
:::

:::text
## Lendo os erros do compilador

O compilador do Rust é famoso por suas mensagens. Se esquecermos o ponto e vírgula depois de uma instrução, ou escrevermos `printn!` em vez de `println!`, o `rustc` mostra o arquivo, a linha, a coluna, uma explicação e muitas vezes a correção sugerida. Acostume-se a **ler a mensagem inteira**, de cima para baixo: o primeiro erro costuma ser o que causa os demais.

Cada erro tem um código como `E0425`. Você pode pedir uma explicação longa com exemplos executando `rustc --explain E0425`.
:::

:::solved_exercise Mensagem personalizada
Altere o programa para imprimir duas linhas: `Olá, Rust!` e `Meu primeiro programa.`
---resolution---
Cada chamada de `println!` imprime uma linha. Basta chamar duas vezes:

```rust
fn main() {
    println!("Olá, Rust!");
    println!("Meu primeiro programa.");
}
```

Rust usa **UTF-8**, então acentos funcionam em strings sem nenhuma configuração extra. Compile com `rustc main.rs` e execute o arquivo gerado.
:::

:::curiosity Canais de lançamento
Rust lança uma versão estável nova a cada **seis semanas**. Recursos novos passam primeiro pelo canal *nightly* e pelo *beta*. Além disso, a linguagem tem **edições** (2015, 2018, 2021, 2024), que permitem mudanças incompatíveis sem quebrar código antigo: cada projeto declara a edição que usa, e crates de edições diferentes funcionam juntas.
:::
