:::question rs-80 multiple_choice easy rust-concorrencia lessons=threads-e-canais
Para que serve `handle.join()` em uma `JoinHandle` devolvida por `thread::spawn`?
---options---
- [ ] Para cancelar a thread.
- [x] Para esperar a thread terminar e obter seu resultado.
- [ ] Para duplicar a thread.
- [ ] Para compartilhar variáveis com ela.
---hints---
- Sem isso, a thread principal pode terminar antes da outra.
- O nome vem de "juntar".
- Devolve um `Result` com o valor produzido pela thread.
---resolution---
`join()` bloqueia até a thread terminar e devolve `Result<T, _>`, onde `T` é o valor de retorno da closure (ou um erro se a thread entrou em pânico).
:::

:::question rs-81 multiple_choice medium rust-concorrencia lessons=threads-e-canais
Por que usamos `move` em `thread::spawn(move || { ... })`?
---options---
- [ ] Para a thread rodar mais rápido.
- [x] Para transferir a posse das variáveis capturadas para a thread, que pode viver mais que a função.
- [ ] Para impedir que a thread use a variável.
- [ ] Porque `spawn` só aceita funções sem argumentos.
---hints---
- A thread pode sobreviver à função que a criou.
- Referências a variáveis locais poderiam ficar pendentes.
- A posse passa para a closure.
---resolution---
`move` faz a closure ser dona dos valores capturados, assim ela não depende de dados da pilha da função original, que pode terminar antes da thread.
:::

:::question rs-82 multiple_choice medium rust-concorrencia lessons=threads-e-canais
O que acontece com um valor depois de enviado por um canal com `tx.send(valor)`?
---options---
- [ ] Continua acessível na thread que enviou.
- [x] A posse é movida para o receptor; quem enviou não pode mais usá-lo.
- [ ] É copiado, e as duas threads compartilham o mesmo.
- [ ] É apagado.
---hints---
- É a mesma regra do movimento de posse.
- Isso elimina a corrida de dados por construção.
- O compilador recusa usar o valor depois do `send`.
---resolution---
`send` **move** o valor para o canal e, por consequência, para o receptor. Como só um lado o possui por vez, não há acesso simultâneo.
:::

:::question rs-83 multiple_choice hard rust-concorrencia lessons=arc-e-mutex,threads-e-canais
Por que não se pode enviar um `Rc<T>` para outra thread?
---options---
- [ ] Porque `Rc` é muito lento.
- [x] Porque `Rc` não implementa `Send`: sua contagem de referências não é atômica.
- [ ] Porque `Rc` só funciona com inteiros.
- [ ] Porque threads não aceitam ponteiros.
---hints---
- Dois traits marcam o que pode cruzar threads.
- A contagem do `Rc` poderia ser corrompida por duas threads.
- A versão atômica se chama `Arc`.
---resolution---
`Rc<T>` atualiza sua contagem sem operações atômicas, então não é `Send`. O compilador recusa o código. `Arc<T>` usa contagem atômica e é `Send`/`Sync` quando `T` também é.
:::

:::question rs-84 multiple_choice medium rust-concorrencia lessons=arc-e-mutex
Qual combinação permite que várias threads **alterem** o mesmo contador de forma segura?
---options---
- [ ] `Rc<i32>`
- [ ] `Box<i32>`
- [x] `Arc<Mutex<i32>>`
- [ ] `&mut i32` copiado em cada thread
---hints---
- Você precisa de vários donos **e** de acesso exclusivo para escrever.
- Um dos tipos fornece vários donos entre threads; o outro, a exclusão mútua.
- `Arc` + `Mutex`.
---resolution---
`Arc` dá várias referências com contagem atômica; `Mutex` garante que apenas uma thread por vez altere o valor (via `lock()`).
:::

:::question rs-85 true_false medium rust-concorrencia answer=true lessons=arc-e-mutex
Quando o `MutexGuard` retornado por `lock()` sai de escopo, a trava é liberada automaticamente.
---hints---
- O guard implementa `Drop`.
- Não existe um `unlock()` para chamar.
- É o padrão RAII.
---resolution---
**Verdadeiro.** A liberação acontece no `drop` do guard, por isso não há risco de esquecer de destravar. Para soltar antes do fim do escopo, descarte o guard explicitamente com `drop(guard)`.
:::

:::question rs-86 multiple_choice medium rust-concorrencia lessons=async-await
O que faz uma função `async fn` ao ser **chamada**?
---options---
- [ ] Executa o corpo imediatamente em outra thread.
- [x] Devolve um future, que só avança quando alguém o aguarda (`.await`) ou o executa.
- [ ] Bloqueia até terminar.
- [ ] Cria um processo do sistema.
---hints---
- Futures são preguiçosos.
- Nada acontece sem um executor.
- O valor devolvido representa uma computação futura.
---resolution---
Chamar uma `async fn` apenas constrói um **future**. A execução só avança quando ele é consultado por um runtime, o que acontece ao fazer `.await` dentro de outra tarefa ou ao spawnar o future.
:::

:::question rs-87 multiple_choice hard rust-concorrencia lessons=async-await
Por que `std::thread::sleep` dentro de uma tarefa `async` é um problema?
---options---
- [ ] Porque não compila.
- [x] Porque bloqueia a thread do runtime, impedindo as outras tarefas daquela thread de avançar.
- [ ] Porque dorme a menos tempo que o pedido.
- [ ] Porque cancela o future.
---hints---
- Tarefas assíncronas compartilham poucas threads.
- Uma tarefa que bloqueia a thread trava todas as vizinhas.
- Use `tokio::time::sleep(...).await`.
---resolution---
`thread::sleep` é bloqueante: a thread do runtime fica parada e todas as tarefas agendadas nela esperam. Em código assíncrono, use `tokio::time::sleep(...).await`, que **cede** a thread enquanto espera.
:::

:::question rs-88 numeric hard rust-concorrencia answer=300 lessons=async-await
Duas tarefas dormem 100 ms e 200 ms, e são esperadas **uma depois da outra** com `.await` (sem `join!`). Quantos milissegundos leva o total?
---hints---
- Esperadas em sequência, as esperas não se sobrepõem.
- Some os tempos.
- 100 + 200.
---resolution---
Sequencialmente, o tempo é a **soma**: 100 + 200 = **300 ms**. Com `tokio::join!` seria apenas o da mais longa (200 ms).
---check---
100 + 200
:::

:::question rs-89 multiple_choice medium rust-avancado lessons=macros
Qual é a principal diferença entre uma função e uma macro como `println!`?
---options---
- [ ] A macro executa mais devagar.
- [x] A macro é expandida em código durante a compilação, e pode aceitar um número variável de argumentos.
- [ ] A macro só funciona em `main`.
- [ ] Não há diferença.
---hints---
- Macros terminam com `!` na chamada.
- Elas geram código antes da checagem de tipos.
- `println!` aceita quantos argumentos você quiser.
---resolution---
Macros operam sobre tokens e **geram código na compilação**, o que permite sintaxe variável (como `println!`, `vec!`) e geração de implementações. Funções têm assinatura fixa.
:::

:::question rs-90 multiple_choice medium rust-avancado lessons=unsafe-e-ffi
Qual destas operações exige um bloco `unsafe`?
---options---
- [ ] Criar uma referência `&x`.
- [ ] Indexar um vetor com `v[0]`.
- [x] Desreferenciar um ponteiro bruto `*const T`.
- [ ] Chamar `Vec::push`.
---hints---
- Existem cinco operações liberadas por `unsafe`.
- Ponteiros brutos não têm as garantias das referências.
- Criar um ponteiro bruto é seguro; **usá-lo** não é.
---resolution---
Desreferenciar um ponteiro bruto é uma das cinco operações do `unsafe`, pois o compilador não consegue garantir que ele aponta para memória válida. As demais opções são seguras.
:::

:::question rs-91 true_false easy rust-avancado answer=true lessons=unsafe-e-ffi
Chamar uma função declarada em um bloco `extern "C"` (código escrito em C) é sempre uma operação `unsafe`.
---hints---
- O compilador não enxerga o código C.
- Ele não pode verificar as garantias de memória.
- Por isso a chamada precisa de `unsafe`.
---resolution---
**Verdadeiro.** O compilador não consegue verificar o que o código externo faz, então a chamada exige `unsafe`. A boa prática é encapsular a chamada em uma função segura que garanta os requisitos.
:::

:::question rs-92 multiple_choice easy rust-avancado lessons=testes-e-documentacao
Que atributo marca uma função como teste unitário?
---options---
- [ ] `#[check]`
- [x] `#[test]`
- [ ] `#[unit]`
- [ ] `#[assert]`
---hints---
- É o mesmo nome do tipo de função.
- Executado por `cargo test`.
- Combina com `assert_eq!` dentro do corpo.
---resolution---
Funções com `#[test]` são executadas por `cargo test`; passam se terminarem sem pânico. Costumam ficar em um módulo `#[cfg(test)] mod tests`.
:::

:::question rs-93 multiple_choice medium rust-avancado lessons=testes-e-documentacao
O que acontece com os blocos de código nos comentários `///` ao executar `cargo test`?
---options---
- [ ] São ignorados.
- [x] São compilados e executados como testes de documentação.
- [ ] São apagados.
- [ ] São enviados ao crates.io.
---hints---
- Mantém a documentação sempre correta.
- Se o exemplo quebrar, o teste falha.
- Chamam-se *doctests*.
---resolution---
Os exemplos em `///` viram **doctests**: o `cargo test` os compila e roda. Assim a documentação não fica desatualizada.
:::

:::question rs-94 multiple_choice medium rust-avancado lessons=desempenho-e-ferramentas
Qual é o primeiro passo ao investigar um programa lento?
---options---
- [ ] Reescrever tudo com `unsafe`.
- [x] Compilar em `--release` e medir, usando um profiler se necessário.
- [ ] Trocar a linguagem.
- [ ] Remover todos os testes.
---hints---
- Intuição sobre gargalos costuma errar.
- O modo debug quase não otimiza.
- Meça antes de mexer.
---resolution---
Compile com `--release`, meça e use um profiler para achar o gargalo real. Só então altere o código, uma coisa por vez, e meça de novo.
:::

:::question rs-95 multiple_choice medium rust-avancado lessons=desempenho-e-ferramentas
Qual ferramenta aponta construções suspeitas ou não idiomáticas no código e sugere melhorias?
---options---
- [ ] `cargo fmt`
- [x] `cargo clippy`
- [ ] `cargo doc`
- [ ] `cargo update`
---hints---
- Não é o formatador.
- É um *linter*.
- O nome lembra um assistente animado.
---resolution---
`cargo clippy` é o *linter* oficial: sugere correções e alerta sobre padrões problemáticos. `cargo fmt` apenas formata e `cargo doc` gera documentação.
:::
