---
title: Curvas de aquecimento e resfriamento
---

:::text
## Curva de aquecimento de uma substância pura

Ao aquecer uma substância pura com fonte de calor constante, registra-se a temperatura em função do tempo. Para a água, partindo do gelo a $-20\ {}^\circ\text{C}$ e a $1\ \text{atm}$, a curva tem cinco trechos:

| Trecho | Estado(s) | Temperatura |
|---|---|---|
| 1 | sólido | sobe |
| 2 (patamar) | sólido + líquido (fusão) | **constante** em $0\ {}^\circ\text{C}$ |
| 3 | líquido | sobe |
| 4 (patamar) | líquido + gás (ebulição) | **constante** em $100\ {}^\circ\text{C}$ |
| 5 | gás | sobe |

Nos **patamares**, o calor recebido não aumenta a temperatura: é usado para romper as interações entre as partículas (**calor latente**). Nos trechos inclinados, o calor aumenta a energia cinética média das partículas (**calor sensível**), e a temperatura sobe.

A curva de resfriamento é a imagem espelhada: patamares na solidificação e na condensação, nas mesmas temperaturas.

O patamar da ebulição é mais longo que o da fusão porque a vaporização exige muito mais calor que a fusão (para a água, $2260\ \text{J/g}$ contra $334\ \text{J/g}$).
:::

:::text
## Misturas: sem patamar bem definido

Em uma **mistura comum** (como água com sal), a temperatura **não se mantém constante** durante a mudança de estado: ela começa a mudar em uma temperatura e termina em outra (**faixa de fusão** e **faixa de ebulição**). A curva mostra trechos inclinados onde uma substância pura teria patamares. Isso acontece porque a composição do líquido muda durante o processo.

Existem dois casos especiais que se **comportam como substâncias puras** em uma das mudanças de estado:

| Caso | Comportamento | Exemplo |
|---|---|---|
| **Mistura eutética** | funde com temperatura **constante** (patamar na fusão), mas ferve com temperatura variável | liga de solda $\approx 63\%$ estanho e $37\%$ chumbo; fundem a $183\ {}^\circ\text{C}$ |
| **Mistura azeotrópica** | ferve com temperatura **constante** (patamar na ebulição), mas funde com temperatura variável | álcool etílico $96\%$ e água; ebulição a $78{,}2\ {}^\circ\text{C}$ |

Esses casos são uma limitação ao critério "patamar significa substância pura": para decidir, observe **as duas** mudanças de estado.

Resumo para identificar amostras em um gráfico:

- patamares na fusão **e** na ebulição: substância pura;
- sem patamar na fusão e na ebulição: mistura comum;
- patamar só na fusão: mistura eutética;
- patamar só na ebulição: mistura azeotrópica.
:::

:::text
## Lendo o gráfico temperatura x tempo

1. Os **trechos inclinados** correspondem a uma única fase (ou a mistura de fases em uma mistura comum) sendo aquecida.
2. Os **patamares** marcam as mudanças de estado: a temperatura do patamar é o ponto de fusão ou o de ebulição.
3. A **duração** de um patamar, com fonte de potência constante, é proporcional ao calor latente absorvido: $Q = P\cdot\Delta t$.
4. A **inclinação** de um trecho é inversamente proporcional à capacidade térmica do material naquele estado: quanto maior o calor específico, mais lentamente a temperatura sobe.
5. Se duas amostras do mesmo material têm patamares na mesma temperatura, mas uma tem patamar mais longo, ela tem **maior massa**.

Calor sensível: $Q = m\,c\,\Delta T$. Calor latente: $Q = m\,L$.
:::

:::solved_exercise Exercício resolvido 1: lendo uma curva de aquecimento
Uma amostra é aquecida por uma fonte constante e a temperatura é registrada: $t = 0$: $-10\ {}^\circ\text{C}$; $t = 2\ \text{min}$: $0\ {}^\circ\text{C}$; $t = 8\ \text{min}$: $0\ {}^\circ\text{C}$; $t = 12\ \text{min}$: $60\ {}^\circ\text{C}$; $t = 18\ \text{min}$: $120\ {}^\circ\text{C}$ (sem patamar até aí); o experimento termina. Identifique o estado em cada intervalo e o ponto de fusão.
---resolution---
- De $0$ a $2\ \text{min}$: temperatura sobe de $-10$ a $0\ {}^\circ\text{C}$, a amostra está **sólida**.
- De $2$ a $8\ \text{min}$: temperatura constante em $0\ {}^\circ\text{C}$, **fusão** (sólido + líquido). O ponto de fusão é $0\ {}^\circ\text{C}$.
- De $8$ a $18\ \text{min}$: temperatura sobe de $0$ a $120\ {}^\circ\text{C}$ sem patamar. Em uma amostra de água, ela teria um patamar em $100\ {}^\circ\text{C}$ ao ferver; como o enunciado diz que não houve patamar, o material não é água pura nessa faixa (ou o gráfico não registra a ebulição). Em todo caso, a parte líquida é de $8$ a $12\ \text{min}$ (até a temperatura de ebulição, que o enunciado não fornece).

O ponto central: o patamar em $0\ {}^\circ\text{C}$ indica fusão a $0\ {}^\circ\text{C}$.

**Resposta:** sólido de $0$ a $2\ \text{min}$; fusão de $2$ a $8\ \text{min}$ ($\text{PF} = 0\ {}^\circ\text{C}$); depois, material já líquido.
:::

:::solved_exercise Exercício resolvido 2: energia para derreter gelo
Quanta energia é necessária para aquecer $10\ \text{g}$ de gelo de $-10\ {}^\circ\text{C}$ até água líquida a $0\ {}^\circ\text{C}$? Use $c_{gelo} = 2{,}1\ \text{J/(g}\cdot{}^\circ\text{C)}$ e $L_{fusão} = 334\ \text{J/g}$.
---resolution---
Primeiro o gelo é aquecido de $-10$ a $0\ {}^\circ\text{C}$ (calor sensível):

$$Q_1 = m\,c\,\Delta T = 10 \cdot 2{,}1 \cdot 10 = 210\ \text{J}$$

Depois ele funde a $0\ {}^\circ\text{C}$ (calor latente):

$$Q_2 = m\,L = 10 \cdot 334 = 3340\ \text{J}$$

$$Q = 210 + 3340 = 3550\ \text{J}$$

**Resposta:** $3550\ \text{J}$. A fusão consome muito mais energia que o aquecimento do sólido, e é isso que torna o patamar longo no gráfico.
:::

:::curiosity Solda e fusíveis
A solda de estanho e chumbo foi escolhida perto da composição eutética: ela passa de sólido a líquido em uma temperatura única e baixa, o que facilita o trabalho com ferro de solda. As ligas de cada metal puro ou de composição diferente passam por uma faixa pastosa, em que há sólido e líquido ao mesmo tempo.
:::
