---
title: Encontro de Móveis
---

:::text
## O que é um encontro

Dois móveis **se encontram** quando ocupam a **mesma posição no mesmo instante**. Se $s_A$ e $s_B$ são as funções horárias dos dois, o encontro acontece quando:

$$s_A(t) = s_B(t)$$

A solução desta equação dá o **instante do encontro** $t_e$. Substituindo $t_e$ em qualquer das duas funções obtém-se a **posição do encontro**.

## Método geral

1. Escolha **uma origem** e **um sentido positivo** comuns aos dois móveis.
2. Escreva a função horária da posição de cada um, com $s_0$, $v_0$ e $a$ com sinais corretos. Se um móvel parte depois, use $(t - t_{atraso})$ no lugar de $t$ na função dele, ou desloque a origem do tempo.
3. Iguale as posições, $s_A = s_B$, e resolva em $t$.
4. Descarte raízes negativas ou fora do intervalo em que a função vale (por exemplo, depois de o móvel ter parado).
5. Calcule a posição do encontro e interprete.

Casos típicos:

- **MU e MU:** a equação é do 1º grau, com uma solução (ou nenhuma, se as velocidades forem iguais).
- **MU e MUV:** a equação é do 2º grau. Pode haver **dois**, **um** ou **nenhum** encontro.
- **MUV e MUV:** também do 2º grau, a menos que as acelerações sejam iguais (nesse caso o termo em $t^2$ cancela).

Cada raiz positiva é um encontro: duas raízes significam que os móveis se encontram duas vezes, o que ocorre, por exemplo, quando um corpo mais rápido ultrapassa um mais lento e depois o mais lento, acelerando, o alcança de novo.
:::

:::solved_exercise Exercício resolvido 1: MU e MUV
Um carro parte do repouso da origem com aceleração de $2\ \text{m/s}^2$. No mesmo instante, um caminhão passa pela origem com velocidade constante de $20\ \text{m/s}$, no mesmo sentido. Quando e onde o carro alcança o caminhão?
---resolution---
**Funções horárias:**

$$s_{carro} = \frac{2\,t^2}{2} = t^2 \qquad s_{cam} = 20\,t$$

**Igualando:**

$$t^2 = 20\,t \quad\Rightarrow\quad t\,(t - 20) = 0 \quad\Rightarrow\quad t = 0\ \text{ ou }\ t = 20\ \text{s}$$

$t = 0$ é o instante inicial (ambos na origem). O encontro significativo é em $t = 20\ \text{s}$, na posição:

$$s = 20\cdot 20 = 400\ \text{m}$$

Nesse instante o carro tem velocidade $v = 2\cdot 20 = 40\ \text{m/s}$, o dobro da do caminhão, o que explica por que ele passa à frente e não volta a encontrá-lo.

**Resposta:** em $t = 20\ \text{s}$, na posição $400\ \text{m}$.
:::

:::solved_exercise Exercício resolvido 2: sentidos opostos
Dois ciclistas estão em lados opostos de uma estrada reta, a $300\ \text{m}$ um do outro, e partem ao mesmo tempo um em direção ao outro. O ciclista A parte do repouso com $a = 1\ \text{m/s}^2$ e o ciclista B mantém $5\ \text{m/s}$ (MU). Em que instante se encontram?
---resolution---
Origem em A, sentido positivo de A para B. Posições:

$$s_A = \frac{1\,t^2}{2} = 0{,}5\,t^2 \qquad s_B = 300 - 5\,t$$

**Igualando:**

$$0{,}5\,t^2 = 300 - 5\,t \quad\Rightarrow\quad t^2 + 10\,t - 600 = 0 \quad\Rightarrow\quad t = \frac{-10 \pm \sqrt{100 + 2400}}{2} = \frac{-10 \pm 50}{2}$$

A raiz positiva é $t = 20\ \text{s}$ (a outra, $-30\ \text{s}$, não tem significado).

Posição do encontro: $s_A = 0{,}5\cdot 400 = 200\ \text{m}$ a partir de A.

**Resposta:** $t = 20\ \text{s}$, a $200\ \text{m}$ da posição de A.
:::

:::text
## Ultrapassagens

Em uma ultrapassagem, o veículo de trás alcança o da frente e o deixa para trás. A ultrapassagem **começa** quando a frente do veículo que ultrapassa alcança a traseira do ultrapassado e **termina** quando a traseira do que ultrapassa passa pela frente do ultrapassado. Nesse intervalo, o veículo mais rápido ganha em relação ao outro uma distância igual à **soma dos comprimentos** dos dois (mais qualquer folga de segurança exigida).

Se ambos têm velocidade **constante**, basta trabalhar com a **velocidade relativa**:

$$v_{rel} = v_{rápido} - v_{lento} \qquad t = \frac{\text{distância relativa}}{v_{rel}}$$

Quando os móveis vão em sentidos **opostos**, as velocidades se somam na velocidade relativa de aproximação.
:::

:::solved_exercise Exercício resolvido 3: ultrapassagem
Um carro de $4\ \text{m}$ viaja a $30\ \text{m/s}$ e ultrapassa um caminhão de $16\ \text{m}$ que anda a $20\ \text{m/s}$, no mesmo sentido. Quanto tempo dura a ultrapassagem, do instante em que a frente do carro alcança a traseira do caminhão até o instante em que a traseira do carro passa pela frente do caminhão?
---resolution---
A distância relativa a ser percorrida é a soma dos comprimentos: $4 + 16 = 20\ \text{m}$. A velocidade relativa é $30 - 20 = 10\ \text{m/s}$.

$$t = \frac{20}{10} = 2\ \text{s}$$

**Resposta:** $2\ \text{s}$.
:::

:::text
## Encontros e gráficos

Nos gráficos $s \times t$, os instantes de encontro são os pontos em que as curvas **se cruzam**. Duas retas se cruzam no máximo uma vez; uma reta e uma parábola, até duas; duas parábolas, até duas. Quando uma curva apenas **toca** a outra (tangência), há um único encontro, e as velocidades são iguais ali.

Nos gráficos $v \times t$, o cruzamento significa **velocidades iguais** em um instante, e **não** um encontro. Os móveis só se encontram se as áreas sob as curvas (deslocamentos) coincidirem, considerando as posições iniciais.

Um detalhe importante: o instante em que a **distância entre dois móveis é máxima ou mínima** (por exemplo, a distância máxima entre o caminhão e o carro que o persegue) ocorre quando as velocidades são iguais, ou seja, onde as curvas $v \times t$ se cruzam.
:::

:::solved_exercise Exercício resolvido 4: distância máxima
No exercício 1, qual é a distância máxima entre o caminhão e o carro antes de o carro alcançá-lo?
---resolution---
A distância entre os móveis é $d = s_{cam} - s_{carro} = 20\,t - t^2$, uma parábola com concavidade para baixo, máxima quando as velocidades se igualam:

$$v_{carro} = 2\,t = 20\ \text{m/s} \quad\Rightarrow\quad t = 10\ \text{s}$$

$$d_{máx} = 20\cdot 10 - 10^2 = 100\ \text{m}$$

**Resposta:** $100\ \text{m}$, em $t = 10\ \text{s}$.
:::

:::real_world_application Semáforo e a moto
Em um semáforo, uma moto arranca (MUV) enquanto um carro mais lento passa a velocidade constante. A moto vence nos primeiros metros por causa da aceleração, mas o carro pode passá-la depois, e a moto ainda o alcança de novo na estrada. Duas raízes positivas da equação do encontro descrevem exatamente isso. Nos problemas de ultrapassagem em rodovias, o cálculo do tempo e da distância de ultrapassagem decide a segurança em pistas simples.
:::
