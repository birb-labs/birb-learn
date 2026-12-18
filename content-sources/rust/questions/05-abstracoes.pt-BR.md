:::question rs-60 multiple_choice easy rust-traits lessons=genericos
O que significa `fn largest<T: PartialOrd>(a: T, b: T) -> T`?
---options---
- [ ] A função só aceita inteiros.
- [x] A função aceita qualquer tipo `T` que possa ser comparado com `>`.
- [ ] A função devolve sempre o primeiro argumento.
- [ ] `T` é uma constante.
---hints---
- `T` é um parâmetro de tipo.
- O que vem depois dos dois pontos é um limite de trait.
- `PartialOrd` é o trait das comparações `<` e `>`.
---resolution---
`T` é um tipo genérico, restrito por `PartialOrd`: só serve para tipos que sabem ser comparados. Assim o corpo pode usar `>`.
:::

:::question rs-61 multiple_choice medium rust-traits lessons=genericos
O que é a **monomorfização**?
---options---
- [ ] Converter um tipo genérico em `dyn Trait` em tempo de execução.
- [x] O compilador gerar uma versão especializada do código genérico para cada tipo concreto usado.
- [ ] Reduzir um programa a um único arquivo.
- [ ] Alocar genéricos sempre no heap.
---hints---
- Explica por que genéricos em Rust não têm custo em execução.
- Acontece durante a compilação.
- Uma cópia do código para cada tipo usado.
---resolution---
Na monomorfização, `largest(3, 8)` e `largest(2.5, 1.1)` viram funções separadas e otimizadas para `i32` e `f64`. O custo é um binário maior e compilação mais lenta, mas a execução é tão rápida quanto código escrito à mão.
:::

:::question rs-62 multiple_choice easy rust-traits lessons=traits
Qual é a função principal de um **trait**?
---options---
- [ ] Armazenar dados em campos.
- [x] Definir um conjunto de métodos (comportamento) que vários tipos podem implementar.
- [ ] Declarar uma variável global.
- [ ] Controlar a visibilidade de módulos.
---hints---
- Em outras linguagens se parece com uma interface.
- Descreve o que um tipo "sabe fazer".
- Cada tipo o implementa com `impl Trait for Tipo`.
---resolution---
Traits descrevem **comportamento compartilhado**. Funções genéricas podem exigir que um tipo implemente certos traits, e `dyn Trait` permite tratar tipos diferentes de forma uniforme.
:::

:::question rs-63 true_false hard rust-traits answer=false lessons=traits
Você pode implementar o trait `Display` (da biblioteca padrão) para o tipo `Vec<i32>` (também da biblioteca padrão) no seu crate.
---hints---
- Existe a "regra do órfão".
- Nem o trait nem o tipo foram definidos por você.
- A saída comum é envolver o tipo em uma struct sua (*newtype*).
---resolution---
**Falso.** A regra do órfão exige que pelo menos o trait **ou** o tipo seja definido no seu crate. Aqui ambos são da biblioteca padrão. Para contornar, crie `struct Wrapper(Vec<i32>);` e implemente `Display` para ela.
:::

:::question rs-64 multiple_choice medium rust-traits lessons=trait-objects
Qual é a vantagem de `Vec<Box<dyn Shape>>` sobre `Vec<T>` com `T: Shape`?
---options---
- [ ] É mais rápido em todos os casos.
- [x] Permite guardar tipos concretos diferentes no mesmo vetor.
- [ ] Evita o uso de traits.
- [ ] Elimina a necessidade de `Box`.
---hints---
- `Vec<T>` exige um único tipo `T`.
- Com `dyn`, o método certo é descoberto em execução.
- Há um pequeno custo por chamada (vtable).
---resolution---
Com `dyn Shape`, círculos, retângulos etc. coexistem na mesma coleção, pois cada elemento é um ponteiro gordo (dado + vtable). Em troca, há um pequeno custo de despacho dinâmico.
:::

:::question rs-65 multiple_choice medium rust-traits lessons=traits-da-biblioteca-padrao
Em que ordem estes valores são descartados no fim do escopo?

```rust
let _a = Guard("a");
let _b = Guard("b");
```
---options---
- [ ] `a` e depois `b`.
- [x] `b` e depois `a` (ordem inversa da criação).
- [ ] Ao mesmo tempo.
- [ ] Ordem aleatória.
---hints---
- Pense na pilha: o último a entrar é o primeiro a sair.
- A ordem é determinística.
- A variável criada por último é descartada primeiro.
---resolution---
As variáveis locais são descartadas em **ordem inversa** à declaração: primeiro `_b`, depois `_a`.
:::

:::question rs-66 multiple_choice medium rust-funcional lessons=closures
Qual trait uma closure implementa se **modifica** uma variável capturada, mas pode ser chamada várias vezes?
---options---
- [ ] `Fn`
- [x] `FnMut`
- [ ] `FnOnce`
- [ ] `Copy`
---hints---
- Existem três traits para closures, de acordo com a captura.
- Modificar o ambiente exige uma captura mutável.
- `FnOnce` serve para closures que consomem o que capturam.
---resolution---
Uma closure que altera o ambiente (captura `&mut`) implementa `FnMut`. `Fn` apenas lê; `FnOnce` consome valores capturados e só pode ser chamada uma vez.
:::

:::question rs-67 true_false medium rust-funcional answer=true lessons=closures
É necessário `move` na closure passada a `thread::spawn` quando ela usa variáveis locais, pois a thread pode viver mais que a função.
---hints---
- Uma referência a uma variável local não pode sobreviver à função.
- `move` transfere a posse para a closure.
- Sem ele, o compilador reclama que a closure pode sobreviver aos dados emprestados.
---resolution---
**Verdadeiro.** `move` faz a closure tomar a posse das variáveis capturadas, evitando referências pendentes para uma pilha que já terá sido liberada.
:::

:::question rs-68 numeric medium rust-funcional answer=165 lessons=iteradores
Qual é o resultado?

```rust
let total: u32 = (1..=10)
    .filter(|n| n % 2 == 1)
    .map(|n| n * n)
    .sum();
```
---hints---
- Ímpares entre 1 e 10: 1, 3, 5, 7, 9.
- Eleve cada um ao quadrado.
- 1 + 9 + 25 + 49 + 81.
---resolution---
Ímpares: 1, 3, 5, 7, 9. Quadrados: 1, 9, 25, 49, 81. Soma = **165**.
---check---
1 + 9 + 25 + 49 + 81
:::

:::question rs-69 multiple_choice medium rust-funcional lessons=iteradores
Por que `numbers.iter().map(|n| n * 2);` sozinho (sem consumir) não faz nada?
---options---
- [ ] Porque `map` não existe.
- [x] Iteradores são preguiçosos: nada é calculado até que um consumidor (como `collect` ou `sum`) peça os valores.
- [ ] Porque falta `mut`.
- [ ] Porque `iter` devolve um vetor vazio.
---hints---
- Existem adaptadores e consumidores.
- `map` é um adaptador.
- O compilador até avisa que o resultado é "unused" e "iterators are lazy".
---resolution---
Adaptadores como `map` apenas descrevem a transformação. O trabalho só ocorre quando um **consumidor** (`collect`, `sum`, `for`...) puxa os valores.
:::

:::question rs-70 multiple_choice medium rust-erros lessons=tratamento-de-erros
Quando usar `panic!` em vez de devolver `Result`?
---options---
- [ ] Para qualquer erro de entrada do usuário.
- [ ] Para arquivos que podem não existir.
- [x] Para estados que indicam um bug e nunca deveriam ocorrer.
- [ ] Sempre que a função puder falhar.
---hints---
- Falhas esperadas devem deixar o chamador decidir.
- Pânico encerra o programa.
- Reserve-o para violações de invariantes, ou seja, bugs.
---resolution---
`Result` é para falhas **previsíveis** (arquivo ausente, entrada inválida). `panic!` é para situações que significam um **bug** (invariante violada), em que continuar seria incorreto.
:::

:::question rs-71 short_text medium rust-erros lessons=tratamento-de-erros,option-e-result
Qual operador, colocado ao final de uma expressão que devolve `Result`, propaga o erro para o chamador? (um caractere)
---answers---
- ?
---hints---
- É um sinal de pontuação.
- Substitui um `match` com retorno antecipado.
- É o ponto de interrogação.
---resolution---
O operador **`?`** devolve o `Err` imediatamente da função atual ou extrai o valor do `Ok`.
:::
