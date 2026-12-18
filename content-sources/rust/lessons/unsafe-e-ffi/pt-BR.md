---
title: Unsafe e FFI
---

:::text
## O que o compilador não consegue provar

O Rust seguro é **conservador**: rejeita programas que não consegue provar corretos, e alguns são corretos. Além disso, para falar com hardware, outras linguagens e o sistema operacional, é preciso fazer coisas que fogem às regras. Para isso existe o bloco **`unsafe`**.

Dentro de `unsafe` você pode fazer **cinco coisas** extras:

1. Desreferenciar um **ponteiro bruto** (`*const T`, `*mut T`).
2. Chamar uma função ou método `unsafe`.
3. Acessar ou modificar uma variável **estática mutável**.
4. Implementar um trait `unsafe` (como `Send` e `Sync`).
5. Acessar campos de uniões (`union`).

`unsafe` **não desliga** o verificador de empréstimos nem os tipos: apenas libera essas cinco operações, e a responsabilidade de manter a segurança passa a ser **sua**. O bloco é uma promessa: "verifiquei os requisitos que o compilador não consegue verificar".

```rust
fn main() {
    let mut value = 10;
    let ptr = &mut value as *mut i32;   // criar o ponteiro é seguro

    unsafe {
        *ptr += 5;                      // desreferenciar exige unsafe
    }
    println!("{value}");                // 15
}
```
:::

:::text
## Encapsulando o unsafe

A boa prática é manter o `unsafe` em **blocos pequenos**, atrás de uma **API segura** que garanta, com verificações, as condições necessárias:

```rust
fn split_halves(slice: &mut [i32]) -> (&mut [i32], &mut [i32]) {
    let mid = slice.len() / 2;
    let len = slice.len();
    let ptr = slice.as_mut_ptr();
    assert!(mid <= len);
    unsafe {
        (
            std::slice::from_raw_parts_mut(ptr, mid),
            std::slice::from_raw_parts_mut(ptr.add(mid), len - mid),
        )
    }
}
```

Duas referências mutáveis para o **mesmo** vetor seriam rejeitadas, mas aqui elas apontam para **partes disjuntas**, o que é seguro. O compilador não consegue provar isso; nós provamos com o `assert!` e documentamos a invariante. A biblioteca padrão faz exatamente isso em `split_at_mut`. Ao escrever `unsafe fn`, documente em um comentário `# Safety` o que o chamador deve garantir.

<svg viewBox="0 0 760 230" width="100%" role="img" aria-label="O unsafe fica pequeno e escondido atrás de uma API que mantém as garantias."><defs><marker id="ar-unsafe_fronteira" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" x="20" y="10" width="720" height="210" rx="8"/><text fill="currentColor" fontSize="16" fontWeight="800" textAnchor="start"><tspan x="32" y="32">Seu módulo</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="50" y="60" width="170" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="135.0" y="90.0">API pública segura</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="300" y="60" width="170" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="385.0" y="80.5">Verificações</tspan><tspan x="385.0" y="99.5">(assert)</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="550" y="60" width="170" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="635.0" y="90.0">bloco unsafe pequeno</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="220" y1="85" x2="300" y2="85" markerEnd="url(#ar-unsafe_fronteira)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="470" y1="85" x2="550" y2="85" markerEnd="url(#ar-unsafe_fronteira)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="380" y="165.0">Quem usa a API nunca escreve unsafe nem precisa saber dele</tspan></text></svg>

*Figura: O unsafe fica pequeno e escondido atrás de uma API que mantém as garantias.*
:::

:::text
## FFI: conversando com C

A **FFI** (*foreign function interface*) permite chamar código escrito em outras linguagens, normalmente C. Declaram-se as funções externas em um bloco `unsafe extern`:

```rust
unsafe extern "C" {
    fn abs(input: i32) -> i32;
}

fn main() {
    let v = unsafe { abs(-7) };
    println!("{v}");   // 7
}
```

Chamar código externo é sempre `unsafe`, pois o compilador não sabe o que ele faz. Para o caminho inverso, **expor** uma função Rust para C:

```rust
#[unsafe(no_mangle)]
pub extern "C" fn add(a: i32, b: i32) -> i32 {
    a + b
}
```

`extern "C"` escolhe a convenção de chamada de C e `no_mangle` evita que o compilador altere o nome do símbolo. Para tipos de dados, use os tipos compatíveis com C (`std::ffi::CString`, `CStr`, `c_int`, e `#[repr(C)]` em structs). Ferramentas como **`bindgen`** geram as declarações a partir de cabeçalhos C, e **`cbindgen`** faz o contrário.

## Regras de bom senso

- Use `unsafe` só quando necessário e minimize seu tamanho.
- Cada bloco deve ter um comentário explicando por que é seguro.
- Teste com **Miri**, um interpretador que detecta comportamento indefinido.
- Se for possível com código seguro, faça com código seguro.
:::

:::solved_exercise Seguro ou não?
Das operações abaixo, quais exigem `unsafe`: (a) criar um ponteiro bruto com `&x as *const i32`; (b) ler `*ptr`; (c) chamar `abs` de C; (d) fatiar com `&v[1..3]`?
---resolution---
- (a) **Não** exige: criar ponteiros brutos é seguro; o perigo está em usá-los.
- (b) **Sim**: desreferenciar um ponteiro bruto é `unsafe`.
- (c) **Sim**: toda chamada de função externa é `unsafe`.
- (d) **Não**: a fatia é verificada em execução (e entra em pânico se estiver fora dos limites), sem violar a segurança de memória.
:::
