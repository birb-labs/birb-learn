:::question rs-10 multiple_choice easy rust-fundamentos lessons=variaveis-e-mutabilidade
O que acontece ao compilar este código?

```rust
fn main() {
    let x = 5;
    x = 6;
    println!("{x}");
}
```
---options---
- [ ] Imprime `6`.
- [ ] Imprime `5`.
- [x] Erro de compilação: não se pode atribuir duas vezes a uma variável imutável.
- [ ] Pânico em tempo de execução.
---hints---
- Pense no padrão de mutabilidade das variáveis em Rust.
- `let` sem `mut` cria uma variável cujo valor não muda depois de atribuído.
- O erro é detectado antes de o programa rodar.
---resolution---
Variáveis são **imutáveis por padrão**. A segunda atribuição é rejeitada na compilação (`cannot assign twice to immutable variable`). Para permitir a mudança, declare `let mut x = 5;`.
:::

:::question rs-11 short_text easy rust-fundamentos lessons=variaveis-e-mutabilidade
Qual palavra-chave torna uma variável alterável depois de declarada? (uma palavra)
---answers---
- mut
---hints---
- É uma abreviação de uma palavra em inglês.
- Escreve-se logo depois de `let`.
- Vem de *mutable*.
---resolution---
`let mut contador = 0;` declara uma variável **mutável**. Sem `mut`, o valor não pode ser alterado.
:::

:::question rs-12 multiple_choice medium rust-fundamentos lessons=variaveis-e-mutabilidade
Qual é o valor impresso?

```rust
fn main() {
    let x = 5;
    let x = x * 2;
    {
        let x = x + 1;
        println!("{x}");
    }
    println!("{x}");
}
```
---options---
- [ ] `11` e `11`
- [x] `11` e `10`
- [ ] `10` e `10`
- [ ] `6` e `10`
---hints---
- Cada `let x` cria uma variável nova que sombreia a anterior.
- O bloco interno tem seu próprio `x`, que deixa de existir quando o bloco acaba.
- Dentro do bloco: `x` vale `5 * 2 + 1`. Fora, volta o `x` de valor `10`.
---resolution---
O primeiro `x` vale 5; o segundo (sombreamento) vale `10`. No bloco, um terceiro `x` vale `10 + 1 = 11` e é impresso. Ao sair do bloco, esse `x` some e volta a valer o de `10`.

**Resposta:** `11` e `10`.
:::

:::question rs-13 multiple_choice medium rust-fundamentos lessons=tipos-escalares
Quanto vale `250u8.wrapping_add(10)`?
---options---
- [ ] `260`
- [ ] `255`
- [x] `4`
- [ ] Entra em pânico.
---hints---
- Um `u8` guarda valores de 0 a 255.
- `wrapping_add` dá a volta no limite, como um relógio.
- `260 - 256 = ?`
---resolution---
`250 + 10 = 260`, que não cabe em `u8`. Com `wrapping_add`, o resultado é módulo 256: `260 - 256 = 4`. (`saturating_add` daria 255 e `checked_add` daria `None`.)
:::

:::question rs-14 numeric easy rust-fundamentos answer=3 lessons=tipos-escalares
Qual é o resultado inteiro de `7 / 2` em Rust?
---hints---
- Os dois operandos são inteiros.
- A divisão entre inteiros descarta a parte fracionária.
- O resultado é o quociente, sem arredondar para cima.
---resolution---
Com operandos inteiros, `/` é divisão inteira e trunca em direção a zero: `7 / 2 = 3`. Para obter `3.5`, use floats: `7.0 / 2.0`.
---check---
Math.trunc(7 / 2)
:::

:::question rs-15 multiple_choice medium rust-fundamentos lessons=funcoes-e-expressoes
Por que esta função não compila?

```rust
fn plus_one(x: i32) -> i32 {
    x + 1;
}
```
---options---
- [ ] Falta a palavra `return`.
- [x] O ponto e vírgula transforma a última linha em instrução, e a função devolve `()`.
- [ ] `i32` não pode ser devolvido por funções.
- [ ] Falta declarar `x` como `mut`.
---hints---
- Compare o tipo prometido na assinatura com o que a função de fato devolve.
- Em Rust, o ponto e vírgula tem um efeito sobre o valor da linha.
- Sem `;` a linha é uma expressão e seu valor é o retorno do bloco.
---resolution---
`x + 1;` com ponto e vírgula é uma **instrução**: o valor é descartado e o bloco devolve `()`, mas a assinatura promete `i32`. Remover o `;` resolve (`x + 1`).
:::

:::question rs-16 multiple_choice easy rust-fundamentos lessons=controle-de-fluxo
O que imprime este laço?

```rust
fn main() {
    for i in 0..3 {
        print!("{i} ");
    }
}
```
---options---
- [ ] `0 1 2 3`
- [x] `0 1 2`
- [ ] `1 2 3`
- [ ] `1 2`
---hints---
- Observe se o intervalo é `..` ou `..=`.
- O intervalo `a..b` começa em `a`.
- O fim de `a..b` é exclusivo.
---resolution---
`0..3` vai de 0 até **antes** de 3: 0, 1 e 2. Para incluir o 3, use `0..=3`.
:::

:::question rs-17 numeric medium rust-fundamentos answer=15 lessons=controle-de-fluxo
Qual valor é impresso?

```rust
fn main() {
    let mut sum = 0;
    for n in 1..=5 {
        sum += n;
    }
    println!("{sum}");
}
```
---hints---
- O intervalo `1..=5` inclui os dois extremos.
- O laço acumula cada número em `sum`.
- Some 1 + 2 + 3 + 4 + 5.
---resolution---
O laço soma os números de 1 a 5: `1 + 2 + 3 + 4 + 5 = 15`.
---check---
1 + 2 + 3 + 4 + 5
:::

:::question rs-18 multiple_choice medium rust-fundamentos lessons=controle-de-fluxo
Qual construção repete até um `break` e pode **devolver um valor** por ele?
---options---
- [ ] `for`
- [ ] `while`
- [x] `loop`
- [ ] `if`
---hints---
- Um dos laços não tem condição e só termina com `break`.
- Você pode escrever `break valor;` dentro dele.
- É o laço mais simples, de uma só palavra.
---resolution---
Apenas `loop` aceita `break valor`, pois é o único cuja saída é decidida dentro do corpo; `let r = loop { break 10; };` atribui 10 a `r`. `for` e `while` terminam por outra condição e não devolvem valor.
:::
