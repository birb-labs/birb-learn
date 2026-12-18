:::question rs-20 multiple_choice easy rust-dados lessons=tuplas-e-arrays
Qual é o tipo de `[0; 5]`?
---options---
- [x] Um array com cinco zeros.
- [ ] Um vetor que cresce.
- [ ] Uma tupla de cinco elementos.
- [ ] Um array com o valor `0` e o valor `5`.
---hints---
- Esta sintaxe repete um valor.
- O número depois do ponto e vírgula é a quantidade.
- O resultado é `[0, 0, 0, 0, 0]`.
---resolution---
`[valor; n]` cria um array de `n` elementos, todos iguais a `valor`. Aqui: `[0, 0, 0, 0, 0]`, de tipo `[i32; 5]`.
:::

:::question rs-21 multiple_choice medium rust-dados lessons=structs-e-metodos
Qual forma de `self` **consome** a instância, impedindo seu uso depois da chamada?
---options---
- [ ] `&self`
- [ ] `&mut self`
- [x] `self`
- [ ] `Self`
---hints---
- Uma forma só lê, outra modifica, outra toma a posse.
- Se a instância é movida para dentro do método, quem chamou não a tem mais.
- É a forma **sem** o símbolo `&`.
---resolution---
`self` (por valor) **move** a instância para dentro do método. `&self` empresta para leitura e `&mut self` empresta para modificação. `Self` (maiúsculo) é apenas um apelido para o tipo.
:::

:::question rs-22 true_false medium rust-dados answer=false lessons=structs-e-metodos
Em Rust é possível marcar apenas **um campo** de uma struct como mutável, mantendo os demais imutáveis.
---hints---
- A mutabilidade é declarada na variável, não no campo.
- Não existe `mut` dentro da definição da struct.
- A instância inteira é mutável ou imutável.
---resolution---
**Falso.** Mutabilidade pertence à variável que guarda a instância: com `let mut`, todos os campos podem ser alterados; sem ele, nenhum. (Para casos especiais existe a mutabilidade interior, com `Cell` e `RefCell`.)
:::

:::question rs-23 multiple_choice medium rust-dados lessons=enums-e-match
O que o compilador faz se um `match` sobre um enum não cobrir todas as variantes?
---options---
- [ ] Ignora as variantes não tratadas em silêncio.
- [ ] Entra em pânico se alguma variante não tratada aparecer.
- [x] Recusa compilar, indicando as variantes que faltam.
- [ ] Insere automaticamente um braço padrão.
---hints---
- `match` é exaustivo.
- A verificação acontece antes de o programa rodar.
- A mensagem de erro cita "non-exhaustive patterns".
---resolution---
`match` precisa ser **exaustivo**: todos os casos possíveis devem ser tratados, ou o código não compila. É por isso que adicionar uma variante a um enum aponta todos os `match` que precisam ser atualizados. Use `_ =>` quando quiser um caso genérico.
:::

:::question rs-24 multiple_choice medium rust-dados lessons=option-e-result
O que é `names.get(5)` quando o vetor `names` tem apenas 2 elementos?
---options---
- [ ] Entra em pânico.
- [ ] Devolve uma string vazia.
- [x] Devolve `None`.
- [ ] Devolve `null`.
---hints---
- O método `get` é a versão segura de `vetor[i]`.
- O tipo devolvido representa "talvez haja um valor".
- Rust não tem `null`.
---resolution---
`get` devolve `Option<&T>`: `Some(&valor)` se o índice existir e **`None`** se não. A indexação `names[5]` é que entraria em pânico.
:::

:::question rs-25 multiple_choice hard rust-dados lessons=option-e-result
O que o operador `?` faz em `let n: i32 = text.parse()?;` dentro de uma função que devolve `Result`?
---options---
- [ ] Ignora o erro e usa zero.
- [ ] Entra sempre em pânico se houver erro.
- [x] Extrai o valor se for `Ok`; se for `Err`, retorna imediatamente esse erro da função.
- [ ] Transforma o `Result` em `Option`.
---hints---
- Pense em "propagar" o erro para quem chamou.
- Com `Ok`, o fluxo segue normalmente.
- Com `Err`, a função termina na hora.
---resolution---
`?` desembrulha o `Ok` e segue; no caso de `Err`, **retorna imediatamente** com ele (convertendo-o com `From` se preciso). Substitui um `match` de várias linhas.
:::

:::question rs-26 multiple_choice easy rust-colecoes lessons=vec-e-slices
Qual é o tipo recomendado para um parâmetro de função que apenas **lê** uma sequência de inteiros e deve aceitar vetores e arrays?
---options---
- [ ] `Vec<i32>`
- [ ] `&Vec<i32>`
- [x] `&[i32]`
- [ ] `[i32]`
---hints---
- Prefira o tipo mais geral que cumpra a tarefa.
- Uma slice é uma "janela" sobre dados contíguos.
- Tanto `&vec` quanto `&array` se convertem nela.
---resolution---
`&[i32]` (slice) aceita `&Vec<i32>`, `&[i32; N]` e partes `&v[1..3]`. `&Vec<i32>` é mais restritivo sem ganho. `[i32]` sozinho não tem tamanho conhecido e não pode ser passado por valor.
:::

:::question rs-27 numeric medium rust-colecoes answer=4 lessons=strings
Quanto vale `"olá".len()`? (lembre que `á` ocupa 2 bytes em UTF-8)
---hints---
- `len` conta bytes, não caracteres.
- `o` e `l` ocupam 1 byte cada.
- `á` ocupa 2 bytes.
---resolution---
`o` (1) + `l` (1) + `á` (2) = **4 bytes**. Para contar caracteres, use `"olá".chars().count()`, que dá 3.
---check---
1 + 1 + 2
:::

:::question rs-28 multiple_choice medium rust-colecoes lessons=strings
Qual é a diferença essencial entre `String` e `&str`?
---options---
- [ ] `String` é para números e `&str` para texto.
- [x] `String` é dona do texto no heap e pode crescer; `&str` é uma referência a um trecho de texto.
- [ ] `&str` é mutável e `String` não.
- [ ] Não há diferença; são sinônimos.
---hints---
- Pense em posse: quem é dono dos bytes?
- Uma das duas pode receber `push_str`.
- Literais como `"olá"` são do tipo `&str`.
---resolution---
`String` **possui** seu conteúdo (alocado no heap) e pode crescer; `&str` é uma slice emprestada, imutável, que pode apontar para qualquer lugar (um literal, parte de uma `String`).
:::

:::question rs-29 multiple_choice medium rust-colecoes lessons=hashmap-e-hashset
Qual método do `HashMap` insere um valor inicial só se a chave não existir e devolve uma referência mutável para atualizá-lo?
---options---
- [ ] `get_or_create`
- [x] `entry(chave).or_insert(valor)`
- [ ] `put_if_absent`
- [ ] `insert_new`
---hints---
- A API é chamada de "entrada".
- Ela representa uma chave ocupada ou vaga.
- Aparece no padrão `*mapa.entry(k).or_insert(0) += 1`.
---resolution---
`entry(chave).or_insert(valor)` faz uma única busca: insere se faltar e devolve `&mut V`, permitindo `+= 1` em seguida. Os outros nomes não existem.
:::

:::question rs-30 multiple_choice easy rust-organizacao lessons=modulos-e-visibilidade
Em um módulo, o que acontece com uma função declarada sem `pub`?
---options---
- [ ] É pública para todo o programa.
- [x] É privada: visível apenas dentro do módulo (e seus filhos).
- [ ] Só pode ser chamada por `main`.
- [ ] É removida na compilação.
---hints---
- O padrão de visibilidade em Rust é restritivo.
- Para expor, você precisa escrever algo explícito.
- Itens são privados por padrão.
---resolution---
Em Rust tudo é **privado por padrão**. Itens só ficam visíveis para fora do módulo com `pub`.
:::

:::question rs-31 multiple_choice medium rust-organizacao lessons=crates-e-dependencias
No `Cargo.toml`, `foo = "1.2.3"` aceita qual destas versões?
---options---
- [ ] `1.2.2`
- [x] `1.9.0`
- [ ] `2.0.0`
- [ ] `0.9.0`
---hints---
- É equivalente a `^1.2.3`.
- Versões maiores (`MAJOR`) podem quebrar compatibilidade.
- O intervalo é `>=1.2.3` e `<2.0.0`.
---resolution---
`"1.2.3"` aceita `>=1.2.3, <2.0.0`. Portanto `1.9.0` é válida; `1.2.2` é mais antiga, e `2.0.0`/`0.9.0` estão fora da versão maior.
:::
