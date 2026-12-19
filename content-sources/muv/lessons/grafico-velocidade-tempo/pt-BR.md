---
title: Gráfico Velocidade x Tempo
---

:::text
## O gráfico do MUV é uma reta

Como $v = v_0 + a\,t$ é uma função do 1º grau, o gráfico de $v$ em função de $t$ no MUV é sempre uma **reta inclinada** (no MU, em que $a = 0$, seria uma reta horizontal). No eixo horizontal marcamos o tempo e no vertical a velocidade.

O que se lê em uma reta $v \times t$:

- **Onde a reta corta o eixo vertical:** é $v_0$, a velocidade em $t = 0$.
- **Inclinação da reta:** é a aceleração. Tomando dois pontos quaisquer da reta:

$$a = \frac{\Delta v}{\Delta t} = \frac{v_2 - v_1}{t_2 - t_1}$$

- **Onde a reta corta o eixo do tempo:** é o instante em que $v = 0$, ou seja, quando o corpo para e inverte o sentido.
- **Acima do eixo do tempo:** $v > 0$, o corpo anda no sentido positivo. **Abaixo do eixo:** $v < 0$, anda no sentido negativo.

## Os quatro casos

| Reta | Posição em relação ao eixo | $a$ | Movimento |
|---|---|---|---|
| sobe | acima do eixo | positiva | acelerado, avançando |
| desce | acima do eixo | negativa | retardado, avançando |
| desce | abaixo do eixo | negativa | acelerado, recuando |
| sobe | abaixo do eixo | positiva | retardado, recuando |

Uma reta que **desce e atravessa o eixo** mostra um corpo que freia, para e volta acelerando no sentido contrário: a velocidade muda de sinal, mas a aceleração (a inclinação) é a mesma o tempo todo.

Dica de leitura: o módulo da velocidade aumenta quando a reta **se afasta** do eixo do tempo, e diminui quando se **aproxima** dele.
:::

:::solved_exercise Exercício resolvido 1: aceleração pelo gráfico
Em um gráfico $v \times t$, a reta passa pelos pontos $(t, v) = (0\ \text{s},\ 4\ \text{m/s})$ e $(6\ \text{s},\ 22\ \text{m/s})$. Determine a aceleração e escreva a função horária da velocidade.
---resolution---
$$a = \frac{22 - 4}{6 - 0} = \frac{18}{6} = 3\ \text{m/s}^2$$

O ponto em $t = 0$ dá $v_0 = 4\ \text{m/s}$, logo:

$$v = 4 + 3t \quad (\text{SI})$$

**Resposta:** $a = 3\ \text{m/s}^2$ e $v = 4 + 3t$.
:::

:::text
## A área sob o gráfico

A área entre a reta e o eixo do tempo é o **deslocamento**:

$$\Delta s = \text{área sob a curva } v \times t$$

Para o MUV essa área é a de um trapézio (ou de um triângulo, quando $v_0 = 0$). Com bases $v_0$ e $v$ e altura $t$:

$$\Delta s = \frac{(v_0 + v)}{2}\,t$$

que é exatamente a expressão da velocidade média multiplicada pelo tempo.

**Regra dos sinais:** a área acima do eixo conta **positivamente** e a área abaixo do eixo conta **negativamente**.

- Somando as áreas com sinal, obtém-se o **deslocamento**.
- Somando as áreas em módulo, obtém-se a **distância percorrida**.

A ideia vale para qualquer gráfico $v \times t$, mesmo que não seja uma reta única: divide-se a figura em triângulos, retângulos e trapézios e somam-se as áreas.

Do mesmo modo, em um gráfico de **aceleração em função do tempo** ($a \times t$), a área sob a curva é a **variação de velocidade**, $\Delta v$. No MUV esse gráfico é uma reta horizontal, e a área é o retângulo $a\cdot\Delta t$.
:::

:::solved_exercise Exercício resolvido 2: o móvel que freia e volta
O gráfico $v \times t$ de um móvel é uma reta que vai de $v = 10\ \text{m/s}$ em $t = 0$ até $v = -6\ \text{m/s}$ em $t = 8\ \text{s}$. Determine: a) a aceleração; b) o instante em que o móvel inverte o sentido; c) o deslocamento e a distância percorrida em $8\ \text{s}$.
---resolution---
**a)**

$$a = \frac{-6 - 10}{8 - 0} = -2\ \text{m/s}^2$$

**b)** A reta corta o eixo quando $v = 10 - 2t = 0$, ou seja, $t = 5\ \text{s}$.

**c)** São dois triângulos:

- De $0$ a $5\ \text{s}$ (acima do eixo): $\dfrac{5\cdot 10}{2} = +25\ \text{m}$.
- De $5$ a $8\ \text{s}$ (abaixo do eixo): base $3\ \text{s}$ e altura $6\ \text{m/s}$, $\dfrac{3\cdot(-6)}{2} = -9\ \text{m}$.

$$\Delta s = 25 - 9 = 16\ \text{m} \qquad d = 25 + 9 = 34\ \text{m}$$

**Resposta:** a) $-2\ \text{m/s}^2$; b) $5\ \text{s}$; c) deslocamento de $16\ \text{m}$ e distância percorrida de $34\ \text{m}$.
:::

:::solved_exercise Exercício resolvido 3: gráfico com três trechos
Um trem de metrô entre duas estações tem o seguinte gráfico $v \times t$: de $0$ a $4\ \text{s}$ a velocidade cresce uniformemente de $0$ a $20\ \text{m/s}$; de $4$ a $10\ \text{s}$ ela fica constante em $20\ \text{m/s}$; de $10$ a $14\ \text{s}$ ela decresce uniformemente até $0$. Qual é a distância entre as estações e a aceleração em cada trecho?
---resolution---
**Distância:** é a área total, a soma de um triângulo, um retângulo e outro triângulo.

$$\frac{4\cdot 20}{2} + 6\cdot 20 + \frac{4\cdot 20}{2} = 40 + 120 + 40 = 200\ \text{m}$$

(também é a área do trapézio de bases $14\ \text{s}$ e $6\ \text{s}$ e altura $20\ \text{m/s}$: $\dfrac{(14 + 6)\cdot 20}{2} = 200\ \text{m}$).

**Acelerações:**

- De $0$ a $4\ \text{s}$: $a = \dfrac{20 - 0}{4} = 5\ \text{m/s}^2$.
- De $4$ a $10\ \text{s}$: $a = 0$ (movimento uniforme).
- De $10$ a $14\ \text{s}$: $a = \dfrac{0 - 20}{4} = -5\ \text{m/s}^2$.

**Resposta:** $200\ \text{m}$; acelerações de $5$, $0$ e $-5\ \text{m/s}^2$.
:::

:::text
## Roteiro para resolver problemas de gráfico

1. Identifique o que os eixos representam (posição, velocidade ou aceleração).
2. Leia pontos exatos da reta (cruzamentos com os eixos e vértices) em vez de estimar.
3. Aceleração: calcule a inclinação, $\Delta v/\Delta t$, com unidades corretas.
4. Deslocamento: calcule a área, lembrando que abaixo do eixo ela é negativa.
5. Se o gráfico tem trechos diferentes, trate **cada trecho separadamente** e junte as respostas no fim.
6. Confira as unidades: a área de $v \times t$ dá metros, a inclinação dá $\text{m/s}^2$.
:::

:::real_world_application Metrô e elevadores
O gráfico em forma de trapézio do exercício anterior é típico de qualquer transporte que acelera, mantém velocidade e freia: metrô, elevador, trem. Os projetistas limitam o módulo da aceleração (em torno de $1$ a $1{,}5\ \text{m/s}^2$ no metrô) para o conforto dos passageiros. Por isso o trecho de velocidade máxima, o patamar do gráfico, precisa ser longo o bastante para cobrir a distância entre as estações.
:::

:::curiosity E se o gráfico for uma curva?
Se o gráfico $v \times t$ não for uma reta, a aceleração não é constante e o movimento **não** é um MUV. Ainda assim, a ideia continua valendo: a inclinação da **tangente** à curva em um ponto é a aceleração instantânea naquele instante, e a **área** sob a curva continua sendo o deslocamento. Essas duas ideias são a base do cálculo diferencial e integral.
:::
