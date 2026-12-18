---
title: Programação assíncrona
---

:::text
## Esperar sem bloquear

Threads são ótimas para trabalho pesado de CPU, mas um servidor com dezenas de milhares de conexões esperando rede não pode ter uma thread (e sua pilha de memória) para cada uma. A programação **assíncrona** resolve isso: muitas **tarefas** compartilham poucas threads, e uma tarefa que precisa esperar (rede, disco, tempo) **cede o lugar** para outra em vez de bloquear.

Em Rust, uma função `async` não executa ao ser chamada: devolve um **future**, um valor que representa uma computação que ainda vai acontecer. O future só avança quando alguém o **consulta** (`poll`), e `.await` é o ponto em que a tarefa pode ser suspensa:

```rust
async fn fetch_number() -> u32 {
    42
}

async fn compute() -> u32 {
    let n = fetch_number().await;   // pode suspender aqui
    n * 2
}
```

Os futures de Rust são **preguiçosos**: sem `.await` ou sem alguém executando-os, nada acontece.
:::

:::text
## Precisa de um runtime

A biblioteca padrão define o trait `Future`, mas **não inclui um executor**. É preciso um *runtime* externo, que agenda as tarefas, gerencia temporizadores e rede. O mais usado é o **Tokio**:

```toml
[dependencies]
tokio = { version = "1", features = ["full"] }
```

```rust
use std::time::Duration;
use tokio::time::sleep;

async fn task(name: &str, ms: u64) -> String {
    sleep(Duration::from_millis(ms)).await;
    format!("{name} done")
}

#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(task("A", 200), task("B", 100));
    println!("{a} / {b}");   // as duas esperas acontecem ao mesmo tempo (~200 ms)
}
```

`#[tokio::main]` cria o runtime e executa o `main` assíncrono. `tokio::join!` roda os futures **concorrentemente** e espera todos. Para rodar uma tarefa em segundo plano, `tokio::spawn(async move { ... })` devolve um `JoinHandle`, parecido com o de threads.

<svg viewBox="0 0 860 212" width="100%" role="img" aria-label="Duas tarefas assíncronas dormindo ao mesmo tempo: o total é o da mais longa, não a soma (ms)."><defs><marker id="ar-async_tarefas" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><line stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" x1="210.0" y1="10" x2="210.0" y2="178"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="210.0" y="198">0</tspan></text><line stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" x1="315.0" y1="10" x2="315.0" y2="178"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="315.0" y="198">50</tspan></text><line stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" x1="420.0" y1="10" x2="420.0" y2="178"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="420.0" y="198">100</tspan></text><line stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" x1="525.0" y1="10" x2="525.0" y2="178"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="525.0" y="198">150</tspan></text><line stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" x1="630.0" y1="10" x2="630.0" y2="178"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="630.0" y="198">200</tspan></text><line stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" x1="735.0" y1="10" x2="735.0" y2="178"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="735.0" y="198">250</tspan></text><line stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" x1="840.0" y1="10" x2="840.0" y2="178"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="840.0" y="198">300</tspan></text><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="end"><tspan x="198" y="32.0">Tarefa A (200 ms)</tspan></text><rect stroke="none" fill="#e0a000" x="210.0" y="14" width="420.0" height="26"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="end"><tspan x="198" y="70.0">Tarefa B (100 ms)</tspan></text><rect stroke="none" fill="#2a9bc0" x="210.0" y="52" width="210.0" height="26"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="end"><tspan x="198" y="108.0">Total com join</tspan></text><rect stroke="none" fill="#8e5bc8" x="210.0" y="90" width="420.0" height="26"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="end"><tspan x="198" y="146.0">Total sequencial</tspan></text><rect stroke="none" fill="#2f9e6f" x="210.0" y="128" width="630.0" height="26"/></svg>

*Figura: Duas tarefas assíncronas dormindo ao mesmo tempo: o total é o da mais longa, não a soma (ms).*
:::

:::text
## Regras de ouro

- **Nunca bloqueie dentro de async.** Um `std::thread::sleep` ou uma leitura de arquivo síncrona longa trava a thread do runtime e todas as tarefas nela. Use as versões assíncronas (`tokio::time::sleep`, `tokio::fs`) ou `tokio::task::spawn_blocking` para trabalho bloqueante.
- **Trabalho de CPU pesado** não é ajudado por async; use threads (ou `spawn_blocking`).
- **Não segure um `std::sync::Mutex` atravessando um `.await`**; use `tokio::sync::Mutex` nesses casos, ou reduza o escopo da trava.
- **Cancelamento**: descartar um future o cancela no próximo ponto de `.await`. Código que precisa de limpeza deve ser projetado para isso.

| Escolha | Quando |
|---|---|
| Threads | Trabalho de CPU, poucas tarefas, código simples |
| Async | Muita E/S concorrente (rede, arquivos, temporizadores) |
| Canais | Comunicar entre tarefas ou threads (existem versões async) |

Há também o custo de aprendizado: async em Rust é poderoso, mas mais complexo. Comece com threads e passe para async quando a escala de E/S justificar.
:::

:::solved_exercise Duas esperas em paralelo
Se `task("A", 300)` e `task("B", 200)` forem executadas com `tokio::join!`, quanto tempo leva no total? E se forem esperadas uma depois da outra com `.await`?
---resolution---
- Com `join!`: as duas esperas são **concorrentes**. O tempo total é o da mais longa: cerca de **300 ms**.
- Com `a.await` seguido de `b.await`: são **sequenciais**. O tempo é a soma: cerca de **500 ms**.

Esse é o principal ganho do assíncrono: sobrepor esperas de E/S. Quando uma tarefa espera pelo temporizador (ou pela rede), o runtime usa a thread para avançar as outras.
:::
