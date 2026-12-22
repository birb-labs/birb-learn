---
title: Função Horária da Velocidade
---

:::text
## De onde vem a função

No MUV a aceleração é constante, então a aceleração média em qualquer intervalo é a própria $a$. Começando a contar o tempo em $t = 0$, quando a velocidade vale $v_0$ (a **velocidade inicial**), a velocidade $v$ em um instante $t$ qualquer satisfaz:

$$a = \frac{v - v_0}{t - 0} \quad\Rightarrow\quad v = v_0 + a\,t$$

Essa é a **função horária da velocidade** do MUV. Ela é uma função do 1º grau em $t$:

- $v_0$ é o valor da velocidade em $t = 0$ (o termo independente).
- $a$ é o coeficiente de $t$: a **taxa** com que a velocidade varia.

Os sinais de $v_0$ e $a$ são definidos pelo sentido positivo da trajetória. Escolha-o no início do problema e **mantenha-o até o fim**: velocidades e acelerações no sentido oposto entram com sinal negativo.

## Antes de substituir

- Converta tudo para o mesmo sistema de unidades. No SI: metros, segundos, $\text{m/s}$ e $\text{m/s}^2$.
- Identifique $v_0$ (o valor no instante em que você começa a contar o tempo) e $a$ (com sinal).
- Se o enunciado diz "parte do repouso", então $v_0 = 0$. Se diz "para" ou "atinge o repouso", então $v = 0$.
:::

:::solved_exercise Exercício resolvido 1: usando a função
Um corpo em MUV tem $v_0 = 5\ \text{m/s}$ e $a = 2\ \text{m/s}^2$. Determine a velocidade em $t = 10\ \text{s}$ e o instante em que a velocidade vale $45\ \text{m/s}$.
---resolution---
A função horária é $v = 5 + 2t$.

Para $t = 10\ \text{s}$:

$$v = 5 + 2\cdot 10 = 25\ \text{m/s}$$

Para $v = 45\ \text{m/s}$:

$$45 = 5 + 2t \quad\Rightarrow\quad t = \frac{40}{2} = 20\ \text{s}$$

**Resposta:** $25\ \text{m/s}$ em $t = 10\ \text{s}$, e $45\ \text{m/s}$ em $t = 20\ \text{s}$.
:::

:::solved_exercise Exercício resolvido 2: frenagem até parar
Um carro viaja a $20\ \text{m/s}$ e freia com aceleração constante de módulo $4\ \text{m/s}^2$. Em quanto tempo ele para? Qual é a sua velocidade $3\ \text{s}$ após o início da frenagem?
---resolution---
Adotando o sentido do movimento como positivo: $v_0 = +20\ \text{m/s}$ e $a = -4\ \text{m/s}^2$ (a aceleração é contrária ao movimento).

$$v = 20 - 4t$$

O carro para quando $v = 0$:

$$0 = 20 - 4t \quad\Rightarrow\quad t = 5\ \text{s}$$

Em $t = 3\ \text{s}$:

$$v = 20 - 4\cdot 3 = 8\ \text{m/s}$$

Cuidado: a função só descreve o carro **enquanto ele freia**. Depois de $t = 5\ \text{s}$ ele está parado, e a função não deve ser usada (ela daria velocidades negativas, como se o carro voltasse de ré).

**Resposta:** para em $5\ \text{s}$, e tem $8\ \text{m/s}$ aos $3\ \text{s}$.
:::

:::text
## O instante em que o corpo inverte o sentido

Quando $v_0$ e $a$ têm sinais **opostos**, o movimento começa retardado: o módulo da velocidade diminui até zero, e o corpo **inverte o sentido** do movimento. O instante da inversão é aquele em que $v = 0$:

$$0 = v_0 + a\,t_{inv} \quad\Rightarrow\quad t_{inv} = -\frac{v_0}{a}$$

Antes de $t_{inv}$ o movimento é retardado (sinais de $v$ e $a$ opostos). Depois de $t_{inv}$ a velocidade passa a ter o mesmo sinal de $a$, e o movimento é **acelerado**, no sentido contrário ao inicial. É o que acontece com uma bola lançada para cima: sobe retardando, para no ponto mais alto e desce acelerando.

Quando $v_0$ e $a$ têm o mesmo sinal, o corpo nunca inverte o sentido: o módulo da velocidade só aumenta.
:::

:::solved_exercise Exercício resolvido 3: invertendo o sentido
A velocidade de um móvel é dada por $v = 12 - 3t$ (SI). Determine: a) a velocidade inicial e a aceleração; b) o instante em que o móvel inverte o sentido; c) a velocidade em $t = 6\ \text{s}$ e se o movimento é acelerado ou retardado nesse instante.
---resolution---
**a)** Comparando com $v = v_0 + at$: $v_0 = 12\ \text{m/s}$ e $a = -3\ \text{m/s}^2$.

**b)** A inversão ocorre quando $v = 0$:

$$12 - 3t = 0 \quad\Rightarrow\quad t = 4\ \text{s}$$

**c)** Em $t = 6\ \text{s}$:

$$v = 12 - 3\cdot 6 = -6\ \text{m/s}$$

Agora $v$ é negativa e $a$ também é negativa: mesmo sinal, logo o movimento é **acelerado**, no sentido contrário ao inicial.

**Resposta:** a) $12\ \text{m/s}$ e $-3\ \text{m/s}^2$; b) $4\ \text{s}$; c) $-6\ \text{m/s}$, movimento acelerado.
:::

:::text
## Montando a função a partir de dados

Se o enunciado fornece a velocidade em **dois** instantes, a aceleração é a razão entre as variações, e $v_0$ é obtido substituindo em uma das medidas:

$$a = \frac{v_2 - v_1}{t_2 - t_1} \qquad v_0 = v_1 - a\,t_1$$

Também é possível usar a função diretamente entre dois instantes quaisquer, sem passar por $t = 0$:

$$v_2 = v_1 + a\,(t_2 - t_1)$$
:::

:::solved_exercise Exercício resolvido 4: duas medidas
Um carrinho em MUV tem velocidade de $8\ \text{m/s}$ em $t = 1\ \text{s}$ e de $14\ \text{m/s}$ em $t = 3\ \text{s}$. Escreva a função horária da velocidade e diga quando o carrinho estava parado.
---resolution---
$$a = \frac{14 - 8}{3 - 1} = 3\ \text{m/s}^2$$

$$v_0 = v_1 - a\,t_1 = 8 - 3\cdot 1 = 5\ \text{m/s}$$

A função é $v = 5 + 3t$. Ela só vale zero em $t = -\dfrac{5}{3}\ \text{s}$, que é um instante **antes** de começarmos a contar o tempo. Logo, para $t \geq 0$, o carrinho nunca esteve parado: o movimento é acelerado e a velocidade só aumenta.

**Resposta:** $v = 5 + 3t$ (SI), e o carrinho não parou em $t \geq 0$.
:::

:::real_world_application Frenagem de emergência
Em uma frenagem forte, em pista seca, um carro de passeio chega a ter desaceleração de módulo entre $7$ e $9\ \text{m/s}^2$. Partindo de $108\ \text{km/h}$ ($30\ \text{m/s}$) com $a = -7{,}5\ \text{m/s}^2$, a função $v = 30 - 7{,}5\,t$ mostra que o carro para em $t = 4\ \text{s}$. Em pista molhada, onde o módulo da desaceleração é menor, o tempo para parar aumenta.
:::
