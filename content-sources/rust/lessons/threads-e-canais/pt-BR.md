---
title: Threads e canais
---

:::text
## Concorrência sem medo

Rust oferece threads do sistema operacional na biblioteca padrão. A grande promessa da linguagem, chamada de **concorrência sem medo** (*fearless concurrency*), é que muitos erros de concorrência, como as corridas de dados, viram **erros de compilação**. As mesmas regras de posse e empréstimo que protegem a memória protegem as threads.

```rust
use std::thread;
use std::time::Duration;

fn main() {
    let handle = thread::spawn(|| {
        for i in 1..=3 {
            println!("worker {i}");
            thread::sleep(Duration::from_millis(50));
        }
    });

    for i in 1..=3 {
        println!("main {i}");
        thread::sleep(Duration::from_millis(50));
    }

    handle.join().unwrap();   // espera a thread terminar
}
```

`thread::spawn` recebe uma closure e devolve um `JoinHandle`. Se a thread principal terminar antes, as demais são encerradas junto, por isso usamos `join()`. A ordem das mensagens varia a cada execução.
:::

:::text
## move e a posse entre threads

Uma thread pode viver mais que a função que a criou, então ela **não pode emprestar** variáveis locais. É preciso **mover** a posse com `move`:

```rust
use std::thread;

fn main() {
    let data = vec![1, 2, 3];
    let handle = thread::spawn(move || {
        println!("{:?}", data);   // data agora pertence à thread
    });
    // println!("{:?}", data);    // erro: data foi movida
    handle.join().unwrap();
}
```

Sem o `move`, o compilador recusaria com o erro de que a closure pode sobreviver ao dado. Quando for útil emprestar mesmo assim, use **threads com escopo** (`thread::scope`), que garantem que todas terminam antes do escopo acabar, permitindo emprestar variáveis locais com segurança.
:::

:::text
## Comunicação por mensagens: canais

Um lema da comunidade: *"não se comunique compartilhando memória; compartilhe memória comunicando-se"*. Um **canal** (`std::sync::mpsc`, de *multiple producer, single consumer*) tem uma ponta de envio e uma de recebimento:

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    for id in 0..3 {
        let tx = tx.clone();
        thread::spawn(move || {
            tx.send(format!("result from worker {id}")).unwrap();
        });
    }
    drop(tx);  // fecha a ponta original; o canal acaba quando todas fecharem

    for message in rx {
        println!("{message}");
    }
}
```

Enviar um valor **move** a posse dele para o receptor: depois de `send`, a thread que enviou não tem mais acesso ao valor, e isso elimina a corrida de dados por construção. O laço `for message in rx` termina sozinho quando todos os remetentes são descartados.

<svg viewBox="0 0 650 265" width="100%" role="img" aria-label="Vários produtores enviam mensagens por um canal; um consumidor as recebe em ordem de chegada."><defs><marker id="ar-canal_mpsc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M190.0 47.5L325.0 47.5L325.0 104.5" markerEnd="url(#ar-canal_mpsc)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="257.5" y="41.5">send</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M190.0 132.5L250.0 132.5" markerEnd="url(#ar-canal_mpsc)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="220.0" y="126.5">send</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M190.0 217.5L325.0 217.5L325.0 160.5" markerEnd="url(#ar-canal_mpsc)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="257.5" y="211.5">send</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M400.0 132.5L460.0 132.5" markerEnd="url(#ar-canal_mpsc)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="430.0" y="126.5">recv</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="40.0" y="19.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="52.5">Thread produtora 1</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="40.0" y="104.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="137.5">Thread produtora 2</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="40.0" y="189.5" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="222.5">Thread produtora 3</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="250.0" y="104.5" width="150" height="56" rx="10"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="325.0" y="137.5">Canal (fila)</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="460.0" y="104.5" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="535.0" y="137.5">Thread consumidora</tspan></text></svg>

*Figura: Vários produtores enviam mensagens por um canal; um consumidor as recebe em ordem de chegada.*
:::

:::text
## Os traits Send e Sync

Duas marcas especiais do sistema de tipos decidem o que pode cruzar threads:

| Trait | Significa | Exemplo que **não** tem |
|---|---|---|
| `Send` | O valor pode ser **movido** para outra thread | `Rc<T>` (a contagem não é atômica) |
| `Sync` | Uma referência `&T` pode ser **compartilhada** entre threads | `RefCell<T>`, `Cell<T>` |

Eles são implementados automaticamente pelo compilador quando todos os campos os têm. Se você tentar enviar um `Rc` para uma thread, o código **não compila**, em vez de ter um bug raro em produção. A alternativa segura para `Rc` é o `Arc`, tema da próxima lição.
:::

:::solved_exercise Somando em paralelo
Divida o vetor `[1..=8]` em duas metades, some cada uma em uma thread e imprima a soma total.
---resolution---
```rust
use std::thread;

fn main() {
    let numbers: Vec<u32> = (1..=8).collect();
    let (left, right) = numbers.split_at(4);

    let total = thread::scope(|s| {
        let a = s.spawn(|| left.iter().sum::<u32>());
        let b = s.spawn(|| right.iter().sum::<u32>());
        a.join().unwrap() + b.join().unwrap()
    });

    println!("{total}"); // 36
}
```

`thread::scope` permite que as threads **emprestem** `left` e `right`, pois garante que terminam antes de `numbers` ser liberado. Cada metade soma 10 e 26, totalizando **36**.
:::
