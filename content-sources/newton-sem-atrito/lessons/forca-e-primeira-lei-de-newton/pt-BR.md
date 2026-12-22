---
title: Força e primeira lei de Newton
---

:::text
## O que é uma força

**Força** é a interação entre dois corpos capaz de deformá-los ou de alterar o seu estado de movimento. Ela é uma grandeza **vetorial**: para descrevê-la não basta o valor, é preciso também a **direção** e o **sentido**.

No Sistema Internacional, a unidade de força é o **newton** ($\text{N}$):

$$1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$$

Um newton é, aproximadamente, o peso de uma maçã pequena de $100\ \text{g}$ na superfície da Terra.

As forças podem ser de **contato** (empurrão, tração de um fio, força normal) ou de **campo**, que atuam à distância (peso, força elétrica, força magnética). Nesta seção todas as superfícies são **lisas** (sem atrito), os fios são **ideais** (massa desprezível e inextensíveis) e as polias são ideais.
:::

:::text
## Força resultante

Quando várias forças atuam sobre o mesmo corpo, o efeito delas é o mesmo de uma única força, a **força resultante** $\vec F_R$, igual à soma vetorial de todas:

$$\vec F_R = \vec F_1 + \vec F_2 + \dots + \vec F_n$$

Casos mais comuns para duas forças de módulos $F_1$ e $F_2$:

| Situação | Módulo da resultante |
|---|---|
| Mesma direção e mesmo sentido | $F_R = F_1 + F_2$ |
| Mesma direção e sentidos opostos | $F_R = \lvert F_1 - F_2 \rvert$ |
| Perpendiculares | $F_R = \sqrt{F_1^2 + F_2^2}$ |
| Ângulo $\theta$ qualquer entre elas | $F_R = \sqrt{F_1^2 + F_2^2 + 2\,F_1 F_2\cos\theta}$ |

Para muitas forças, o mais seguro é escolher eixos $x$ e $y$, decompor cada força e somar as componentes:

$$F_{R,x} = \sum F_x \qquad F_{R,y} = \sum F_y \qquad F_R = \sqrt{F_{R,x}^2 + F_{R,y}^2}$$
:::

:::solved_exercise Exercício resolvido 1: soma de duas forças
Duas forças de $6\ \text{N}$ e $8\ \text{N}$ atuam sobre um mesmo corpo. Qual é o módulo da resultante quando elas (a) têm o mesmo sentido, (b) têm sentidos opostos e (c) são perpendiculares?
---resolution---
(a) Mesmo sentido: $F_R = 6 + 8 = 14\ \text{N}$.

(b) Sentidos opostos: $F_R = 8 - 6 = 2\ \text{N}$, no sentido da maior.

(c) Perpendiculares: o módulo é a hipotenusa de um triângulo retângulo de catetos $6$ e $8$:

$$F_R = \sqrt{6^2 + 8^2} = \sqrt{100} = 10\ \text{N}$$

**Resposta:** $14\ \text{N}$, $2\ \text{N}$ e $10\ \text{N}$. O módulo da resultante de duas forças de módulos dados varia entre o valor mínimo ($\lvert F_1 - F_2\rvert$) e o máximo ($F_1 + F_2$).
:::

:::text
## Primeira lei de Newton: a lei da inércia

> Um corpo em repouso permanece em repouso, e um corpo em movimento retilíneo uniforme permanece em MRU, a menos que uma força resultante não nula atue sobre ele.

Em linguagem matemática:

$$\vec F_R = \vec 0 \quad\Longleftrightarrow\quad \vec v = \text{constante}$$

A tendência dos corpos de manter o seu estado de movimento é a **inércia**. A **massa** é a medida da inércia: quanto maior a massa, mais difícil é alterar a velocidade do corpo.

Uma consequência importante: **não é preciso uma força para manter um corpo em movimento**. É preciso uma força apenas para **mudar** a velocidade (em módulo, em direção ou em sentido). Por isso, em uma superfície perfeitamente lisa, um bloco lançado continua deslizando com velocidade constante.
:::

:::text
## Equilíbrio

Um corpo está em **equilíbrio** (de translação) quando a força resultante sobre ele é nula. Há dois casos:

- **Equilíbrio estático:** o corpo está em repouso ($\vec v = \vec 0$).
- **Equilíbrio dinâmico:** o corpo está em MRU (velocidade constante e diferente de zero).

Em ambos, $\vec a = \vec 0$. Para resolver um problema de equilíbrio, escreva $\sum F_x = 0$ e $\sum F_y = 0$.

A primeira lei só vale em **referenciais inerciais**, isto é, referenciais que não aceleram. Dentro de um ônibus que freia, o passageiro parece ser "jogado" para a frente; visto da rua, ele apenas continua com a velocidade que tinha, enquanto o ônibus diminui a sua.
:::

:::solved_exercise Exercício resolvido 2: três forças em equilíbrio
Sobre uma partícula atuam três forças no plano: $\vec F_1 = 30\ \text{N}$ para o leste, $\vec F_2 = 40\ \text{N}$ para o norte e uma terceira força $\vec F_3$. A partícula está em equilíbrio. Determine o módulo e a direção de $\vec F_3$.
---resolution---
Equilíbrio: $\vec F_1 + \vec F_2 + \vec F_3 = \vec 0$, logo $\vec F_3 = -(\vec F_1 + \vec F_2)$.

A soma $\vec F_1 + \vec F_2$ tem módulo

$$\sqrt{30^2 + 40^2} = 50\ \text{N}$$

e aponta para o nordeste, formando com o leste um ângulo $\alpha$ tal que $\tan\alpha = 40/30$ (aproximadamente $53^\circ$).

**Resposta:** $F_3 = 50\ \text{N}$, com a mesma direção da soma, mas sentido oposto (sudoeste, a cerca de $53^\circ$ abaixo do oeste).
:::

:::solved_exercise Exercício resolvido 3: o bloco que desliza sobre o gelo
Um bloco de $2\ \text{kg}$ desliza sobre uma superfície horizontal perfeitamente lisa com velocidade de $5\ \text{m/s}$. Qual é a força horizontal necessária para manter essa velocidade?
---resolution---
Como não há atrito, nenhuma força horizontal atua sobre o bloco. Na vertical, o peso e a força normal se equilibram. A força resultante é nula e, pela primeira lei, a velocidade permanece constante.

**Resposta:** $0\ \text{N}$. Nenhuma força é necessária: o bloco continua em MRU por inércia.
:::

:::real_world_application O cinto de segurança
Quando um carro freia bruscamente, os ocupantes tendem a continuar com a velocidade que tinham, por inércia, e seguem para a frente em relação ao carro. O cinto de segurança aplica a força que desacelera o corpo junto com o veículo. O encosto de cabeça cumpre o papel inverso: em uma batida traseira, o carro é empurrado para a frente e a cabeça, por inércia, tende a ficar para trás.
:::

:::curiosity Galileu antes de Newton
A ideia de inércia foi formulada por Galileu Galilei no início do século XVII, ao estudar bolas rolando em planos inclinados: quanto mais liso o plano, mais longe a bola chegava. Ele concluiu que, sem nenhum obstáculo, ela nunca pararia. Newton incorporou esse princípio como a primeira lei no livro Principia, de 1687, e o colocou como ponto de partida de toda a dinâmica.
:::
