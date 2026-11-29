---
title: Impulso de uma Força
---

:::text
## Forças de curta duração

Quando um jogador chuta uma bola, a bola e a chuteira ficam em contato por apenas alguns centésimos de segundo. Nesse intervalo curtíssimo, a força é muito intensa e varia bastante, começando em zero, subindo até um valor máximo e voltando a zero. Em um taco de beisebol, em uma raquete de tênis ou em uma batida de carros acontece o mesmo: forças **grandes** atuando por tempos **muito curtos**.

Para tratar esse tipo de situação, em que é difícil medir a força instante a instante, a Física usa uma grandeza que combina a **intensidade** da força com o **tempo** durante o qual ela atua: o **impulso**.
:::

:::text
## Definição de impulso

Para uma força **constante** $\vec F$ que atua durante um intervalo de tempo $\Delta t$, o impulso é:

$$\vec I = \vec F\cdot\Delta t$$

- O impulso é uma grandeza **vetorial**, com a mesma direção e o mesmo sentido da força (já que $\Delta t > 0$).
- No SI, a unidade é o **newton-segundo** ($\text{N}\cdot\text{s}$). Veremos que ela é equivalente a $\text{kg}\cdot\text{m/s}$, a unidade da quantidade de movimento.
- O módulo do impulso cresce com a intensidade da força **e** com o tempo de atuação: uma força pequena atuando por muito tempo pode ter o mesmo impulso que uma força grande atuando por pouco tempo.

**Força variável.** Quando a força varia com o tempo, como em uma batida, o impulso é medido pela **área sob o gráfico** $F \times t$ entre os instantes inicial e final:

$$I = \text{área sob a curva } F \times t$$

Se for conveniente trabalhar com um valor constante, definimos a **força média** $F_m$ como aquela que, atuando durante o mesmo $\Delta t$, produziria o mesmo impulso: $I = F_m\,\Delta t$.
:::

:::solved_exercise Exercício resolvido 1: força constante
Uma força constante de $50\ \text{N}$ atua sobre um corpo durante $0{,}20\ \text{s}$. Qual é o módulo do impulso?
---resolution---
$$I = F\cdot\Delta t = 50\cdot 0{,}20 = 10\ \text{N}\cdot\text{s}$$

**Resposta:** $10\ \text{N}\cdot\text{s}$, com a direção e o sentido da força.
:::

:::solved_exercise Exercício resolvido 2: força variável
Em uma batida, a força sobre uma bola cresce linearmente de $0$ até $100\ \text{N}$ em $0{,}10\ \text{s}$ e depois diminui linearmente até $0$ em outros $0{,}10\ \text{s}$. Determine o impulso e a força média durante os $0{,}20\ \text{s}$ de contato.
---resolution---
O gráfico $F \times t$ é um triângulo de base $0{,}20\ \text{s}$ e altura $100\ \text{N}$. O impulso é a área do triângulo:

$$I = \frac{1}{2}\cdot 0{,}20\cdot 100 = 10\ \text{N}\cdot\text{s}$$

A força média é o impulso dividido pelo tempo:

$$F_m = \frac{I}{\Delta t} = \frac{10}{0{,}20} = 50\ \text{N}$$

**Resposta:** $I = 10\ \text{N}\cdot\text{s}$ e $F_m = 50\ \text{N}$ (metade do valor máximo, como esperado em um triângulo).
:::

:::solved_exercise Exercício resolvido 3: duas forças, o mesmo impulso
Uma força de $200\ \text{N}$ atua por $0{,}05\ \text{s}$ em um corpo. Por quanto tempo uma força de $20\ \text{N}$ precisaria atuar para dar o mesmo impulso?
---resolution---
Impulso da primeira força: $I = 200\cdot 0{,}05 = 10\ \text{N}\cdot\text{s}$.

Para a segunda força:

$$I = F\cdot\Delta t \quad\Rightarrow\quad \Delta t = \frac{I}{F} = \frac{10}{20} = 0{,}5\ \text{s}$$

**Resposta:** $0{,}5\ \text{s}$: a força é $10$ vezes menor, e o tempo precisa ser $10$ vezes maior.
:::

:::text
## O impulso resultante

Se várias forças atuam sobre um corpo, o **impulso resultante** é o impulso da força resultante: $\vec I_R = \vec F_R\cdot\Delta t$ (ou a soma vetorial dos impulsos de cada força). Esse é o impulso que realmente altera o movimento do corpo, como veremos no teorema do impulso.

Cuidado com o caráter vetorial: duas forças opostas podem ter impulsos que se **cancelam**. O impulso do peso durante $1\ \text{s}$ de queda de um corpo de $1\ \text{kg}$ é $10\ \text{N}\cdot\text{s}$ para baixo, e o impulso da tração de um fio que o sustenta no mesmo tempo é $10\ \text{N}\cdot\text{s}$ para cima, e o impulso resultante é zero.
:::

:::real_world_application O tempo de contato no esporte
Um golfista, um jogador de tênis e um lutador de boxe "acompanham" o movimento depois do contato com a bola ou com o adversário. Esse acompanhamento aumenta o tempo $\Delta t$ de atuação da força e, para uma mesma força, aumenta o impulso transmitido: a bola sai mais rápido. Ao receber uma bola, fazemos o inverso: recuamos a mão para **aumentar** o tempo de contato, reduzindo a força que sentimos.
:::

:::curiosity Newton-segundo e quilograma-metro por segundo
Um $\text{N}\cdot\text{s}$ e um $\text{kg}\cdot\text{m/s}$ são a mesma unidade: como $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$, temos $1\ \text{N}\cdot\text{s} = 1\ \text{kg}\cdot\text{m/s}$. Essa igualdade não é coincidência. Ela anuncia o resultado central desta unidade: o impulso é exatamente a **variação da quantidade de movimento**.
:::
