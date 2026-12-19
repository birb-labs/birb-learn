---
title: Movimento Uniformemente Variado
---

:::text
## O que é o MUV

O **movimento uniformemente variado (MUV)** é o movimento em **linha reta** com **aceleração constante e diferente de zero**:

$$a = \text{constante} \neq 0$$

"Uniformemente variado" quer dizer que a velocidade varia **do mesmo modo** em intervalos de tempo iguais. Se a aceleração é $3\ \text{m/s}^2$, a velocidade aumenta exatamente $3\ \text{m/s}$ a cada segundo, não importa em que momento você olhe.

Exemplo: um corpo parte com $v_0 = 2\ \text{m/s}$ e tem $a = 3\ \text{m/s}^2$.

| $t\ (\text{s})$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $v\ (\text{m/s})$ | 2 | 5 | 8 | 11 | 14 |

A velocidade cresce $3\ \text{m/s}$ por segundo, sempre. Se você encontrar uma tabela em que os acréscimos de velocidade em intervalos iguais não são iguais, o movimento **não** é uniformemente variado.
:::

:::solved_exercise Exercício resolvido 1: é MUV?
Um corpo tem as velocidades abaixo em instantes sucessivos. O movimento é uniformemente variado?

| $t\ (\text{s})$ | 0 | 2 | 4 | 6 |
|---|---|---|---|---|
| $v\ (\text{m/s})$ | 5 | 11 | 17 | 23 |
---resolution---
Em cada intervalo de $2\ \text{s}$ a velocidade aumenta $6\ \text{m/s}$:

$$a = \frac{11 - 5}{2} = \frac{17 - 11}{2} = \frac{23 - 17}{2} = 3\ \text{m/s}^2$$

A aceleração é constante e não nula, portanto o movimento é **uniformemente variado**, com $a = 3\ \text{m/s}^2$.

**Resposta:** sim, é MUV, com $a = 3\ \text{m/s}^2$.
:::

:::text
## Acelerado ou retardado

O sinal de $a$, sozinho, não diz se o corpo "ganha" ou "perde" velocidade. É preciso compará-lo com o sinal de $v$ (ambos medidos no mesmo sentido positivo da trajetória):

| $v$ | $a$ | O módulo da velocidade | Movimento |
|---|---|---|---|
| positiva | positiva | aumenta | acelerado |
| positiva | negativa | diminui | retardado |
| negativa | negativa | aumenta | acelerado |
| negativa | positiva | diminui | retardado |

Regra prática: **mesmo sinal, acelerado; sinais opostos, retardado.** Em um movimento acelerado, a aceleração aponta no mesmo sentido do movimento; no retardado, aponta contra ele.

Atenção: um carro que anda de ré (velocidade negativa) e acelera tem $a$ **negativa**, e mesmo assim o movimento é acelerado, pois $v$ e $a$ têm o mesmo sinal.

## E o movimento uniforme?

No **movimento uniforme (MU)**, $a = 0$ e a velocidade é constante. O MUV é o passo seguinte: a velocidade deixa de ser constante, mas a **aceleração** passa a ser.

| Movimento | Aceleração | Velocidade |
|---|---|---|
| Uniforme (MU) | $a = 0$ | constante |
| Uniformemente variado (MUV) | $a$ constante e não nula | varia linearmente com o tempo |
:::

:::solved_exercise Exercício resolvido 2: classificando o movimento
Em cada caso, diga se o movimento é acelerado ou retardado.

- a) $v = +8\ \text{m/s}$ e $a = +2\ \text{m/s}^2$.
- b) $v = +8\ \text{m/s}$ e $a = -2\ \text{m/s}^2$.
- c) $v = -8\ \text{m/s}$ e $a = -2\ \text{m/s}^2$.
- d) $v = -8\ \text{m/s}$ e $a = +2\ \text{m/s}^2$.
---resolution---
Comparamos os sinais de $v$ e $a$:

- a) mesmo sinal: **acelerado**.
- b) sinais opostos: **retardado**.
- c) mesmo sinal (ambos negativos): **acelerado**, o corpo anda no sentido negativo e ganha velocidade.
- d) sinais opostos: **retardado**, o corpo anda no sentido negativo e perde velocidade.

**Resposta:** a) acelerado; b) retardado; c) acelerado; d) retardado.
:::

:::text
## Velocidade média no MUV

Como a velocidade varia **linearmente** com o tempo, a velocidade média em qualquer intervalo é a **média aritmética** entre as velocidades inicial e final do intervalo:

$$v_m = \frac{v_i + v_f}{2}$$

Essa propriedade vale **somente** para o MUV. Ela é o ponto de partida para deduzir a função horária da posição e a equação de Torricelli, e permite resolver vários problemas sem equações mais longas, pois:

$$\Delta s = v_m\,\Delta t = \frac{v_i + v_f}{2}\,\Delta t$$

Também vale uma propriedade útil: a velocidade média de um intervalo é igual à velocidade instantânea no **instante médio** desse intervalo.
:::

:::solved_exercise Exercício resolvido 3: distância sem a aceleração
Um carro aumenta sua velocidade de $10\ \text{m/s}$ para $30\ \text{m/s}$ em $5\ \text{s}$, com aceleração constante. Que distância ele percorre nesse intervalo?
---resolution---
Como a aceleração é constante, o movimento é um MUV e a velocidade média é a média aritmética:

$$v_m = \frac{10 + 30}{2} = 20\ \text{m/s}$$

$$\Delta s = v_m\,\Delta t = 20\cdot 5 = 100\ \text{m}$$

**Resposta:** $100\ \text{m}$.
:::

:::real_world_application Um carro saindo do semáforo
Um carro que arranca no semáforo, mantendo o pedal do acelerador firme, tem aceleração aproximadamente constante nos primeiros segundos. Medindo a velocidade a cada segundo, os acréscimos são quase iguais, e é por isso que o MUV é um bom modelo para arrancadas e frenagens em linha reta. Fora desses trechos, a aceleração real varia (troca de marcha, resistência do ar), e o modelo deixa de ser exato.
:::

:::curiosity O experimento do plano inclinado de Galileu
Galileu estudou a queda dos corpos "diluindo" a gravidade: fazia esferas rolarem em planos inclinados, que são lentos o bastante para medir o tempo. Ele observou que, partindo do repouso, as distâncias percorridas em tempos iguais e sucessivos estavam na razão $1 : 3 : 5 : 7 \dots$ (os números ímpares). Isso é uma marca do MUV: a distância total cresce com o **quadrado** do tempo ($1, 4, 9, 16\dots$), e a diferença entre quadrados consecutivos dá os números ímpares.
:::
