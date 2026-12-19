---
title: Blocos em contato e ligados por fios
---

:::text
## Como atacar um sistema de blocos

Esta lição trata de blocos sobre uma superfície horizontal **lisa**, puxados ou empurrados por forças externas. A lição **Leis de Newton: sistema de blocos** também cobre esse assunto, com outros exemplos; aqui o método é detalhado passo a passo.

Método geral:

1. Desenhe o diagrama de corpo livre de **cada** bloco. Na vertical, peso e normal se anulam em todos.
2. Se os blocos se movem juntos (em contato ou ligados por fios esticados), eles têm **a mesma aceleração** $a$.
3. Aplique $F_R = m\,a$ ao **sistema inteiro** para achar $a$:

$$a = \frac{F_{ext}}{m_1 + m_2 + \dots}$$

4. Para achar uma **força interna** (contato ou tração), aplique a segunda lei a **um dos blocos** isolado, usando o $a$ encontrado.

As forças internas, como contato e tração, aparecem em pares ação-reação e se anulam quando consideramos o sistema inteiro; por isso só as forças **externas** entram no passo 3.
:::

:::text
## Blocos em contato

Dois blocos $A$ e $B$ lado a lado, em contato, são empurrados por uma força horizontal $F$ aplicada em $A$. Eles se movem juntos:

$$a = \frac{F}{m_A + m_B}$$

O bloco $A$ empurra o $B$ com uma **força de contato** $f$. Para $B$, essa é a única força horizontal:

$$f = m_B\,a = \frac{m_B}{m_A + m_B}\,F$$

Por reação, $B$ empurra $A$ com a mesma força $f$, em sentido oposto. Para $A$: $F - f = m_A\,a$.

Observação: a força de contato é **menor** que $F$, porque parte de $F$ é usada para acelerar o bloco $A$. Ela depende de **quais blocos estão à frente** do ponto de contato: é a massa total do que vem "depois" vezes $a$.
:::

:::solved_exercise Exercício resolvido 1: dois blocos em contato
Dois blocos, $A$ de $2\ \text{kg}$ e $B$ de $3\ \text{kg}$, estão em contato sobre uma mesa lisa. Uma força horizontal de $20\ \text{N}$ empurra $A$ contra $B$. Determine a aceleração do conjunto e a força de contato entre os blocos. O que muda se a mesma força empurrar $B$ contra $A$?
---resolution---
Sistema inteiro:

$$a = \frac{20}{2 + 3} = 4\ \text{m/s}^2$$

Força $A$ sobre $B$ (isolando $B$): $f = m_B\,a = 3\cdot 4 = 12\ \text{N}$. Conferindo em $A$: $20 - 12 = 8\ \text{N}$ e $m_A\,a = 2\cdot 4 = 8\ \text{N}$. Está certo.

Se a força empurrar $B$ (que passa a ser o da frente), $a$ continua $4\ \text{m/s}^2$ e a força de contato é a que acelera $A$:

$$f = m_A\,a = 2\cdot 4 = 8\ \text{N}$$

**Resposta:** $a = 4\ \text{m/s}^2$; contato de $12\ \text{N}$ no primeiro caso e de $8\ \text{N}$ no segundo. A força de contato é maior quando o bloco empurrado é o mais pesado.
:::

:::text
## Blocos ligados por fios

Quando os blocos estão em linha, ligados por fios ideais, e uma força $F$ puxa o primeiro, todos têm a mesma aceleração $a = F/(m_{total})$. A **tração em cada trecho** é a força necessária para acelerar **todos os blocos que estão atrás** (depois) daquele trecho:

$$T_{trecho} = \big(\text{massa dos blocos depois do trecho}\big)\cdot a$$

Assim, a tração diminui à medida que nos afastamos do ponto onde a força é aplicada.
:::

:::solved_exercise Exercício resolvido 2: três blocos em fila
Três blocos de $1\ \text{kg}$, $2\ \text{kg}$ e $3\ \text{kg}$, nessa ordem, estão ligados por fios ideais sobre uma mesa lisa. Uma força de $30\ \text{N}$ puxa o bloco de $1\ \text{kg}$ para a frente, ao longo da fila. Determine a aceleração e as trações nos dois fios.
---resolution---
$$a = \frac{30}{1 + 2 + 3} = 5\ \text{m/s}^2$$

Fio entre o bloco de $1\ \text{kg}$ e o de $2\ \text{kg}$: ele puxa os blocos de $2$ e $3\ \text{kg}$.

$$T_1 = (2 + 3)\cdot 5 = 25\ \text{N}$$

Fio entre o de $2\ \text{kg}$ e o de $3\ \text{kg}$: puxa só o de $3\ \text{kg}$.

$$T_2 = 3\cdot 5 = 15\ \text{N}$$

Conferência no primeiro bloco: $30 - T_1 = 30 - 25 = 5\ \text{N} = 1\cdot 5$. Está certo.

**Resposta:** $a = 5\ \text{m/s}^2$, $T_1 = 25\ \text{N}$ e $T_2 = 15\ \text{N}$.
:::

:::text
## Bloco pendurado puxando um bloco sobre a mesa

Um bloco $A$ de massa $m_A$ sobre uma mesa lisa é ligado, por um fio que passa por uma polia ideal na borda da mesa, a um bloco $B$ de massa $m_B$ pendurado.

- Sobre $A$ (horizontal): a única força é a tração, $T = m_A\,a$.
- Sobre $B$ (vertical, descendo): $P_B - T = m_B\,a$.

Somando as duas equações, as trações se cancelam:

$$m_B\,g = (m_A + m_B)\,a \quad\Rightarrow\quad a = \frac{m_B\,g}{m_A + m_B}$$

A tração é **menor que o peso de $B$** (se fosse igual, $B$ não aceleraria):

$$T = m_A\,a = \frac{m_A\,m_B}{m_A + m_B}\,g$$

Note que quem "puxa" o sistema é só o **peso do bloco pendurado**. O peso de $A$ é equilibrado pela normal e não participa.
:::

:::solved_exercise Exercício resolvido 3: a mesa e o bloco pendurado
Um bloco $A$ de $4\ \text{kg}$ está sobre uma mesa lisa e é ligado por um fio ideal, que passa por uma polia ideal, a um bloco $B$ de $1\ \text{kg}$ que pende fora da mesa. O sistema é solto do repouso. Determine a aceleração e a tração do fio.
---resolution---
O peso de $B$ é $10\ \text{N}$ e a massa total do sistema é $5\ \text{kg}$:

$$a = \frac{10}{4 + 1} = 2\ \text{m/s}^2$$

Tração (isolando $A$): $T = 4\cdot 2 = 8\ \text{N}$.

Conferindo em $B$: $P_B - T = 10 - 8 = 2\ \text{N} = 1\cdot 2$. Está certo.

**Resposta:** $a = 2\ \text{m/s}^2$ e $T = 8\ \text{N}$, menor que o peso de $B$ ($10\ \text{N}$).
:::

:::solved_exercise Exercício resolvido 4: um dinamômetro entre blocos
Dois blocos de $2\ \text{kg}$ e $6\ \text{kg}$ estão ligados por um dinamômetro ideal sobre uma mesa lisa. O bloco de $6\ \text{kg}$ é puxado por uma força horizontal de $32\ \text{N}$ ao longo da linha dos blocos. Qual é a leitura do dinamômetro?
---resolution---
$$a = \frac{32}{2 + 6} = 4\ \text{m/s}^2$$

O dinamômetro marca a força que ele transmite ao bloco de $2\ \text{kg}$ (que está atrás):

$$T = 2\cdot 4 = 8\ \text{N}$$

**Resposta:** $8\ \text{N}$. Conferência no outro bloco: $32 - 8 = 24\ \text{N} = 6\cdot 4$.
:::

:::real_world_application Trens e locomotivas
Uma locomotiva puxando vários vagões é um sistema de blocos ligados: a força que acopla o primeiro vagão à locomotiva é a maior, porque acelera todos os vagões atrás dele, e a que liga os dois últimos é a menor. Os engates dos primeiros vagões são, por isso, os mais reforçados.
:::

:::curiosity Por que o fio rompe sempre no mesmo lugar
Em uma fila de blocos puxados por fios iguais, o primeiro fio (o mais próximo da força) é o que sustenta a maior tração. Se a força aumentar até o limite de resistência dos fios, é nele que o rompimento começa.
:::
