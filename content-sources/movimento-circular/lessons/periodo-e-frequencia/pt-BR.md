---
title: Período e Frequência
---

:::text
## Duas formas de contar as voltas

Em um movimento que se repete, como o de uma roda girando, podemos perguntar duas coisas:

- **Quanto tempo** leva uma volta completa? Essa é a pergunta do **período**.
- **Quantas voltas** ocorrem em cada segundo? Essa é a pergunta da **frequência**.

**Período** ($T$) é o intervalo de tempo de **uma** volta completa:

$$T = \frac{\Delta t}{n}$$

**Frequência** ($f$) é o número de voltas por unidade de tempo:

$$f = \frac{n}{\Delta t}$$

em que $n$ é o número de voltas dadas no intervalo de tempo $\Delta t$.
:::

:::text
## Uma é o inverso da outra

Se uma roda dá $4$ voltas por segundo, cada volta leva $\tfrac{1}{4}\ \text{s}$. Em geral:

$$\boxed{f = \frac{1}{T} \qquad\text{ou}\qquad T = \frac{1}{f}}$$

Ou seja, $f\cdot T = 1$. Frequência e período são **inversamente proporcionais**: se a frequência dobra, o período cai pela metade.

| Grandeza | Símbolo | Unidade no SI | Outras unidades usuais |
|---|---|---|---|
| Período | $T$ | segundo ($\text{s}$) | minuto, hora, dia |
| Frequência | $f$ | hertz ($\text{Hz} = \text{s}^{-1}$) | rpm (rotações por minuto) |

Um **hertz** é uma volta por segundo. Para a unidade **rpm**:

$$1\ \text{rpm} = \frac{1}{60}\ \text{Hz} \qquad\text{ou}\qquad 1\ \text{Hz} = 60\ \text{rpm}$$

Para passar de rpm para Hz, divida por $60$. Para passar de Hz para rpm, multiplique por $60$.
:::

:::solved_exercise Exercício resolvido 1: do rpm para hertz e segundos
Um motor gira com frequência de $1200\ \text{rpm}$. Determine a frequência em hertz e o período em segundos.
---resolution---
Convertendo:

$$f = \frac{1200}{60} = 20\ \text{Hz}$$

O período é o inverso:

$$T = \frac{1}{f} = \frac{1}{20} = 0{,}05\ \text{s}$$

**Resposta:** $f = 20\ \text{Hz}$ e $T = 0{,}05\ \text{s}$ (isto é, $50\ \text{ms}$).
:::

:::solved_exercise Exercício resolvido 2: contando voltas
Uma roda gira com frequência de $8\ \text{Hz}$. Quantas voltas ela dá em $2{,}5$ minutos?
---resolution---
Primeiro, o tempo em segundos: $2{,}5\ \text{min} = 150\ \text{s}$.

Como $f = n/\Delta t$, o número de voltas é:

$$n = f\cdot\Delta t = 8\cdot 150 = 1200\ \text{voltas}$$

**Resposta:** $1200$ voltas.
:::

:::text
## O período dos ponteiros do relógio

Os relógios analógicos são uma ótima fonte de períodos conhecidos:

| Ponteiro | Período | Frequência |
|---|---|---|
| Segundos | $60\ \text{s}$ | $1\ \text{rpm}$ |
| Minutos | $60\ \text{min} = 3600\ \text{s}$ | $1\ \text{volta/h}$ |
| Horas | $12\ \text{h}$ | $\tfrac{1}{12}\ \text{volta/h}$ |

Comparando: o ponteiro dos minutos tem frequência $12$ vezes maior que o das horas, e o dos segundos, $60$ vezes maior que o dos minutos. Atenção: é comum, em provas, o enunciado dar o período em horas ou minutos e pedir o resultado em segundos. Converta sempre antes de usar as fórmulas.
:::

:::solved_exercise Exercício resolvido 3: um satélite em órbita
Um satélite artificial completa uma volta em torno da Terra a cada $90$ minutos. Quantas voltas ele dá em um dia?
---resolution---
Um dia tem $24\ \text{h} = 24\cdot 60 = 1440\ \text{min}$.

$$n = \frac{\Delta t}{T} = \frac{1440}{90} = 16\ \text{voltas}$$

**Resposta:** $16$ voltas por dia.
:::

:::text
## Quando dois corpos se reencontram

Dois corpos em MCU na **mesma circunferência** saem juntos de um mesmo ponto. Quando eles voltam a se encontrar?

- **Mesmo sentido:** o mais rápido ganha uma volta completa de vantagem sobre o mais lento. A frequência relativa é a **diferença** $f_1 - f_2$.
- **Sentidos opostos:** juntos, eles completam uma volta entre si. A frequência relativa é a **soma** $f_1 + f_2$.

O tempo até o encontro é o inverso da frequência relativa:

$$t_{enc} = \frac{1}{|f_1 - f_2|} \quad(\text{mesmo sentido}) \qquad\qquad t_{enc} = \frac{1}{f_1 + f_2} \quad(\text{sentidos opostos})$$

Se o enunciado perguntar quando eles voltam a **estar juntos no ponto de partida**, o raciocínio é outro: o tempo precisa ser um múltiplo comum dos dois períodos (o menor tempo é o MMC dos períodos).
:::

:::solved_exercise Exercício resolvido 4: corredores em uma pista circular
Dois atletas correm em uma pista circular, saindo do mesmo ponto no mesmo instante. O primeiro dá uma volta a cada $60\ \text{s}$ e o segundo, a cada $90\ \text{s}$. (a) Depois de quanto tempo os dois voltam a estar juntos no ponto de partida? (b) Se corressem em sentidos opostos, depois de quanto tempo se cruzariam pela primeira vez?
---resolution---
**(a)** O tempo deve ser múltiplo de $60\ \text{s}$ e de $90\ \text{s}$: o menor é $\text{MMC}(60, 90) = 180\ \text{s}$.

**(b)** As frequências são $f_1 = \dfrac{1}{60}\ \text{Hz}$ e $f_2 = \dfrac{1}{90}\ \text{Hz}$. Em sentidos opostos, a frequência relativa é a soma:

$$f_{rel} = \frac{1}{60} + \frac{1}{90} = \frac{3 + 2}{180} = \frac{5}{180} = \frac{1}{36}\ \text{Hz}$$

$$t = \frac{1}{f_{rel}} = 36\ \text{s}$$

**Resposta:** (a) $180\ \text{s}$; (b) $36\ \text{s}$.
:::

:::real_world_application Frequências em toda parte
O hertz aparece em muitos contextos: a rede elétrica brasileira oscila a $60\ \text{Hz}$, o som mais grave que o ouvido humano percebe está perto de $20\ \text{Hz}$, e um processador moderno opera na casa dos bilhões de hertz ($\text{GHz}$). Nos motores de carro, a rotação é dada em rpm: em marcha lenta, um motor costuma ficar em torno de $800\ \text{rpm}$, ou seja, cerca de $13\ \text{voltas}$ do virabrequim por segundo.
:::

:::curiosity O hertz e Heinrich Hertz
A unidade de frequência homenageia o físico alemão Heinrich Hertz, que demonstrou experimentalmente a existência das ondas eletromagnéticas em 1887. Antes disso, a unidade usada era "ciclos por segundo", abreviada c/s.
:::
