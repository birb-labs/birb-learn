---
title: Gráfico Posição x Tempo
---

:::text
## A parábola do MUV

A função $s = s_0 + v_0\,t + \dfrac{a}{2}\,t^2$ é do 2º grau, portanto o gráfico $s \times t$ do MUV é uma **parábola**. Compare com o movimento uniforme, cujo gráfico $s \times t$ é uma reta.

O que a parábola informa:

- **Onde corta o eixo vertical:** é a posição inicial $s_0$.
- **Concavidade:** voltada para **cima** se $a > 0$, voltada para **baixo** se $a < 0$. O sinal de $a$ aparece na concavidade, e não no sentido em que o corpo anda.
- **Vértice:** é o ponto onde $v = 0$, o instante em que o corpo **inverte o sentido**. Seu tempo é $t_v = -\dfrac{v_0}{a}$ e sua posição é a máxima (se $a < 0$) ou a mínima (se $a > 0$) que o corpo alcança.
- **Simetria:** a parábola é simétrica em relação à vertical que passa pelo vértice. O corpo passa duas vezes pela mesma posição, em instantes equidistantes de $t_v$.
- **Cruzamentos com o eixo do tempo:** são os instantes em que $s = 0$, ou seja, em que o corpo passa pela origem.

Exemplo, para $s = 4 - 6t + t^2$:

| $t\ (\text{s})$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $s\ (\text{m})$ | 4 | -1 | -4 | -5 | -4 | -1 | 4 |

Os valores são simétricos em torno de $t = 3\ \text{s}$, que é o vértice (onde $v = -6 + 2\cdot 3 = 0$). Como $a = 2 > 0$, a concavidade é voltada para cima e $s = -5\ \text{m}$ é a posição mínima.

## A inclinação é a velocidade

A **inclinação da reta tangente** à curva $s \times t$ em cada ponto é a velocidade instantânea:

- Tangente subindo: $v > 0$, o corpo avança.
- Tangente descendo: $v < 0$, o corpo recua.
- Tangente horizontal (no vértice): $v = 0$.
- Quanto mais íngreme a tangente, maior o módulo de $v$.

Ao percorrer uma parábola, a inclinação da tangente muda **linearmente** com o tempo, o que é a mesma informação de que $v$ é uma função do 1º grau.
:::

:::solved_exercise Exercício resolvido 1: lendo o vértice
Um móvel tem posição $s = 8t - 2t^2$ (SI). Determine: a) $s_0$, $v_0$ e $a$; b) o instante e a posição em que ele inverte o sentido; c) os instantes em que passa pela origem.
---resolution---
**a)** $s_0 = 0$, $v_0 = 8\ \text{m/s}$ e $\dfrac{a}{2} = -2$, logo $a = -4\ \text{m/s}^2$.

**b)** A velocidade é $v = 8 - 4t$, que se anula em $t = 2\ \text{s}$. A posição é:

$$s(2) = 8\cdot 2 - 2\cdot 4 = 8\ \text{m}$$

Como $a < 0$, é o ponto de máximo da parábola.

**c)** $s = 0$:

$$8t - 2t^2 = 0 \quad\Rightarrow\quad 2t\,(4 - t) = 0 \quad\Rightarrow\quad t = 0\ \text{ ou }\ t = 4\ \text{s}$$

Os dois instantes são simétricos em relação ao vértice ($t = 2\ \text{s}$).

**Resposta:** a) $0$, $8\ \text{m/s}$ e $-4\ \text{m/s}^2$; b) $t = 2\ \text{s}$, $s = 8\ \text{m}$; c) $0$ e $4\ \text{s}$.
:::

:::solved_exercise Exercício resolvido 2: da parábola à função
O gráfico $s \times t$ de um móvel é uma parábola de concavidade para baixo, com vértice no ponto $(3\ \text{s},\ 9\ \text{m})$, e passa pela origem. Determine a função horária da posição.
---resolution---
No vértice, $v = 0$ em $t = 3\ \text{s}$, e a função tem a forma $s = v_0\,t + \dfrac{a}{2}\,t^2$ (pois $s_0 = 0$).

**1. Da condição $v = 0$ em $t = 3$:**

$$v_0 + 3a = 0 \quad\Rightarrow\quad v_0 = -3a$$

**2. Da posição do vértice:**

$$9 = v_0\cdot 3 + \frac{a}{2}\cdot 9 = -9a + 4{,}5\,a = -4{,}5\,a \quad\Rightarrow\quad a = -2\ \text{m/s}^2$$

**3.** Então $v_0 = 6\ \text{m/s}$ e:

$$s = 6t - t^2 \quad (\text{SI})$$

Conferência: $s(3) = 18 - 9 = 9\ \text{m}$. 

**Resposta:** $s = 6t - t^2$.
:::

:::text
## Velocidade média e a corda do gráfico

A velocidade **média** em um intervalo é a inclinação da **corda**, a reta que une os dois pontos do gráfico nos extremos do intervalo:

$$v_m = \frac{s_2 - s_1}{t_2 - t_1}$$

Uma propriedade característica do MUV: a velocidade média em um intervalo é igual à velocidade **instantânea no instante médio** do intervalo. Em outras palavras, a corda entre $t_1$ e $t_2$ é paralela à tangente no ponto de abscissa $\dfrac{t_1 + t_2}{2}$. Isso permite calcular a velocidade em um instante a partir de duas posições medidas ao redor dele.
:::

:::solved_exercise Exercício resolvido 3: velocidade pelo instante médio
Um móvel tem $s = 5 + 2t + 3t^2$ (SI). Calcule a velocidade média entre $t = 1\ \text{s}$ e $t = 3\ \text{s}$ e confira com a velocidade instantânea em $t = 2\ \text{s}$.
---resolution---
$$s(1) = 5 + 2 + 3 = 10\ \text{m} \qquad s(3) = 5 + 6 + 27 = 38\ \text{m}$$

$$v_m = \frac{38 - 10}{3 - 1} = 14\ \text{m/s}$$

Da função, $v_0 = 2\ \text{m/s}$ e $a = 6\ \text{m/s}^2$, logo $v = 2 + 6t$ e:

$$v(2) = 2 + 12 = 14\ \text{m/s}$$

Os valores coincidem, como previsto: $t = 2\ \text{s}$ é o instante médio do intervalo de $1\ \text{s}$ a $3\ \text{s}$.

**Resposta:** $14\ \text{m/s}$.
:::

:::text
## Como interpretar um gráfico $s \times t$ rapidamente

1. **Reta ou parábola?** Reta: MU. Parábola: MUV.
2. **Concavidade:** para cima, $a > 0$; para baixo, $a < 0$.
3. **Vértice:** inversão do sentido e $v = 0$.
4. **Antes do vértice** (se $a > 0$, descendo; se $a < 0$, subindo) o movimento é **retardado**, e **depois do vértice** é **acelerado**. Em geral, a curva "achatando" em direção ao vértice indica que o módulo de $v$ diminui, e "se afastando" dele indica que aumenta.
5. **Dois móveis:** quando os gráficos se **cruzam**, os móveis estão na mesma posição no mesmo instante, ou seja, se **encontram**.
:::

:::real_world_application O radar de velocidade média
Alguns radares medem a velocidade em dois pontos da pista e calculam a razão entre a distância e o tempo, exatamente o que a corda do gráfico $s \times t$ representa. Esse valor é a velocidade média, e ela pode esconder variações no meio do trecho. É por isso que a propriedade do instante médio é útil: em um trecho com aceleração constante, ela diz qual era a velocidade instantânea no meio do percurso.
:::
