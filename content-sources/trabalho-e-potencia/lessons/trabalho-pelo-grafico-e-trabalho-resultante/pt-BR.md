---
title: Trabalho pelo gráfico e trabalho resultante
---

:::text
## Quando a força não é constante

A fórmula $W = F\,d\cos\theta$ vale para uma força **constante**. Na prática, muitas forças variam ao longo do deslocamento: a força que uma mola exerce cresce com a deformação, o empurrão de uma pessoa aumenta e diminui, o motor de um carro muda de regime. Nesses casos, usamos o gráfico da força em função da posição.

Para uma força que atua na direção do deslocamento, o trabalho é a **área sob o gráfico** $F \times d$:

$$W = \text{área sob a curva } F \times d$$

As áreas mais comuns são figuras simples:

- **Retângulo** (força constante $F$ em um trecho $d$): $W = F\,d$.
- **Triângulo** (força que cresce de $0$ até $F$, ou decresce de $F$ até $0$): $W = \dfrac{F\,d}{2}$.
- **Trapézio** (força que varia linearmente de $F_1$ até $F_2$): $W = \dfrac{(F_1 + F_2)}{2}\,d$.

**Sinal.** A área acima do eixo horizontal ($F > 0$, força a favor do deslocamento) conta como trabalho **positivo**. A área abaixo do eixo ($F < 0$, força contra o deslocamento) conta como trabalho **negativo**. O trabalho total é a soma algébrica das áreas.
:::

:::solved_exercise Exercício resolvido 1: gráfico em três trechos
Uma força que atua na direção do movimento varia com a posição assim: cresce linearmente de $0$ até $20\ \text{N}$ entre $0$ e $2\ \text{m}$; permanece em $20\ \text{N}$ entre $2\ \text{m}$ e $6\ \text{m}$; e decresce linearmente até $0$ entre $6\ \text{m}$ e $8\ \text{m}$. Calcule o trabalho entre $0$ e $8\ \text{m}$.
---resolution---
Dividimos a área em três figuras:

- Triângulo inicial: $\dfrac{2\cdot 20}{2} = 20\ \text{J}$.
- Retângulo central: $4\cdot 20 = 80\ \text{J}$.
- Triângulo final: $\dfrac{2\cdot 20}{2} = 20\ \text{J}$.

$$W = 20 + 80 + 20 = 120\ \text{J}$$

**Resposta:** $120\ \text{J}$.
:::

:::solved_exercise Exercício resolvido 2: área positiva e negativa
Uma força varia linearmente de $30\ \text{N}$ (em $d = 0$) até $-10\ \text{N}$ (em $d = 8\ \text{m}$). Qual é o trabalho total?
---resolution---
A força se anula quando cai de $30$ para $0$, o que acontece a $\dfrac{30}{40}\cdot 8 = 6\ \text{m}$ (a reta perde $40\ \text{N}$ em $8\ \text{m}$).

- De $0$ a $6\ \text{m}$: triângulo acima do eixo, $\dfrac{6\cdot 30}{2} = +90\ \text{J}$.
- De $6\ \text{m}$ a $8\ \text{m}$: triângulo abaixo do eixo, $-\dfrac{2\cdot 10}{2} = -10\ \text{J}$.

$$W = 90 - 10 = 80\ \text{J}$$

Conferência pelo trapézio: $\dfrac{30 + (-10)}{2}\cdot 8 = 80\ \text{J}$.

**Resposta:** $80\ \text{J}$.
:::

:::text
## Trabalho resultante

Quando várias forças atuam sobre um corpo, o **trabalho resultante** (ou trabalho total) é o trabalho de todas elas juntas. Há dois caminhos equivalentes:

1. **Somar os trabalhos individuais**, cada um com o seu sinal:

$$W_R = W_1 + W_2 + W_3 + \cdots$$

2. **Calcular a força resultante** $F_R$ e usar $W_R = F_R\,d\cos\theta$.

O trabalho resultante é o que muda a energia cinética do corpo (teorema da energia cinética):

$$W_R = \Delta E_c = \frac{m v^2}{2} - \frac{m v_0^2}{2}$$

Por isso, se o corpo se move com **velocidade constante**, a força resultante é nula e $W_R = 0$: o trabalho positivo de algumas forças é cancelado pelo trabalho negativo de outras.

**Peso, normal e deslocamento.** O trabalho do peso depende apenas do desnível $h$ entre a posição inicial e a final: $W_P = -m g h$ quando o corpo **sobe** e $W_P = +m g h$ quando **desce**. A força normal em uma superfície fixa é perpendicular ao deslocamento e não realiza trabalho.
:::

:::simulator work-energy-block {"mass":2,"initialSpeed":0,"force":20,"mu":0.5,"distance":4,"g":10}
Trabalho resultante em um bloco
Um bloco é empurrado por uma força horizontal sobre um piso com atrito. Observe o trabalho positivo da força aplicada, o trabalho negativo do atrito e o trabalho resultante, que é a variação da energia cinética. Aumente o atrito até que os dois trabalhos se cancelem.
:::

:::solved_exercise Exercício resolvido 3: trabalho resultante com atrito
Uma caixa é puxada por uma força de $50\ \text{N}$, inclinada de $37^\circ$ acima da horizontal, ao longo de $10\ \text{m}$. Uma força de atrito constante de $14\ \text{N}$ se opõe ao movimento. Use $\cos 37^\circ = 0{,}8$. Determine o trabalho de cada força e o trabalho resultante.
---resolution---
- Trabalho da força aplicada: $W_F = 50\cdot 10\cdot 0{,}8 = 400\ \text{J}$.
- Trabalho do atrito (oposto ao deslocamento): $W_{at} = -14\cdot 10 = -140\ \text{J}$.
- Peso e normal são perpendiculares ao deslocamento: trabalho nulo.

$$W_R = 400 - 140 = 260\ \text{J}$$

Esse é o aumento da energia cinética da caixa ao longo do percurso.

**Resposta:** $W_F = 400\ \text{J}$, $W_{at} = -140\ \text{J}$ e $W_R = 260\ \text{J}$.
:::

:::solved_exercise Exercício resolvido 4: elevar um corpo com velocidade constante
Uma pessoa levanta uma caixa de $3\ \text{kg}$ do chão até $2\ \text{m}$ de altura, com velocidade constante. Use $g = 10\ \text{m/s}^2$. Calcule o trabalho do peso, o da mão e o resultante.
---resolution---
- Peso: a caixa sobe, então $W_P = -m g h = -3\cdot 10\cdot 2 = -60\ \text{J}$.
- Mão: com velocidade constante, a força da mão iguala o peso ($F = m g = 30\ \text{N}$) e atua a favor do deslocamento: $W_{mão} = 30\cdot 2 = +60\ \text{J}$.
- Resultante: $W_R = -60 + 60 = 0$, coerente com a velocidade constante ($\Delta E_c = 0$).

**Resposta:** $W_P = -60\ \text{J}$, $W_{mão} = +60\ \text{J}$ e $W_R = 0$.
:::

:::real_world_application Carregar uma mala na horizontal
Uma pessoa que caminha em um corredor plano carregando uma mala aplica sobre ela uma força vertical, para cima, que equilibra o peso. O deslocamento é horizontal, perpendicular a essa força, e por isso o trabalho da mão sobre a mala é **zero**, mesmo que a pessoa se canse. O cansaço vem do esforço muscular e do movimento do próprio corpo, não de um trabalho mecânico sobre a mala. Se a mesma pessoa subir uma escada com a mala, o desnível passa a contar: o trabalho da mão vale $m g h$.
:::
