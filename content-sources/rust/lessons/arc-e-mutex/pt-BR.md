---
title: Estado compartilhado: Arc e Mutex
---

:::text
## Quando canais não bastam

Às vezes várias threads precisam **ler e alterar o mesmo dado**, como um contador ou um cache. Para isso, combinam-se duas peças:

- **`Mutex<T>`** (*mutual exclusion*): garante que só **uma thread por vez** acesse o dado. Para usar, é preciso **travar** (`lock`).
- **`Arc<T>`** (*atomic reference counted*): como o `Rc`, permite vários donos, mas com contagem **atômica**, segura entre threads.

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = Vec::new();

    for _ in 0..4 {
        let counter = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            for _ in 0..1000 {
                let mut guard = counter.lock().unwrap();
                *guard += 1;
            }   // o guard é descartado aqui e a trava liberada
        }));
    }

    for h in handles {
        h.join().unwrap();
    }
    println!("{}", *counter.lock().unwrap()); // 4000
}
```

O resultado é sempre 4000. Sem o `Mutex`, atualizações simultâneas se perderiam (condição de corrida), e em Rust **nem compilaria**.

<svg viewBox="0 0 760 250" width="100%" role="img" aria-label="Arc dá vários donos ao Mutex; o Mutex deixa só uma thread por vez mexer no valor."><defs><marker id="ar-arc_mutex" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30" y="20" width="170" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="45.0">Thread 1</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30" y="80" width="170" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="105.0">Thread 2</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="30" y="140" width="170" height="40" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="115.0" y="165.0">Thread 3</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2a9bc0" strokeWidth="2" x="300" y="60" width="200" height="90" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="400.0" y="100.5">Arc</tspan><tspan x="400.0" y="119.5">contagem atômica</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="560" y="60" width="170" height="90" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="645.0" y="100.5">Mutex</tspan><tspan x="645.0" y="119.5">valor: i32</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="200" y1="40" x2="300" y2="90" markerEnd="url(#ar-arc_mutex)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="200" y1="100" x2="300" y2="105" markerEnd="url(#ar-arc_mutex)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="200" y1="160" x2="300" y2="125" markerEnd="url(#ar-arc_mutex)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="500" y1="105" x2="560" y2="105" markerEnd="url(#ar-arc_mutex)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="530.0" y="97.0">lock</tspan></text><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380" y="210.5">Cada thread tem um Arc clonado; só quem tem a trava lê ou</tspan><tspan x="380" y="229.5">escreve</tspan></text></svg>

*Figura: Arc dá vários donos ao Mutex; o Mutex deixa só uma thread por vez mexer no valor.*
:::

:::text
## Como o Mutex protege

`lock()` devolve um **guard** (`MutexGuard`) que dá acesso ao dado interno. Quando o guard é descartado, a trava é liberada automaticamente: é impossível esquecer de destravar. O dado fica **dentro** do mutex, então o compilador só deixa tocá-lo através do guard.

Cuidados importantes:

- **Mantenha a trava pelo menor tempo possível.** Seções críticas longas serializam as threads.
- **Deadlock**: duas threads, cada uma segurando uma trava e esperando a outra. Evite travar em ordens diferentes, e não chame código desconhecido com a trava segurada.
- **Envenenamento** (*poisoning*): se uma thread entra em pânico segurando a trava, o mutex fica "envenenado" e `lock()` devolve `Err`. Por isso o `unwrap()` aparece tanto nos exemplos.

| Ferramenta | Use quando |
|---|---|
| `Mutex<T>` | Acesso exclusivo para ler e escrever |
| `RwLock<T>` | Muitos leitores simultâneos e poucos escritores |
| `AtomicUsize` e família | Contadores e flags simples, sem trava |
| Canais | Passar trabalho e resultados entre threads |
| `Arc<T>` sozinho | Dado imutável compartilhado |
:::

:::solved_exercise Por que Arc e não Rc?
O que acontece se trocarmos `Arc` por `Rc` no exemplo do contador?
---resolution---
O código **não compila**. A closure passada a `thread::spawn` precisa ser `Send`, e `Rc<T>` **não** implementa `Send`: sua contagem de referências não é atômica, então duas threads atualizando-a ao mesmo tempo poderiam corrompê-la.

O compilador mostra algo como *`Rc<Mutex<i32>>` cannot be sent between threads safely*. É um exemplo clássico de um bug de concorrência que Rust transforma em erro de compilação. `Arc` usa operações atômicas (um pouco mais caras) justamente para ser `Send` e `Sync`.
:::
