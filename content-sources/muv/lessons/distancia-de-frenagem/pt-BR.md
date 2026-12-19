---
title: Distância de Frenagem
---

:::text
## Reação mais frenagem

Quando um motorista vê um obstáculo e decide frear, o carro não começa a diminuir de velocidade imediatamente. A distância total para parar tem **duas partes**:

1. **Distância de reação** $d_r$: durante o **tempo de reação** $t_r$ (tipicamente $0{,}5\ \text{s}$ a $1\ \text{s}$) o motorista ainda não acionou o freio, e o carro segue em **movimento uniforme** com a velocidade $v_0$:

$$d_r = v_0\,t_r$$

2. **Distância de frenagem** $d_f$: depois de acionado o freio, o carro tem MUV retardado com desaceleração de módulo $a$ até parar ($v = 0$). Por Torricelli:

$$0 = v_0^2 - 2\,a\,d_f \quad\Rightarrow\quad d_f = \frac{v_0^2}{2\,a}$$

A **distância total de parada** é a soma:

$$d_{total} = v_0\,t_r + \frac{v_0^2}{2\,a}$$

Aqui $a$ é o **módulo** da desaceleração, positivo. Assim, a fórmula aparece sem sinais negativos.

## O que isso ensina

- A distância de frenagem cresce com o **quadrado** da velocidade: dobrar a velocidade multiplica por $4$ o espaço de frenagem.
- A distância de reação cresce **linearmente** com a velocidade.
- O tempo de reação aumenta com cansaço, álcool e uso de celular. Cada $0{,}5\ \text{s}$ a mais custa $v_0/2$ metros: a $20\ \text{m/s}$, são $10\ \text{m}$ a mais.
- A desaceleração máxima depende do atrito entre pneu e pista. Em pista molhada, $a$ é menor e $d_f$ é maior.

Lembre de converter $\text{km/h}$ para $\text{m/s}$ (divida por $3{,}6$) antes de usar as fórmulas.
:::

:::solved_exercise Exercício resolvido 1: distância total de parada
Um carro viaja a $72\ \text{km/h}$ e o motorista tem tempo de reação de $0{,}8\ \text{s}$. Depois de acionar o freio, a desaceleração é constante e vale $5\ \text{m/s}^2$. Qual é a distância total percorrida até parar?
---resolution---
$v_0 = \dfrac{72}{3{,}6} = 20\ \text{m/s}$.

**Reação:**

$$d_r = 20\cdot 0{,}8 = 16\ \text{m}$$

**Frenagem:**

$$d_f = \frac{20^2}{2\cdot 5} = \frac{400}{10} = 40\ \text{m}$$

**Total:**

$$d = 16 + 40 = 56\ \text{m}$$

**Resposta:** $56\ \text{m}$.
:::

:::solved_exercise Exercício resolvido 2: velocidade máxima para evitar a batida
Um motorista avista um obstáculo parado a $60\ \text{m}$. Ele freia com desaceleração de $6\ \text{m/s}^2$ e despreza-se o tempo de reação. Qual é a maior velocidade inicial para que o carro pare antes de bater?
---resolution---
O carro deve parar em, no máximo, $60\ \text{m}$:

$$v_0^2 = 2\,a\,d_f = 2\cdot 6\cdot 60 = 720 \quad\Rightarrow\quad v_0 = \sqrt{720} \approx 26{,}8\ \text{m/s}$$

Em $\text{km/h}$: $26{,}8\cdot 3{,}6 \approx 96{,}6\ \text{km/h}$.

**Resposta:** aproximadamente $26{,}8\ \text{m/s}$, ou cerca de $97\ \text{km/h}$.
:::

:::solved_exercise Exercício resolvido 3: velocidade duplicada
Um carro a $v_0$ para em $20\ \text{m}$ após acionar o freio. Quantos metros ele precisaria, com a mesma desaceleração, se estivesse com $2v_0$?
---resolution---
Como $d_f = \dfrac{v_0^2}{2a}$, ao trocar $v_0$ por $2v_0$ o numerador fica multiplicado por $4$:

$$d_f' = \frac{(2v_0)^2}{2a} = 4\cdot\frac{v_0^2}{2a} = 4\cdot 20 = 80\ \text{m}$$

**Resposta:** $80\ \text{m}$.
:::

:::text
## Relação com a energia

A mesma fórmula sai do teorema da energia cinética. Se o freio exerce força de atrito constante $F = \mu\,m\,g$ e o carro para em $d_f$:

$$\mu\,m\,g\,d_f = \frac{m\,v_0^2}{2} \quad\Rightarrow\quad d_f = \frac{v_0^2}{2\,\mu\,g}$$

Comparando, $a = \mu\,g$. Com $\mu = 0{,}7$ (pista seca) a desaceleração máxima é $7\ \text{m/s}^2$; com $\mu = 0{,}3$ (pista molhada), apenas $3\ \text{m/s}^2$. A massa do carro não aparece: carro leve e pesado, com os mesmos pneus, param na mesma distância.
:::

:::real_world_application Distância de segurança
A regra dos "dois segundos" ensina a manter, para o carro da frente, uma distância equivalente a pelo menos o tempo de reação mais uma folga. A $90\ \text{km/h}$ ($25\ \text{m/s}$), dois segundos são $50\ \text{m}$. Somente a frenagem em pista seca ($a = 7\ \text{m/s}^2$) consumiria $\dfrac{25^2}{14} \approx 45\ \text{m}$, por isso a regra não é exagero. Na chuva, o espaço deve ser pelo menos dobrado.
:::
