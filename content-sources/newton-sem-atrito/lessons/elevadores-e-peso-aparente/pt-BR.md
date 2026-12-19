---
title: Elevadores e peso aparente
---

:::text
## Peso real e peso aparente

O **peso real** de um corpo é $P = m\,g$. O **peso aparente** é a força que o corpo faz sobre o apoio (uma balança, o piso do elevador), ou seja, o valor que a balança indica. Pela terceira lei, ele é igual, em módulo, à **força normal** $N$ que o apoio faz sobre o corpo:

$$P_{ap} = N$$

Para uma pessoa de massa $m$ dentro de um elevador com aceleração $a$ (tomada positiva para **cima**):

$$N - m\,g = m\,a \quad\Rightarrow\quad \boxed{N = m\,(g + a)}$$

| Movimento do elevador | Aceleração | $N$ | Sensação |
|---|---|---|---|
| Repouso ou velocidade constante | $a = 0$ | $m\,g$ | peso normal |
| Acelera para cima ou freia descendo | $a > 0$ (para cima) | $m(g + a)$, maior | mais pesado |
| Acelera para baixo ou freia subindo | $a < 0$ (para baixo) | $m(g - \lvert a\rvert)$, menor | mais leve |
| Queda livre | $a = -g$ | $0$ | ausência de peso aparente |

Importante: o que importa é o **sentido da aceleração**, não o da velocidade. Um elevador subindo e freando tem aceleração para baixo.
:::

:::solved_exercise Exercício resolvido 1: balança no elevador
Uma pessoa de $60\ \text{kg}$ está sobre uma balança em um elevador. Qual é a leitura da balança, em newtons, quando o elevador (a) sobe com aceleração de $2\ \text{m/s}^2$, (b) desce com aceleração de $2\ \text{m/s}^2$ e (c) sobe com velocidade constante?
---resolution---
(a) $a = +2$ (para cima): $N = 60\,(10 + 2) = 720\ \text{N}$.

(b) $a = -2$ (para baixo): $N = 60\,(10 - 2) = 480\ \text{N}$.

(c) $a = 0$: $N = 60\cdot 10 = 600\ \text{N}$.

**Resposta:** $720\ \text{N}$, $480\ \text{N}$ e $600\ \text{N}$.
:::

:::text
## Tração do cabo e queda livre

Para a **cabine inteira** (massa total $M$, incluindo os passageiros), a tração do cabo $T$ obedece:

$$T - M\,g = M\,a \quad\Rightarrow\quad T = M\,(g + a)$$

Se o cabo se rompe, a única força é o peso: a aceleração passa a ser $g$ para baixo. Passageiros e cabine caem juntos, a normal entre eles é nula e a sensação é de **imponderabilidade**, embora o peso real continue existindo. É o mesmo efeito dos astronautas em órbita: eles não estão sem gravidade, estão em queda livre contínua.

Um **dinamômetro** que sustenta um corpo marca a tração, que também é $m(g + a)$ para o corpo preso a ele.
:::

:::solved_exercise Exercício resolvido 2: o cabo do elevador
Um elevador de $800\ \text{kg}$ (com passageiros) sobe com aceleração de $1{,}5\ \text{m/s}^2$. Qual é a tração no cabo? E se desce desacelerando a $1{,}5\ \text{m/s}^2$?
---resolution---
Subindo e acelerando, $a = +1{,}5$:

$$T = 800\,(10 + 1{,}5) = 9\,200\ \text{N}$$

Descendo e **freando**, a aceleração aponta para cima, então $a = +1{,}5$ de novo: $T = 9\,200\ \text{N}$.

**Resposta:** $9\,200\ \text{N}$ nos dois casos, pois a aceleração tem o mesmo sentido.
:::

:::solved_exercise Exercício resolvido 3: balança marcando metade
Dentro de um elevador, uma pessoa nota que a balança marca $60\%$ do seu peso real. Qual é a aceleração do elevador? Em que sentido ela aponta?
---resolution---
$$N = 0{,}6\,m\,g = m\,(g + a) \quad\Rightarrow\quad a = 0{,}6\,g - g = -0{,}4\,g = -4\ \text{m/s}^2$$

O sinal negativo significa que a aceleração aponta **para baixo**.

**Resposta:** $4\ \text{m/s}^2$ para baixo. O elevador pode estar descendo e acelerando, ou subindo e freando.
:::

:::solved_exercise Exercício resolvido 4: corpo pendurado em um dinamômetro
Um corpo de $2\ \text{kg}$ está pendurado em um dinamômetro ideal preso ao teto de um elevador. O dinamômetro marca $26\ \text{N}$. Qual é a aceleração do elevador?
---resolution---
O dinamômetro marca a tração: $T = 26\ \text{N}$.

$$T - m\,g = m\,a \quad\Rightarrow\quad 26 - 20 = 2\,a \quad\Rightarrow\quad a = 3\ \text{m/s}^2$$

**Resposta:** $3\ \text{m/s}^2$, para cima.
:::

:::real_world_application Montanha-russa e astronautas
Em uma montanha-russa, no fundo de uma depressão, a aceleração aponta para cima (centrípeta) e você é pressionado contra o banco; no topo de uma lombada, a aceleração aponta para baixo e você se sente mais leve. Os astronautas treinam a ausência de peso aparente em aviões que descrevem trajetórias parabólicas: durante cerca de $20\ \text{s}$ tudo cai junto, em queda livre.
:::

:::curiosity O experimento do elevador de Einstein
Einstein imaginou uma pessoa em uma caixa fechada: se ela flutua, não sabe se está longe de qualquer planeta ou em queda livre; se está pressionada ao piso, não sabe se está sob gravidade ou em uma nave que acelera. Essa equivalência entre aceleração e gravidade foi o ponto de partida da relatividade geral.
:::
