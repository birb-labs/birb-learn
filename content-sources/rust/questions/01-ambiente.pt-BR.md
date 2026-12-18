:::question rs-01 multiple_choice easy rust-ambiente lessons=o-que-e-rust
Qual característica define o modelo de gerenciamento de memória do Rust?
---options---
- [ ] Um coletor de lixo que roda em segundo plano.
- [ ] Liberação manual com `free`, como em C.
- [x] Regras de posse verificadas na compilação, sem coletor de lixo.
- [ ] Contagem de referências automática em todos os valores.
---hints---
- Pense no que torna Rust diferente de Java e de C ao mesmo tempo.
- Não há máquina virtual nem coletor, mas o programador também não chama `free` à mão.
- O compilador verifica quem é o dono de cada valor e libera quando o dono sai de escopo.
---resolution---
Rust usa um sistema de **posse** (*ownership*) verificado na compilação. Cada valor tem um dono, e a memória é liberada automaticamente quando o dono sai de escopo. Não existe coletor de lixo (como em Java ou Go) nem liberação manual (como em C).
:::

:::question rs-02 true_false easy rust-ambiente answer=true lessons=instalando-rust-e-hello-world
`println!` termina com `!` porque é uma macro, e não uma função comum.
---hints---
- Observe o ponto de exclamação no final do nome.
- Em Rust, esse símbolo é usado em um tipo específico de construção.
- Macros geram código durante a compilação e são chamadas com `!`.
---resolution---
**Verdadeiro.** O `!` indica que `println!` é uma **macro**, que é expandida em código durante a compilação. Funções comuns não usam `!` na chamada.
:::

:::question rs-03 multiple_choice easy rust-ambiente lessons=anatomia-de-um-projeto-cargo
Qual arquivo descreve o nome, a versão, a edição e as dependências de um projeto Cargo?
---options---
- [ ] `Cargo.lock`
- [x] `Cargo.toml`
- [ ] `main.rs`
- [ ] `target/manifest`
---hints---
- É o manifesto do projeto, escrito em TOML.
- O nome do arquivo começa com `Cargo` e termina com a extensão do formato.
- O outro arquivo `Cargo.*` apenas registra versões já resolvidas.
---resolution---
O `Cargo.toml` é o **manifesto**: nele ficam `[package]` (nome, versão, edição) e `[dependencies]`. O `Cargo.lock` apenas registra as versões exatas resolvidas.
:::

:::question rs-04 multiple_choice easy rust-ambiente lessons=cargo-no-dia-a-dia
Qual comando verifica se o código compila **sem** gerar o executável, sendo o mais rápido para feedback?
---options---
- [ ] `cargo build`
- [ ] `cargo run`
- [x] `cargo check`
- [ ] `cargo test`
---hints---
- O objetivo é só verificar, não executar nem gerar binário.
- Pular a geração de código de máquina economiza a maior parte do tempo.
- O nome do comando é um verbo que significa "verificar".
---resolution---
`cargo check` executa todas as análises do compilador, mas **não gera código de máquina**, por isso é bem mais rápido que `cargo build`.
:::

:::question rs-05 multiple_choice medium rust-ambiente lessons=cargo-no-dia-a-dia
Um programa está lento durante seus testes locais com `cargo run`. Antes de procurar gargalos no código, o que você deve fazer?
---options---
- [ ] Reescrever as funções em `unsafe`.
- [x] Compilar e executar com `cargo run --release`.
- [ ] Trocar todos os `Vec` por arrays.
- [ ] Adicionar `.clone()` para evitar empréstimos.
---hints---
- O perfil padrão de compilação não é o que se distribui.
- Em modo debug quase não há otimizações.
- Existe uma flag que ativa as otimizações do compilador.
---resolution---
Em modo debug, o compilador não otimiza o código, e a diferença para `--release` pode ser enorme. Sempre meça desempenho com `--release` antes de investigar o código.
:::

:::question rs-06 short_text medium rust-ambiente lessons=instalando-rust-e-hello-world
Qual é o nome da ferramenta oficial que instala o Rust e permite trocar entre as versões do compilador? (uma palavra, minúscula)
---answers---
- rustup
---hints---
- É a ferramenta de instalação oficial indicada em rust-lang.org.
- O nome começa com o nome da linguagem.
- Termina com "up", de *update*.
---resolution---
**rustup** instala o compilador (`rustc`), o `cargo` e permite alternar entre os canais *stable*, *beta* e *nightly*, além de atualizar com `rustup update`.
:::
