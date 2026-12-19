---
title: Equação de Torricelli
---

:::text
## Uma equação sem o tempo

Muitos problemas não dão o tempo e não pedem o tempo: fornecem velocidades e a distância percorrida (ou pedem uma delas). Para esses casos, eliminamos $t$ entre as duas funções horárias do MUV.

De $v = v_0 + a\,t$ tiramos $t = \dfrac{v - v_0}{a}$ e substituímos em $\Delta s = v_0\,t + \dfrac{a\,t^2}{2}$:

$$\Delta s = v_0\,\frac{v - v_0}{a} + \frac{a}{2}\,\frac{(v - v_0)^2}{a^2} = \frac{(v - v_0)\,(2v_0 + v - v_0)}{2a} = \frac{v^2 - v_0^2}{2a}$$

Chegamos à **equação de Torricelli**:

$$\boxed{v^2 = v_0^2 + 2\,a\,\Delta s}$$

Ela relaciona velocidade final, velocidade inicial, aceleração e **deslocamento**, sem o tempo.

## Quando usar cada equação

| Pergunta do problema | Equação mais direta |
|---|---|
| velocidade em um instante dado | $v = v_0 + a\,t$ |
| posição em um instante dado | $s = s_0 + v_0\,t + \dfrac{a\,t^2}{2}$ |
| velocidade após um deslocamento dado (sem tempo) | $v^2 = v_0^2 + 2\,a\,\Delta s$ |
| deslocamento conhecendo as duas velocidades e o tempo | $\Delta s = \dfrac{v_0 + v}{2}\,t$ |

## Cuidados

- $\Delta s$ é o **deslocamento** (com sinal), e não a distância percorrida. Se o corpo inverte o sentido, a equação continua correta com o deslocamento, mas não dá a distância total.
- $v^2$ não tem sinal: a equação dá $v = \pm\sqrt{\dots}$, e o sinal escolhido depende do sentido do movimento naquele ponto.
- Se o resultado de $v^2$ for negativo, o corpo **nunca chega** àquele deslocamento: ele para e volta antes.
- Para $v_0 = 0$, fica $v^2 = 2\,a\,\Delta s$. Para parar ($v = 0$), fica $\Delta s = -\dfrac{v_0^2}{2a}$ (com $a < 0$).
:::

:::solved_exercise Exercício resolvido 1: velocidade após um deslocamento
Um carro parte do repouso com aceleração constante de $2\ \text{m/s}^2$. Qual é a sua velocidade após percorrer $100\ \text{m}$?
---resolution---
$$v^2 = v_0^2 + 2\,a\,\Delta s = 0 + 2\cdot 2\cdot 100 = 400 \quad\Rightarrow\quad v = 20\ \text{m/s}$$

**Resposta:** $20\ \text{m/s}$ (ou $72\ \text{km/h}$).
:::

:::solved_exercise Exercício resolvido 2: aceleração de uma freada
Um trem a $30\ \text{m/s}$ freia uniformemente e para após percorrer $450\ \text{m}$. Qual é a aceleração e quanto tempo dura a frenagem?
---resolution---
**Aceleração:**

$$0 = 30^2 + 2\,a\cdot 450 \quad\Rightarrow\quad a = -\frac{900}{900} = -1\ \text{m/s}^2$$

**Tempo:**

$$0 = 30 - 1\cdot t \quad\Rightarrow\quad t = 30\ \text{s}$$

Conferência com a velocidade média: $\Delta s = \dfrac{30 + 0}{2}\cdot 30 = 450\ \text{m}$. 

**Resposta:** $a = -1\ \text{m/s}^2$ e $t = 30\ \text{s}$.
:::

:::solved_exercise Exercício resolvido 3: duas velocidades e um trecho
Um ciclista aumenta a velocidade de $4\ \text{m/s}$ para $10\ \text{m/s}$ ao longo de $35\ \text{m}$, com aceleração constante. Qual é a aceleração e quanto tempo dura o trecho?
---resolution---
$$10^2 = 4^2 + 2\,a\cdot 35 \quad\Rightarrow\quad 100 - 16 = 70\,a \quad\Rightarrow\quad a = 1{,}2\ \text{m/s}^2$$

$$t = \frac{v - v_0}{a} = \frac{10 - 4}{1{,}2} = 5\ \text{s}$$

**Resposta:** $a = 1{,}2\ \text{m/s}^2$ e $t = 5\ \text{s}$.
:::

:::text
## Proporções úteis

Para um corpo que parte do repouso com $a$ constante, $v^2 = 2\,a\,\Delta s$ mostra que:

- Para **dobrar** a velocidade final é preciso **quadruplicar** a distância percorrida.
- A velocidade é proporcional à raiz quadrada da distância: $v \propto \sqrt{\Delta s}$.

O mesmo vale ao frear: se a velocidade inicial dobra, a distância para parar (mesma desaceleração) é **quatro vezes maior**. É por isso que o limite de velocidade em áreas escolares é tão baixo.
:::

:::real_world_application Dimensionando uma pista
Um avião precisa atingir $80\ \text{m/s}$ para decolar e tem aceleração constante de $2{,}5\ \text{m/s}^2$. O comprimento mínimo da pista vem de Torricelli: $\Delta s = \dfrac{v^2}{2a} = \dfrac{80^2}{5} = 1280\ \text{m}$. Engenheiros acrescentam margens de segurança bem maiores, pois consideram vento, peso e a possibilidade de abortar a decolagem.
:::

:::curiosity Quem foi Torricelli
Evangelista Torricelli (1608-1647) foi discípulo de Galileu e é mais conhecido por inventar o barômetro de mercúrio e por demonstrar a existência da pressão atmosférica. A relação entre velocidade, aceleração e deslocamento leva o seu nome por ter origem em seus estudos sobre o movimento uniformemente acelerado.
:::
